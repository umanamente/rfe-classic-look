// Ports, item slides and network stores.
import { add, at, box, disc, line, path, range, shade, vent, glow, grey, shader, source } from '../lib.mjs';
const st = (c, w = 2) => `stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const oval = (x, y, a, b, fill, more = '') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${fill}" ${more}/>`;
const poly = (p, fill, more) => path('M' + p.map((v, i) => i % 2 ? v + (i < p.length - 1 ? 'L' : 'Z') : v + ' ').join(''), fill, more);
const mirror = body => `<g transform="scale(-1 1)">${body}</g>`;
/** A cell of an atlas, or a whole picture, with the origin in the middle. */
const cell = (x, y, size, half, body) => `<svg x="${x}" y="${y}" width="${size}" height="${size}" viewBox="${-half} ${-half} ${2 * half} ${2 * half}">${body}</svg>`;

// Ports, 100 units to a tile. The goods of the mod rise from the round opening, so it keeps its place.
const port = (look, name, body, px = 256) => add(look, name, cell(0, 0, 100, 50, [body].flat(9).join('')), 100, px);
const casing = box(-49, -48.500, 98, 97, 15, '#000') + box(-45.500, -45, 91, 90, 11.500, '#8f8f8f') + box(-45.500, -45, 91, 77.500, 11.500, shade('#ffffff', '#ececec'));
const bands = split => split ? [[-29, 26.8], [2.2, 26.8]] : [[-29, 58]];
const band = (split, c, frame) => bands(split).map(([x, w]) => (frame ? box(x - 1.300, 33.700, w + 2.600, 12, 5, '#6a6a6a') : '') + box(x, 34.900, w, 9.500, 4, c)).join('');
const mask = split => box(-50, -50, 100, 100, 0, '#000') + bands(split).map(([x, w]) => box(x, 34.900, w, 9.500, 4, '#f00')).join('');
const well = oval(0, -6, 37.4, 36.6, '#8e8e8e') + oval(0, -2.500, 33.500, 32.500, shade('#474747', '#2c2c2c'));
// Light in the well. It shines in the dark, so the rim is no part of it.
const light = color => oval(0, -2.500, 33.500, 32.500, '#1d1b22') + oval(0, -2.500, 33.500, 32.500, glow(color, .52), 'opacity=".34"') + oval(0, -17, 27, 17, glow(color), 'opacity=".4"');
const pointer = input => { const s = input ? 3.600 : -3.600, d = `M-8.200 ${-36.900 - s}L0 ${-36.900 + s}L8.200 ${-36.900 - s}`; return line(d, '#000', 8) + line(d, input ? '#d98af0' : '#7dbdf5', 4.600); };
const purple = '#a55bbd', blue = '#4a7fcc';
for (const [look, name, split, color] of [['PortI', 'IO_Port', false, purple], ['PortII', 'IO_Advanced', true, blue]]) {
  port(look, name, [casing, band(split, '#fff', true), well]);
  port(look, name + '_m', mask(split));
  port(look, name + 'Icon', [casing, band(split, '#c9c9c9', true), well, light(color), pointer(!split)]);
  port('PortParts', split ? 'PortBandSplit' : 'PortBand', band(split, '#fff'));
}
port('PortParts', 'PortIntake', light(purple)); port('PortParts', 'PortOutlet', light(blue)); port('PortParts', 'PortInMark', pointer(true)); port('PortParts', 'PortOutMark', pointer(false));
const pane = (fill, more = '') => box(-39, -39, 78, 55, 6, fill, more);
const cold = lit => pane(lit ? shade('#8fd8ee', '#2f6f86') : shade('#3a4a50', '#5a6c73')) + (lit ? box(-30, -37, 60, 2.600, 1.300, '#eaffff') : '') + line('M-34 0H34', lit ? '#bff0fb' : '#7b8e95', 1.500);
const frost = path('M-39 -33A6 6 0 0 1 -33 -39H-12L-39 -8Z', '#fff', 'opacity=".28"') + path('M-39 6L6 -39H14L-39 14Z', '#fff', 'opacity=".18"') + [[-39, 16, 1, -1], [39, 16, -1, -1], [39, -39, -1, 1]].map(([x, y, a, b]) => `<g transform="translate(${x} ${y}) scale(${a} ${b})">` + path('M0 6A6 6 0 0 1 6 0H24Q20 3 14 3Q12 8 6 8Q5 14 0 20Z', '#f2fdff', 'opacity=".85"') + '</g>').join('') + pane('none', st('#e6faff', 1.500));
const fridge = lit => [casing, box(-43.500, -43.500, 87, 64, 9, '#8e8e8e'), cold(lit), box(-26, 21.500, 52, 7.500, 3.700, '#5c5c5c', st('#1c1c1c', 1.500))];
port('PortFridge', 'IO_Fridge', [...fridge(false), band(false, '#fff', true)]); port('PortFridge', 'IO_Fridge_m', mask(false));
port('PortFridge', 'IO_FridgeIcon', [...fridge(true), frost, band(false, '#8fe0ff', true)]);
port('PortFridge', 'PortCold', cold(true)); port('PortFridge', 'PortGlass', frost);
const arrow = (c, w = 10) => line('M-14 0H19M6 -14L20 0L6 14', c, w);
const piston = box(-6.500, -22, 12, 44, 3, '#000') + box(-4, -19.500, 7, 39, 1.500, '#8e8e8e') + box(-4, -19.500, 3, 39, 1.500, '#d8d8d8');
const pusher = (turn, icon) => [casing, band(false, icon ? '#c9c9c9' : '#fff', true), at(0, -6, box(-34, -29, 69, 58, 5, '#dfe2ea') + line('M-22 -29V-20H-8M30 29V18H16M-34 14H-26M34 -16H22', '#c3c7d2', 1.300) + arrow('#c08a3c', 11) + arrow('#dba552', 8) + box(-39, -12, 11, 24, 3, '#5c5c5c', st('#000', 2.500)), turn)];
for (const [side, turn] of [['east', 0], ['south', 90], ['west', 180], ['north', 270]]) { port('PortPusher', 'IO_Pusher_' + side, pusher(turn)); port('PortPusher', `IO_Pusher_${side}m`, mask(false)); }
port('PortPusher', 'IO_PusherIcon', [pusher(0, true), at(-30, -6, piston)]); port('PortParts', 'PortArrow', arrow('#dba552', 8));
port('PortPusher', 'PortPiston', piston);
port('PortPusher', 'PortRod', box(-52, -7, 104, 14, 0, '#000') + box(-52, -4.500, 104, 9, 0, '#8e8e8e') + box(-52, -4.500, 104, 4, 0, '#d8d8d8'));
port('PortPusher', 'PortRectTray', box(-33, -25, 66, 53, 6, '#000') + box(-30.500, -22.500, 61, 48, 4, '#8f8f8f') + box(-30.500, -22.500, 61, 43, 4, '#f4f4f4'));
port('PortPusher', 'PortLift', oval(0, 2, 31, 29, '#000') + oval(0, 3.500, 28.500, 25, '#8f8f8f') + oval(0, 0, 28.500, 24.500, '#f4f4f4'));

