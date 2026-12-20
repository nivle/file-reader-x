import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDir = join(dirname(fileURLToPath(import.meta.url)), '..');
const srcStandaloneDir = join(rootDir, 'projects', 'file-reader-x', 'src', 'standalone');
const distDir = join(rootDir, 'projects', 'file-reader-x', 'dist');
const distLegacyDir = join(distDir, 'dist');
const distCjsDir = join(distDir, 'cjs');

mkdirSync(distLegacyDir, { recursive: true });
mkdirSync(distCjsDir, { recursive: true });

copyFileSync(join(srcStandaloneDir, 'file-reader-x.js'), join(distLegacyDir, 'file-reader-x.js'));
copyFileSync(join(srcStandaloneDir, 'file-reader-x-cjs.cjs'), join(distLegacyDir, 'file-reader-x-cjs.js'));
copyFileSync(join(srcStandaloneDir, 'file-reader-x-cjs.cjs'), join(distCjsDir, 'file-reader-x.cjs'));
copyFileSync(join(srcStandaloneDir, 'file-reader-x-esm.js'), join(distLegacyDir, 'file-reader-x-esm.js'));

const pkgPath = join(distDir, 'package.json');
const pkg = JSON.parse(readFileSync(pkgPath, 'utf8'));

pkg.main = './cjs/file-reader-x.cjs';
pkg.module = './fesm2022/file-reader-x.mjs';
pkg.fesm2022 = './fesm2022/file-reader-x.mjs';
pkg.sideEffects = true;
pkg.exports = {
  '.': {
    types: './types/file-reader-x.d.ts',
    require: './cjs/file-reader-x.cjs',
    import: './fesm2022/file-reader-x.mjs',
    default: './fesm2022/file-reader-x.mjs'
  },
  './dist/file-reader-x.js': './dist/file-reader-x.js',
  './dist/file-reader-x-cjs.js': './cjs/file-reader-x.cjs',
  './dist/file-reader-x-esm.js': './dist/file-reader-x-esm.js',
  './package.json': {
    default: './package.json'
  }
};

writeFileSync(pkgPath, JSON.stringify(pkg, null, 2) + '\n', 'utf8');
console.log('Added standalone JS, CJS, and ESM bundles and updated exports in projects/file-reader-x/dist/package.json');
