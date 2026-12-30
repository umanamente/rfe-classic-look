// Shared shapes of the Classic pack. A picture is a list of SVG shapes in its own units.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import sharp from 'sharp';

// Some shaders of the pack are changed files of the mod. They come from its clone, beside this repository or in the variable MOD_PATH.
const mod = resolve(import.meta.dirname, '..', process.env.MOD_PATH ?? '../RimFactoryEvolved');
export const source = path => readFileSync(join(mod, path), 'utf8').replace(/^\uFEFF/, '').replace(/\r/g, '');

export const f = n => +n.toFixed(2);
export const grey = (v, tint = [255, 255, 255]) => '#' + tint.map(t => Math.round(v * t / 255).toString(16).padStart(2, '0')).join('');
export const box = (x, y, w, h, r, fill, more = '') => `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="${r}" fill="${fill}"${more ? ' ' + more : ''}/>`;
export const path = (d, fill, more = '') => `<path d="${d}" fill="${fill}"${more ? ' ' + more : ''}/>`;
export const line = (d, color, width, more = '') => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"${more ? ' ' + more : ''}/>`;
export const disc = (x, y, r, fill, more = '') => `<circle cx="${f(x)}" cy="${f(y)}" r="${r}" fill="${fill}"${more ? ' ' + more : ''}/>`;
export const at = (x, y, body, turn = 0, scale = 1) => `<g transform="translate(${f(x)} ${f(y)})${turn ? ` rotate(${turn})` : ''}${scale !== 1 ? ` scale(${scale})` : ''}">${body}</g>`;
export const range = (n, make) => Array.from({ length: n }, (_, i) => make(i)).join('');
export const outline = 'stroke="#000" stroke-width="8" stroke-linejoin="round"';

let ids = 0;
/** A gradient from the top to the bottom, or in another direction. Returns the paint. */
export const defs = [];
export function shade(from, to, dir = 'x2="0" y2="1"', middle = '') {
  const id = 'g' + ++ids;
  defs.push([id, `<linearGradient id="${id}" ${dir}><stop stop-color="${from}"/>${middle}<stop offset="1" stop-color="${to}"/></linearGradient>`]);
  return `url(#${id})`;
}
export function glow(color, r = .5) {
  const id = 'g' + ++ids;
  defs.push([id, `<radialGradient id="${id}" r="${r}"><stop stop-color="${color}"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></radialGradient>`]);
  return `url(#${id})`;
}

/** The housing of most machines: black outline, light top panel, darker front strip. */
export const housing = (w, h, { edge = 9, r = 24, top = '#d8d8d8', to = '#cfcfcf', front = '#8a8a8a', split = .82, x = 0, y = 0 } = {}) =>
  box(x + 1, y + 1, w - 2, h - 2, r, '#000') + box(x + edge, y + edge, w - 2 * edge, h - 2 * edge, r - edge / 2 - 3, front)
  + box(x + edge, y + edge, w - 2 * edge, (h - 2 * edge) * split, r - edge / 2 - 3, top === to ? top : shade(top, to, 'x2="1" y2="1"'));