// Item slide, 112 units to a tile: chassis, pan, lip and pins move apart, so each has its own cell.
const pivot = (x, y) => disc(x, y, 10.500, '#000') + disc(x, y, 7.500, '#8e8e8e') + disc(x, y, 3, '#e0e0e0');
const rail = shade('#e2e2e2', '#a8a8a8'), floor = shade('#3a3a3a', '#5a5a5a');
const chevron = (turn, k = 1) => at(0, -5, line('M-7 -13L6 0L-7 13', '#7fd4ff', 6), turn, k);
function slide(side, part) {
  if (part === 0) return box(-54, -52, 108, 105, 9, '#000') + box(-49, -47, 98, 95, 5, '#5a5a5a') + box(-49, -47, 98, 83, 5, shade('#9a9a9a', '#848484')) + box(-45, -40, 86, 72, 5, '#222');
  const h = side % 2, north = side === 0, o = st('#000', 4), wrap = side === 3 ? mirror : b => b;
  if (h) return wrap(part === 1 ? poly([-50, -37, 46, -30, 50, 22, -45, 21], floor, o) + poly([-50, -45, -37, -45, 49, -38, 49, -27, -38, -28, -34, 19, -46, 25], rail, o) + chevron(0) : part === 2 ? poly([-46, 8, 48, 13, 44, 31, -33, 34, -43, 27], rail, o) + line('M-20 21L26 23', '#7a7a7a', 3) : pivot(34, 31));
  if (part === 1) return poly([-42, -39, 42, -39, 45, 24, -45, 24], floor, o) + (north ? '' : box(-44, -44, 88, 15, 4, rail, o)) + [b => b, mirror].map(k => k(poly(north ? [31, -39, 43, -39, 49, 24, 34, 26] : [33, -40, 48, -40, 42, 27, 29, 27], rail, o))).join('') + chevron(north ? -90 : 90);
  if (part === 2) return north ? poly([-48, 10, 48, 10, 44, 33, -44, 33], rail, o) + line('M-16 22H16', '#7a7a7a', 3) : box(-41, 22, 82, 10, 3, '#8e8e8e', st('#000', 3));
  return [-36, 36].map(x => pivot(x, north ? -35 : 27)).join('');
}
['north', 'east', 'south', 'west'].forEach((side, i) => add('ItemSlide', 'ItemSlide_' + side, cell(0, 0, 112, 56, range(4, p => slide(i, p))), 112, 224));
add('ItemSlide', 'ItemSlide', cell(0, 0, 112, 56, range(4, p => slide(1, p))), 112, 224);
add('ItemSlide', 'ChuteParts', range(4, s => range(4, p => cell(p * 112, s * 112, 112, 56, slide(s, p)))), 448, 896);

