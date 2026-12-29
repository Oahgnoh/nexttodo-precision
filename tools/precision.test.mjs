import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { files } from './generate.mjs';

const plugin = JSON.parse(readFileSync('plugin.json'));
const [theme] = plugin.themes;

test('the generated manifest and assets match the sources byte for byte', () => {
  for (const [path, value] of Object.entries(files())) {
    assert.ok(readFileSync(path).equals(Buffer.from(value)), `Run the generator: ${path}`);
  }
});

test('one theme, no pages or permissions, 24 separate vector glyphs and 14 folder colors', () => {
  assert.deepEqual(Object.keys(plugin).sort(), [
    'api', 'author', 'categories', 'description', 'icon', 'name', 'screens', 'screenshots', 'themes', 'version',
  ]);
  assert.equal(plugin.api, '1.4');
  assert.equal(plugin.themes.length, 1);
  assert.deepEqual(plugin.categories, ['theme']);
  assert.deepEqual(Object.keys(theme).sort(), [
    'base', 'dark', 'folders', 'icons', 'id', 'light', 'name', 'options', 'sounds', 'style',
  ]);
  assert.equal(new Set(Object.values(theme.folders)).size, 14);
  const paths = new Set();
  for (const [icon, file] of Object.entries(theme.icons)) {
    assert.equal(file, `icons/${icon}.svg`);
    const svg = readFileSync(file, 'utf8');
    assert.match(svg, /viewBox="0 0 24 24"/);
    assert.match(svg, /stroke="currentColor" stroke-width="1\.6"/);
    assert.doesNotMatch(svg, /(?:script|href|<image|<style|url\()/i);
    paths.add(svg.match(/<path d="([^"]+)"/)[1]);
  }
  assert.equal(paths.size, 24);
});

test('the completion click is short, audible, unclipped and silent at both ends', () => {
  const data = readFileSync(theme.sounds.done);
  assert.equal(data.toString('ascii', 8, 16), 'WAVEfmt ');
  assert.equal(data.readUInt16LE(20), 1);
  assert.equal(data.readUInt16LE(22), 1);
  assert.equal(data.readUInt16LE(34), 16);
  assert.equal(data.readUInt32LE(40), data.length - 44);
  const seconds = (data.length - 44) / data.readUInt32LE(28);
  assert.ok(seconds > 0.09 && seconds < 0.12 && data.length < 200000);
  let peak = 0;
  for (let i = 44; i < data.length; i += 2) peak = Math.max(peak, Math.abs(data.readInt16LE(i)));
  assert.ok(peak > 4000 && peak < 16000);
  assert.equal(data.readInt16LE(44), 0);
  assert.equal(data.readInt16LE(data.length - 2), 0);
});

// Only the manifest's option patches are merged. Identity fields are not part of the patch.
function merge(base, patch) {
  const result = { ...base };
  for (const [key, value] of Object.entries(patch)) {
    assert.ok(Object.hasOwn(base, key), `Unexpected patch key: ${key}`);
    result[key] = typeof value === 'object' ? merge(base[key], value) : value;
  }
  return result;
}

function luminance(hex) {
  assert.match(hex, /^#[\dA-F]{6}$/);
  const [r, g, b] = hex.slice(1).match(/../g).map(s => {
    const x = parseInt(s, 16) / 255;
    return x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(colors, a, b, min = 4.5) {
  const x = luminance(colors[a]), y = luminance(colors[b]);
  const ratio = (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
  assert.ok(ratio >= min, `${a} / ${b} = ${ratio.toFixed(2)} < ${min}`);
}

test('216 unique combinations, both modes, no lost settings or unreadable text', () => {
  assert.deepEqual(theme.options.map(o => o.choices.length), [4, 3, 3, 2, 3]);
  assert.deepEqual(theme.options.map(o => o.choices[0].id), ['cobalt', 'compact', 'both', 'rounded', 'none']);
  const accents = {
    cobalt: ['#214FB6', '#9BBCFF'], graphite: ['#374151', '#D3DAE5'],
    pine: ['#176451', '#86D4BC'], iris: ['#5C4BA8', '#BCB0FF'],
  };
  let combinations = [[]];
  for (const option of theme.options) {
    assert.ok(option.name.en && option.name.zh);
    assert.equal(new Set(option.choices.map(c => c.id)).size, option.choices.length);
    combinations = combinations.flatMap(set => option.choices.map(choice => [...set, choice]));
  }
  const unique = new Set();
  for (const choices of combinations) {
    const [accent, density, done, shape, effect] = choices.map(c => c.id);
    let value = { light: theme.light, dark: theme.dark, style: theme.style };
    for (const { name, id, ...patch } of choices) {
      assert.ok(name.en && name.zh && id);
      value = merge(value, patch);
    }
    unique.add(JSON.stringify(value));
    const { light, dark, style } = value;
    assert.deepEqual(style.rows, { look: 'list', density, done });
    assert.deepEqual(style.checkbox, { shape, stroke: 2, mark: 'fill' });
    assert.equal(style.done, effect);
    assert.deepEqual([light.primary, dark.primary], accents[accent]);
    assert.deepEqual(Object.keys(light).sort(), Object.keys(dark).sort());
    for (const c of [light, dark]) {
      assert.equal(c.primary, c['graph-edge']);
      assert.equal(c.primary, c['chart-1']);
      assert.equal(new Set([1, 2, 3, 4, 5].map(i => c[`chart-${i}`])).size, 5);
      for (const bg of ['surface', 'surface-low', 'surface-container', 'surface-high', 'group']) {
        contrast(c, 'text', bg, 7);
        contrast(c, 'text-variant', bg);
        contrast(c, 'primary', bg);
        contrast(c, 'outline', bg, 3);
      }
      for (const bg of ['primary', 'primary-container', 'warn', 'selection', 'inverse-surface']) {
        contrast(c, `on-${bg}`, bg);
      }
      contrast(c, 'error', 'error-container');
      contrast(c, 'inverse-primary', 'inverse-surface');
      for (const bg of ['graph-ready', 'graph-waiting', 'graph-done']) contrast(c, 'text', bg, 7);
      for (const fg of ['graph-edge', 'rail', 'chart-1', 'chart-2', 'chart-3', 'chart-4', 'chart-5']) {
        contrast(c, fg, 'surface', 3);
      }
    }
  }
  assert.equal(unique.size, 216);
});
