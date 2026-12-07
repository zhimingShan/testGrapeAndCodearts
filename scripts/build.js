import { cp, rm } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const source = new URL('../src/', import.meta.url);
const project = fileURLToPath(new URL('..', import.meta.url));
const output = resolve(project, 'dist');
if (dirname(output) !== resolve(project)) throw new Error('Invalid build directory');
await rm(output, { recursive: true, force: true });
await cp(source, output, { recursive: true });
console.log('构建完成：dist/');