// Network stores, 40 units to a tile. The mod draws the contents left and the numbers right.
const stores = {
  CargoPlatform: { look: 'StorageUnit', icon: 'DigitalIcon', left: '#6c6c6c', dark: '#4a4a4a', edge: '#2c2c2c', right: '#dadada', to: '#b4b4b4', mark: '#5c5c5c', back: '#2a2a2a' },
  ColdStorageUnit: { look: 'StorageArchive', icon: 'ArchiveIcon', left: '#5a5a5a', dark: '#3c3c3c', edge: '#222222', right: '#8c8c8c', to: '#707070', mark: '#2e2e2e', back: '#1c1c1c' },
  CoolDSU: { look: 'StorageFridge', icon: 'RefrigeratedIcon', left: '#b9c6cc', dark: '#7c8b92', edge: '#4f5d64', right: '#f4f8fa', to: '#d3dde2', mark: '#5f8398', back: '#31434a' },
};
const marks = {
  StorageUnit: c => line('M-10 -5L0 -11L10 -5V6L0 12L-10 6ZM-10 -5L0 1L10 -5M0 1V12', c, 2.400),
  StorageArchive: c => box(-11, -11, 22, 22, 2, 'none', st(c, 2.400)) + line('M-11 0H11M-3.500 -5.500H3.500M-3.500 5.500H3.500', c, 2.400),
  StorageFridge: c => at(-9, 1, range(6, i => at(0, 0, line('M0 0V-10.500M-3 -8L0 -5.500L3 -8', c, 2), i * 60))) + at(11, 0, line('M0 -10V8', c, 7) + line('M0 -10V8', '#eef4f7', 3.600) + disc(0, 9.500, 5, c) + line('M0 -2V9', c, 2) + range(4, i => line(`M7 ${-11 + i * 4.500}H${i % 2 ? 10 : 12}`, c, 1.600))),
};
const dish = ({ dark, right, to }) => at(0, -48.8, box(-12, -6, 24, 10, 2.500, '#000') + box(-9.500, -4, 19, 6, 1.500, dark) + line('M0 -5V-13', '#000', 8) + line('M0 -5V-13', '#9a9a9a', 4)
  + at(0, -11.2, path('M3 -17C-16 -15 -16 15 3 17Z', dark, st('#000', 2.500)) + oval(3, 0, 7.8, 16.6, shade(right, to), st('#000', 2.300)) + line('M1 0H16', '#000', 4.500) + line('M1 0H16', '#b0b0b0', 2) + disc(16.8, 0, 3.300, '#e0e0e0', st('#000', 1.800)), -29.2));