export const vent = (x, y, w, n = 3, color = '#3c3c3c', gap = 7, h = 3.2) => range(n, i => box(x, y + i * gap, w, h, h / 2, color));
export const lamp = (x, y, color, w = 16, h = 7) => `<ellipse cx="${f(x + w / 2)}" cy="${f(y + h / 2)}" rx="${f(w / 2 + 14)}" ry="${f(h / 2 + 14)}" fill="${glow(color)}" opacity=".6"/>` + box(x, y, w, h, h / 2.4, color);
/** A small dark screen with lines of a program. */
export function mini(x, y, w, h, color = '#7fb2cc', kind = 'code') {
  const rows = Math.max(2, Math.round((h - 6) / 6)), step = (h - 7) / rows, cut = [.55, .8, .35, .62, .45, .72];
  const text = kind === 'code' ? range(rows, i => box(x + 5, y + 5 + i * step, (w - 10) * cut[i % 6], step * .42, .8, color) + (cut[i % 6] < .6 ? box(x + 8 + (w - 10) * cut[i % 6], y + 5 + i * step, (w - 10) * .2, step * .42, .8, color) : ''))
    : range(4, i => box(x + w * (.16 + i * .18), y + h * (.72 - .1 * i), w * .1, h * (.12 + .1 * i), .6, color)) + line(`M${f(x + w * .14)} ${f(y + h * .5)}L${f(x + w * .4)} ${f(y + h * .3)}L${f(x + w * .58)} ${f(y + h * .42)}L${f(x + w * .86)} ${f(y + h * .16)}`, color, 1.5);
  return box(x, y + h * .5, w, h * .5 + 4, 4, '#c9c6bc') + box(x, y, w, h, 4, '#161616', 'stroke="#2c2c2c" stroke-width="1.5"') + (kind.startsWith('<') ? kind : text);
}
/** A gear around 0,0. */
export function gear(r, hole, teeth, fill, extra = '') {
  const root = r * .78, a = 2 * Math.PI / teeth, p = (rad, t) => `${f(rad * Math.sin(t))} ${f(-rad * Math.cos(t))}`;
  let d = '';
  for (let i = 0; i < teeth; i++) {
    const c = i * a, foot = a * .325, top = a * .235;
    d += `${i ? 'L' : 'M'}${p(root, c - foot)}L${p(r * .955, c - top * 1.12)}Q${p(r, c - top)} ${p(r, c - top * .7)}A${r} ${r} 0 0 1 ${p(r, c + top * .7)}Q${p(r, c + top)} ${p(r * .955, c + top * 1.12)}L${p(root, c + foot)}A${f(root)} ${f(root)} 0 0 1 ${p(root, c + a - foot)}`;
  }
  return `<path fill="${fill}" fill-rule="evenodd" d="${d}ZM${hole} 0A${hole} ${hole} 0 1 0 ${-hole} 0A${hole} ${hole} 0 1 0 ${hole} 0Z"${extra}/>`;
}

/** Shapes in the coordinates of an enlarged original: the corner of its picture and the pixels per unit. */
export const traced = (x, y, k, body, ky = k) => `<g transform="scale(${1 / k} ${1 / ky}) translate(${-x} ${-y})">${[body].flat(9).join('')}</g>`;
/** Lines of a program. Each row is a list of a gap and a dash, in turn, in tenths of the width. */
const rows = [[0, 5, 1, 1], [0, 1, 1, 3], [0, 4, 1, 3, .6, 1], [0, 2.4, .8, 1.200], [0, 3, 1, 4], [0, 2, 1, 1, 1, 2]];
export const program = (x, y, w, h, color, n = 5, from = 0) => range(n, i => { let at = x; return rows[(i + from) % 6].map((d, j) => { const b = j % 2 ? box(at, y + i * h / n, d * w / 10, h / n * .4, h / n * .2, color) : ''; at += d * w / 10; return b; }).join(''); });
/** The cabinet of the assemblers, 256 units wide. */
export const cabinet = (top, front, split = 197) => [box(2, 2, 252, 252, 20, '#000'), box(9, 9, 238, 238, 12, front), box(9, 9, 238, split - 9, 12, top)].join('');
/** Its white version with a second small screen. */
export const whiteCabinet = c => cabinet(shade('#fff', '#fbfcfd', 'x2="1" y2="1"'), shade('#6e6e6e', '#8a8a8a', 'x2="1" y2="0"')) + box(16, 163, 50, 24, 5, '#a9a9a9') + box(16, 167, 50, 25, 6, '#141414') + program(22, 172, 40, 18, c, 4) + vent(23, 221, 26, 3, '#666', 7.500, 1.700);
/** Bars under a curve, as on the screens of the old assemblers. */
export const chart = (x, y, w, h, color) => range(5, i => box(x + i * w / 5, y + h * [.7, .5, .62, .3, .12][i] + h * .12, w / 5 * .6, h * (.88 - [.7, .5, .62, .3, .12][i]), 0, 'none', `stroke="${color}" stroke-width="${f(w * .04)}"`)) + line('M' + [.55, .3, .42, .14, 0].map((v, i) => `${f(x + (i + .3) * w / 5)} ${f(y + v * h)}`).join('L'), color, f(w * .04));
/** The shader of the mod draws nothing. The names are the inputs of its vertex stage. */
export const invisible = (look, name, inputs) => shader(look, name, `#version 450\n${inputs}\nlayout(location=0) out vec4 outColor;\nvoid main(){\n    outColor = vec4(0.);\n}`);

