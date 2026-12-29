import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { basename, dirname } from 'node:path';
import { pathToFileURL } from 'node:url';
import { icons } from './icons.mjs';
import { makeClick } from './sound.mjs';
import { manifest } from './theme.mjs';

export function files() {
  const { version } = JSON.parse(readFileSync(new URL('../package.json', import.meta.url)));
  const paths = Object.fromEntries(Object.keys(icons).map(file => [basename(file, '.svg'), file]));
  return {
    'plugin.json': JSON.stringify(manifest(version, paths), null, 2) + '\n',
    ...icons,
    'sounds/done.wav': makeClick(),
  };
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  for (const [file, content] of Object.entries(files())) {
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, content);
  }
}