function store(s, idle) {
  const well = at(-21.5, -8, box(-28.500, -37.500, 57, 75, 4, '#000') + box(-26, -35, 52, 70, 2.500, s.back) + (s.look === 'StorageUnit' ? range(4, i => box(-25, -34 + i * 18.650 - 1.500, 50, 13.500, 1.500, '#383838') + box(-25, -34 + i * 18.650 + 12, 50, 2, 1, '#565656')) : s.look === 'StorageArchive' ? range(10, r => range(8, c => box(-23.35 + c * 5.97, 24.9 - r * 6.08, 4.850, 4.850, .6, '#2f2f2f'))) : range(3, i => line(`M-25 ${-17 + i * 16.1}H25`, '#5f7680', 1.500)) + line('M0 -34V34', '#5f7680', 1.500) + path('M-26 2V-12L-6 -35H6Z', '#fff', 'opacity=".12"')));
  return [box(-57.500, -56.500, 115, 113, 6, '#000'), box(-54.500, -53.500, 60, 89, 3.500, s.left), box(5, -57, 3, 94, 0, '#000'), box(8, -53.500, 46.500, 89, 3.500, shade(s.right, s.to)), line('M20 -53V-49L24 -46H48L54 -51', s.mark, 1.200), well,
    at(29, -29, marks[s.look](s.mark), 0, .9), box(9.500, -12, 39, 36, 3, '#000') + box(11.500, -10, 35, 32, 1.500, '#15191b'),
    // The front ledge under both halves.
    box(-57.500, 34, 115, 22.500, 5, '#000') + box(-54.500, 37, 109, 16.500, 3, shade(s.dark, s.edge)) + box(-54.500, 37, 109, 2.200, 1, s.left), box(-13, 39.500, 26, 11.500, 3, '#000') + box(-11, 41.300, 22, 8, 2, s.left) + box(-7, 43.500, 14, 3, 1.500, '#101010'), box(-48, 43.500, 22, 2.500, 1.200, '#8fd8ff')];
}
const digits = n => String(n);
const seven = { 0: 'abcdef', 1: 'bc', 2: 'abged', 3: 'abgcd', 4: 'fgbc', 5: 'afgcd', 6: 'afgedc', 7: 'abc', 8: 'abcdefg', 9: 'abcfgd' }, bar = { a: 'M0 0H6', b: 'M6 0V6', c: 'M6 6V12', d: 'M0 12H6', e: 'M0 6V12', f: 'M0 0V6', g: 'M0 6H6' };
const number = (n, x, y, c) => { const s = digits(n), k = Math.min(.8, 30 / (s.length * 9)); return at(x, y, [...s].map((d, i) => at((i - s.length / 2) * 9 + 1.5, -6, line([...seven[d]].map(q => bar[q]).join(''), c, 1.800))).join(''), 0, k); };
const drawer = (x, y, w, h, c) => box(x, y, w, h, 1.500, '#000') + box(x + 1.200, y + 1.200, w - 2.400, h - 2.400, 1, c) + box(x + 1.200, y + h * .55, w - 2.400, h * .45 - 1.200, 1, '#000', 'opacity=".28"') + box(x + 4, y + h * .68, w * .2, 1.600, .6, '#1c1c1c') + box(x + w - 13, y + h * .7, 3.500, 1.200, .5, '#d8402c') + box(x + w - 7.500, y + h * .7, 3.500, 1.200, .5, '#d8402c');
const contents = { StorageUnit: ['#a3937c', '#8d9aa2', '#a08484'].map((c, i) => drawer(-48.500, 12.300 - 18.650 * i, 54, 15.500, c)).join(''),
  StorageArchive: at(-21.5, -8, range(9, r => range(r === 8 ? 4 : 8, c => box(-23.35 + c * 5.97, 24.9 - r * 6.08, 4.850, 4.850, .6, '#4f8fe0')))),
  StorageFridge: at(-21.5, -8, range(7, i => drawer(i % 2 ? 2 : -23, 17.5 - (i >> 1) * 16.1, 21, 14, ['#8fa6b0', '#a8929c', '#93a68f', '#a8a08a'][i % 4]))) };
