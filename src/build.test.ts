import { execFileSync } from 'node:child_process';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

let outDir: string;

beforeAll(async () => {
  outDir = await mkdtemp(join(tmpdir(), 'use-clipboard-api-'));
  execFileSync('node_modules/.bin/tsup', ['--out-dir', outDir, '--silent']);
}, 30_000);

afterAll(() => rm(outDir, { recursive: true, force: true }));

describe('build', () => {
  it.each(['index.mjs', 'index.js'])('marks %s as a client module', async (file) => {
    const code = await readFile(join(outDir, file), 'utf8');

    expect(code.startsWith("'use client';")).toBe(true);
  });
});
