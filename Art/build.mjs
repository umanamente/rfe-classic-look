/** Draws the pack: SVG files in Art/Machines, and the files of the game in Mod/Skin.   npm run build [group ...] */
import { readdirSync } from 'node:fs';
import { join } from 'node:path';
import { write } from './lib.mjs';

const root = import.meta.dirname, groups = readdirSync(join(root, 'groups')).map(f => f.replace('.mjs', '')), only = process.argv.slice(2);
for (const group of only.length ? only : groups) await import(`./groups/${group}.mjs`);
console.log((await write(join(root, 'Machines'), join(root, '../Mod'))).length, 'pictures');
