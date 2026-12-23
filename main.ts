// returns plain values, so each can be tested on its own.

import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
import { join, dirname, basename, resolve } from 'node:path';
import process from 'node:process';

const INPUT = process.env.MAKEFUN_INPUT_DIR ?? '/input';
for (const name of existsSync(INPUT) ? readdirSync(INPUT).sort() : []) {
  const path = resolve(join(INPUT, name))
    writeFileSync(join(process.env.MAKEFUN_OUTPUT_DIR, name).slice(0, -2) + 'out', readFileSync(path, 'utf8').slice(0, -1).split('\n')
    .map((line) =>({toString: () => line.split(/\t/) [1].replace(/\d+/g, (line) => line.padStart(2024, 0)), line })).sort()
    .map((line) => line.line).join('\n') + '\n');
      }