for (const [name, s] of Object.entries(stores)) {
  add(s.look, name + '_Body', at(60, 80, store(s).join('')), [120, 160], 480);
  add(s.look, name + '_Antenna', at(24, 80, dish(s)), [48, 40], 192);
  add(s.look, name, at(60, 80, store(s).join('') + dish(s)), [120, 160], 480);
  add(s.look, s.icon, at(72, 82, store(s).join('') + dish(s) + contents[s.look] + { StorageUnit: number(684, 29, -2.5, '#f0f0e0') + number(768, 29, 13.5, '#8fe0b8'), StorageArchive: number(8900, 29, -2.5, '#f0f0e0') + number(10000, 29, 13.5, '#f0c878'), StorageFridge: number(456, 29, -2.5, '#f0f0e0') + number(512, 29, 13.5, '#9ae0f4') }[s.look]), 144, 288);
}

// The contents on the front: plain drawers with a handle and two lamps in place of the painted cassettes of the mod.
const own = source('Modules/Storage/StorageUnits/Graphics/Shaders/Map/RFE_StorageDisplay.frag.glsl');
const change = (text, from, to) => { if (!text.includes(from)) throw Error('The shader of the stores has changed: ' + from); return text.replace(from, to); };
let display = change(own, 'vec4 cassette(vec2 p', `// p from the upper left corner of the drawer, in units of 1/40 tile.
vec4 drawer(vec2 p, vec2 size, int i) {
    vec2 edge = min(p,size-p);
    float side = min(edge.x,edge.y), aa = max(.05,footprint*.6);
    if (side < 0.) return vec4(0.);
    vec3 color = mix(vec3(.52),slot(i),.45)*(p.y > size.y*.55 ? .70 : 1.);
    vec2 handle = abs(p-vec2(4.+size.x*.1,size.y*.74))-vec2(size.x*.1,.8);
    color = mix(color,vec3(.10),1.-smoothstep(-aa,aa,max(handle.x,handle.y)));
    vec2 lamp = abs(vec2(abs(p.x-size.x+8.5)-2.75,p.y-size.y*.74))-vec2(1.6,.6);
    color = mix(color,vec3(.85,.25,.17),1.-smoothstep(-aa,aa,max(lamp.x,lamp.y)));
    return vec4(mix(vec3(0.),color,smoothstep(1.2-aa,1.2+aa,side)),1.);
}
vec4 cassette(vec2 p`);
display = change(display, 'return dyed(sprite(vec2(32.,36.)+local),row);', 'return drawer(local+vec2(27.,7.75),vec2(54.,15.5),row);');
display = change(display, `layer = dyed(sprite(local+vec2(69.15,28.23)),(3-row)*2+side);
            layer.rgb = mix(layer.rgb, vec3(.53,.84,.98),.09);`, `layer = drawer(local,vec2(21.5,14.6),(3-row)*2+side);
            layer.rgb = mix(layer.rgb,vec3(.53,.84,.98),.12*layer.a);`);
shader('StorageParts', 'RFE_StorageDisplay', display);
