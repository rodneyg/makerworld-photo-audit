import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';
import test from 'node:test';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');

test('site linked ZIP contains the current source files', async () => {
  const html = await readFile(resolve(root, 'site/index.html'), 'utf8');
  const href = html.match(/href="(\/downloads\/makerworld-photo-audit-[^"]+\.zip)"/);
  assert.ok(href, 'site download link exists');
  const archive = resolve(root, 'site', href[1].replace(/^\//, ''));
  const version = JSON.parse(await readFile(resolve(root, 'src/manifest.json'), 'utf8')).version;
  assert.equal(href[1], `/downloads/makerworld-photo-audit-${version}.zip`);
  const names = execFileSync('unzip', ['-Z1', archive], { encoding: 'utf8' }).trim().split('\n');
  const actual = new Set(names);
  async function listFiles(directory, prefix = '') {
    const entries = await readdir(directory, { withFileTypes: true });
    const files = [];
    for (const entry of entries) {
      const name = prefix ? `${prefix}/${entry.name}` : entry.name;
      if (entry.isDirectory()) files.push(...await listFiles(resolve(directory, entry.name), name));
      else files.push(name);
    }
    return files;
  }
  for (const name of await listFiles(resolve(root, 'src'))) {
    const contents = await readFile(resolve(root, 'src', name));
    const extracted = execFileSync('unzip', ['-p', archive, name], { encoding: 'buffer' });
    assert.deepEqual(extracted, contents, `${name} matches src`);
    assert.ok(actual.has(name), `${name} is packaged`);
  }
  assert.ok(actual.has('LICENSE'), 'package includes its license');
});
