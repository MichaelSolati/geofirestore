import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {readdirSync, readFileSync, statSync} from 'node:fs';
import {join} from 'node:path';

function declarationFiles(dir) {
  return readdirSync(dir).flatMap(name => {
    const path = join(dir, name);
    return statSync(path).isDirectory()
      ? declarationFiles(path)
      : path.endsWith('.d.ts') || path.endsWith('.d.cts')
        ? [path]
        : [];
  });
}

// 1. Ensure both packed tarballs include LICENSE.md
for (const workspace of ['geofirestore-core', 'geofirestore']) {
  const raw = execFileSync(
    'npm',
    ['pack', '--dry-run', '--json', `--workspace=${workspace}`],
    {encoding: 'utf8'},
  );
  const [info] = JSON.parse(raw);
  const files = info.files.map(f => f.path);
  assert.ok(
    files.includes('LICENSE.md'),
    `${workspace} tarball is missing LICENSE.md`,
  );
}

// 2. Ensure generated declarations do not leak internal @firebase/* packages
for (const pkgDir of ['packages/core/dist', 'packages/geofirestore/dist']) {
  for (const file of declarationFiles(pkgDir)) {
    const source = readFileSync(file, 'utf8');
    assert.ok(
      !source.includes("'@firebase/") && !source.includes('"@firebase/'),
      `Internal @firebase/* type leaked into ${file}`,
    );
  }
}

// 3. Ensure geofirestore/web does not pull in the compat class chunk
const webBundle = readFileSync('packages/geofirestore/dist/web.js', 'utf8');
assert.ok(
  !webBundle.includes('GeoCollectionReference'),
  'packages/geofirestore/dist/web.js should not import the GeoCollectionReference compat chunk',
);

console.log(
  'PASS: tarballs include LICENSE.md, no @firebase/* type leaks, and web entry is decoupled from compat chunk.',
);
