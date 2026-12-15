import { readFile, mkdir, writeFile } from 'node:fs/promises';
const photos = JSON.parse(await readFile(new URL('../assets/originals.json', import.meta.url), 'utf8'));
const dir = new URL('../public/images/', import.meta.url);
await mkdir(dir, {recursive:true});
for (const [name, data] of Object.entries(photos)) await writeFile(new URL(name+'.webp',dir), Buffer.from(data,'base64'));