const files = [], texts = [], shaders = [];
/** Adds the fragment stage of a shader of the mod. */
export const shader = (look, name, code) => shaders.push([look, name, code.trim() + '\n']);
/** Adds a picture. The view is its size in the units of the shapes, px the width of the PNG file. */
export const add = (look, name, body, view, px, art = `Machines/${look}`, to = `Skin/Machines/${look}`) => files.push({ art, to, name, body: [body].flat(9).filter(Boolean).join('\n'), view: [view].flat(), px });
/** Adds the Machine.xml of a look. */
export const layout = (look, hide, layers = [], sockets = '') => texts.push([look, `<?xml version="1.0" encoding="utf-8"?>\n<Machine>\n${hide ? `  <hide>${hide}</hide>\n` : ''}${sockets ? `  <sockets>${sockets}</sockets>\n` : ''}${layers.length ? `  <layers>\n${layers.join('\n')}\n  </layers>\n` : ''}</Machine>\n`]);
/** A layer. The area is given in the units of the picture. */
export function layer(kind, [w, h], area, props) {
  const share = area.map((v, i) => typeof v === 'string' ? v : f(v / (i % 2 ? h : w) * 100)).join(' ');
  const { source, text, ...rest } = props;
  return `    <${kind}>\n` + [['source', source], ['text', text], ['area', share], ...Object.entries(rest)].filter(([, v]) => v !== undefined).map(([k, v]) => `      <${k}>${v}</${k}>`).join('\n') + `\n    </${kind}>`;
}
/** The small screen of a working machine: the product, the percentage and a bar. */
export const job = (view, [x, y, w, h], color) => [
  layer('picture', view, [x, y, h, h], { source: '{product}', when: 'working' }),
  layer('text', view, [x + h, y, w - h, h * .78], { text: '{progress}%', font: 'VT323', color, when: 'working' }),
  layer('picture', view, [x + h * 1.1, y + h * .84, w - h * 1.25, h * .13], { color, visible: '0 0 {progress} 100', when: 'working' })];
/** Two status lamps: the first is lit while there is power, the second when the machine is broken. */
export const lamps = (view, a, b, ok = '#3fe02c', bad = '#ff3020') => [
  layer('picture', view, a, { color: ok, when: 'idle working problem' }), layer('picture', view, b, { color: bad, when: 'broken' })];

/** Writes the SVG files and the files of the pack. */
export async function write(art, pack) {
  await Promise.all(files.map(async ({ art: drawing, to, name, body, view: [w, h = w], px }) => {
    const used = defs.filter(([id]) => body.includes(`(#${id})`)).map(d => d[1]).join('');
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">\n${used ? `<defs>${used}</defs>\n` : ''}${body}\n</svg>\n`;
    mkdirSync(`${art}/${drawing}`, { recursive: true }); mkdirSync(`${pack}/${to}`, { recursive: true });
    writeFileSync(`${art}/${drawing}/${name}.svg`, svg);
    await sharp(Buffer.from(svg), { density: Math.min(2400, 72 * px / w * 2) }).resize(px, Math.round(px * h / w), { fit: 'fill' }).png({ compressionLevel: 9 }).toFile(`${pack}/${to}/${name}.png`);
  }));
  for (const [look, text] of texts) { mkdirSync(`${pack}/Skin/Machines/${look}`, { recursive: true }); writeFileSync(`${pack}/Skin/Machines/${look}/Machine.xml`, text); }
  for (const [look, name, code] of shaders) { mkdirSync(`${pack}/Skin/Machines/${look}`, { recursive: true }); writeFileSync(`${pack}/Skin/Machines/${look}/${name}.frag.glsl`, code); }
  return files;
}
