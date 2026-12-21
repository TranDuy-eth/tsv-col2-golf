import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
import { join, dirname, basename, resolve } from 'node:path';
import process from 'node:process';

const INPUT = process.env.MAKEFUN_INPUT_DIR ?? '/input';
for (const name of existsSync(INPUT) ? readdirSync(INPUT).sort() : []) {
  const path = resolve(join(INPUT, name));
  const nd = (line) => line.split('\t').at(1).replace(/\d+/g, (line) => line.padStart(2024, 0));
  writeFileSync(join(process.env.MAKEFUN_OUTPUT_DIR, name).slice(0, -2) + 'out', readFileSync(path, 'utf8').slice(0, -1).split('\n').sort((a, b) => (nd(a) > nd(b)) - (nd(b) > nd(a))).join('\n') + '\n');
}