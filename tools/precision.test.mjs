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

test('the plugin icon stays transparent when NextTodo tints its silhouette', () => {
  assert.equal(plugin.icon, 'icon.svg');
  const logo = readFileSync(plugin.icon, 'utf8');
  assert.match(logo, /viewBox="0 0 24 24"/);
  assert.match(logo, /^<svg\b[^>]*>\s*<path\b[^>]*\/>\s*<\/svg>\s*$/);
  assert.match(logo, /\bfill="none"/);
  assert.match(logo, /\bstroke="currentColor"/);
  assert.doesNotMatch(logo, /(?:script|href|<image|style|url\()/i);
});

test('one Precision entry with 24 glyphs, 14 folder colors and a click; no pages or permissions', () => {
  assert.deepEqual(Object.keys(plugin).sort(), [
    'api', 'author', 'categories', 'description', 'icon', 'name', 'screens', 'screenshots', 'themes', 'version',
  ]);
  assert.equal(plugin.api, '1.4');
  assert.deepEqual(plugin.themes.map(t => t.id), ['precision']);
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

function linearRGB(hex) {
  assert.match(hex, /^#[\dA-F]{6}$/);
  return hex.slice(1).match(/../g).map(s => {
    const x = parseInt(s, 16) / 255;
    return x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4;
  });
}

function luminance(hex) {
  const [r, g, b] = linearRGB(hex);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(colors, a, b, min = 4.5) {
  const x = luminance(colors[a]), y = luminance(colors[b]);
  const ratio = (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
  assert.ok(ratio >= min, `${a} / ${b} = ${ratio.toFixed(2)} < ${min}`);
  return ratio;
}

test('six settings preserve compatible preference keys and reset to the base on first choice', () => {
  assert.deepEqual(theme.options.map(o => [o.id, ...o.choices.map(c => c.id)]), [
    ['accent', 'cobalt', 'graphite', 'pine', 'iris'], ['completed', 'both', 'strike'],
    ['density', 'compact', 'standard', 'relaxed'], ['shape', 'rounded', 'square'],
    ['effect', 'none', 'pop'], ['edges', 'elbow', 'curved'],
  ]);
  for (const option of theme.options) assert.deepEqual(Object.keys(option.choices[0]).sort(), ['id', 'name']);
  const reading = theme.options[1];
  assert.deepEqual(reading.name, { zh: '阅读模式', en: 'Reading mode' });
  assert.deepEqual(reading.choices.map(c => c.name), [{ zh: '标准', en: 'Standard' }, { zh: '增强', en: 'Enhanced' }]);
});

test('graph states have a consistent lightness order, even without hue', () => {
  // Internal design floors for fills, not WCAG text thresholds. Check each palette
  // once, including full-severity Machado et al. (2009) colour vision simulations.
  const matrices = [
    [[0.152286, 1.052583, -0.204868], [0.114503, 0.786281, 0.099216], [-0.003882, -0.048116, 1.051998]],
    [[0.367322, 0.860646, -0.227968], [0.280085, 0.672501, 0.047413], [-0.011820, 0.042940, 0.968881]],
    [[1.255528, -0.076749, -0.178779], [-0.078411, 0.930809, 0.147602], [0.004733, 0.691367, 0.303900]],
  ];
  for (const reading of theme.options[1].choices) for (const mode of ['light', 'dark']) {
    const canvases = new Set();
    for (const choice of theme.options[0].choices) {
      const c = { ...theme[mode], ...choice[mode], ...reading[mode] };
      canvases.add(c.surface);
      const states = [c['graph-ready'], c['graph-waiting'], c['graph-done']];
      if (mode === 'dark') states.reverse();
      for (const matrix of [null, ...matrices]) {
        const [low, mid, high] = states.map(hex => {
          if (!matrix) return luminance(hex);
          const rgb = linearRGB(hex);
          const [r, g, b] = matrix.map(row => Math.max(0, Math.min(1, row.reduce((v, w, i) => v + w * rgb[i], 0))));
          return 0.2126 * r + 0.7152 * g + 0.0722 * b;
        });
        assert.ok(low < mid && mid < high, `${reading.id}/${choice.id}/${mode}: graph order`);
        assert.ok((high + 0.05) / (low + 0.05) >= 1.3, `${choice.id}/${mode}: ready vs done`);
      }
      contrast(c, 'graph-ready', 'graph-done', 1.48);
      contrast(c, 'graph-ready', 'graph-waiting', 1.25);
      contrast(c, 'graph-waiting', 'graph-done', 1.12);
      // Internal fill targets: keep the quietest node visible against the canvas.
      contrast(c, 'graph-done', 'surface', 1.12);
      if (mode === 'dark') {
        assert.ok(contrast(c, 'graph-edge', 'surface', 5) <= 6);
        if (choice.id === 'cobalt') contrast(c, 'selection', 'graph-ready', 1.15);
        if (reading.id === 'strike') {
          assert.ok(contrast(c, 'outline-variant', 'group', 1.8) <= 2.5);
          contrast(c, 'text', 'text-variant', 1.5);
        }
        const layers = ['surface', 'surface-low', 'group', 'surface-container', 'surface-high'];
        for (let i = 1; i < layers.length; ++i) assert.ok(luminance(c[layers[i]]) > luminance(c[layers[i-1]]));
      }
    }
    assert.equal(canvases.size, 4);
  }
});

test('192 unique combinations in light and dark; reading mode keeps all independent options', () => {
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
    const [accent, completed, density, shape, effect, edges] = choices.map(choice => choice.id);
    const enhanced = completed === 'strike';
    let value = { light: theme.light, dark: theme.dark, style: theme.style };
    for (const { name, id, ...patch } of choices) {
      assert.ok(name.en && name.zh && id);
      value = merge(value, patch);
    }
    unique.add(JSON.stringify(value));
    const { light, dark, style } = value;
    assert.deepEqual(style.rows, { look: 'list', density, done: completed });
    assert.equal(style.text.leading, density === 'relaxed' ? 'relaxed' : 'standard');
    assert.equal(style.separators, enhanced ? 'full' : 'inset');
    assert.deepEqual(style.graph, { radius: 6, edges, width: 2 });
    assert.deepEqual(style.checkbox, { shape, stroke: 2, mark: 'check' });
    assert.equal(style.badges, 'tonal');
    assert.equal(style.done, effect);
    assert.deepEqual([light.primary, dark.primary], accents[accent]);
    assert.deepEqual([light.text, dark.text], enhanced ? ['#101621', '#FFFFFF'] : ['#202632', '#EBF0F7']);
    assert.deepEqual(Object.keys(light).sort(), Object.keys(dark).sort());
    for (const c of [light, dark]) {
      for (let i = 1; i <= 4; ++i) assert.equal(c[`background-${i}`], c.surface);
      assert.ok(contrast(c, 'graph-edge', 'surface', 3) < contrast(c, 'primary', 'surface'));
      contrast(c, 'primary', 'selection');
      contrast(c, 'on-primary-container', 'graph-ready');
      contrast(c, 'selection', 'group', 1.25);
      if (enhanced) {
        contrast(c, 'outline-variant', 'group', 1.8);
        contrast(c, 'text-variant', 'group', 9);
      }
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
  assert.equal(unique.size, 192);
  assert.ok(combinations.length <= 256);
});
