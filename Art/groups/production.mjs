// S.A.L. machines, assemblers, the recipe database, the robotics table and batteries. Units: 256 across.
import { add, at, box, disc, line, path, range, shade, grey, vent, lamp, glow, gear, layout, layer, job, traced, program, chart, cabinet, whiteCabinet } from '../lib.mjs';
const S = 256, V = [S, S], A = 'idle working problem broken off';
const flip = body => `<g transform="translate(${S} 0) scale(-1 1)">${[body].flat(9).join('')}</g>`;

// S.A.L. Panel, arrow and gears for each side; gears as x, y, radius, start angle.
const sides = {
  north: { panel: [27, 86, 202, 111], arrow: [128, 57, 0], gears: [[145, 123, 27, 0], [98.5, 132, 18.5, 11], [121.5, 167, 22.5, 14]] },
  east: { panel: [26.5, 26.5, 146, 170], arrow: [203, 111, 90], gears: [[119.5, 89, 33, 0], [64, 99.5, 22, 11], [92, 140, 27, 14]] },
  south: { panel: [27, 27, 202, 110], arrow: [128, 168, 180], gears: [[147, 63.5, 27, 0], [100.5, 72.5, 18.5, 11], [123.5, 107, 22.5, 14]] },
};
sides.west = { panel: [83.5, 26.5, 146, 170], arrow: [53, 111, 270], gears: sides.east.gears.map(([x, ...g]) => [256 - x, ...g]) };
function sal(side, tint, gears) {
  const s = sides[side], [x, y, w, h] = s.panel, arrow = grey(255, tint.map(t => t + (255 - t) * .3)); // a little lighter than the body, to show on a dark machine
  return [box(11.5, 12, 233, 233, 19, '#000'), box(19.5, 20, 217, 217, 11, grey(134, tint)), box(19.5, 20, 217, 183, 11, grey(212, tint)), box(x, y, w, h, 11, '#808080'), line(`M${x + 11} ${y + .75}H${x + w - 11}`, '#6a6a6a', 1.5),
    at(s.arrow[0], s.arrow[1], path('M0 -26L25.5 -1.5H-25.5Z', arrow, `stroke="${arrow}" stroke-width="3" stroke-linejoin="round"`) + range(3, i => box(-27, 7 + i * 8, 54, 4.2, 2.1, '#5c5c5c')), s.arrow[2]), gears ? s.gears.map(([gx, gy, r, turn]) => at(gx, gy, gear(r, r * .37, 8, '#fff'), turn)) : ''];
}
const salLayers = ['north', 'east', 'south'].flatMap(side => { const { gears, panel: [x, y, w, h] } = sides[side]; return [
  ...gears.map(([gx, gy, r, turn], i) => layer('picture', V, [gx - r, gy - r, 2 * r, 2 * r], { source: 'Gear', rotate: `${turn}${i ? '-' : '+'}{progress}*18`, side, when: A })),
  layer('picture', V, [x + 10, y + h - 9, w - 20, 4], { visible: '0 0 {progress} 100', side, when: 'working' })]; });
for (const [look, tint, main, icon = main + 'Icon', packed] of [['SalI', [102, 102, 105], 'CrafterI', undefined, 'CrafterIPacked'], ['SalII', [255, 255, 255], 'SAL', 'CrafterIIIcon', 'CrafterIIPacked'],
  ['OverclockedI', [15, 100, 130], 'OverclockedI', undefined, 'OverclockedIPacked'], ['OverclockedII', [34, 74, 158], 'OverclockedII', undefined, 'OverclockedIIPacked'], ['Prime', [153, 0, 0], 'Prime', undefined, 'PrimePacked'],
  ['Cooker', [95, 120, 70], 'Cooker'], ['Miner', [150, 120, 30], 'Miner'], ['ArtistI', [133, 97, 67], 'ArtistI'], ['ArtistII', [180, 60, 60], 'ArtistII']]) {
  for (const side in sides) add(look, `${main}_${side}`, sal(side, tint, false), S, 512);
  add(look, icon, sal('north', tint, true), S, 256);
  if (packed) add(look, packed, [sal('south', tint, true), [66, 172].map(x => box(x, 9, 18, 239, 2, '#8a6a3c', 'stroke="#4d3a1e" stroke-width="3"'))], S, 256); // the game draws the crate itself
  add(look, 'Gear', at(128, 128, gear(127, 47, 8, '#fff')), S, 128);
  layout(look, 'screen', salLayers);
}

// Assemblers: a gear drives two pulleys. The better models have a network in place of half of the gear.
const pulley = (x, y, r, hole, c) => disc(x, y, (r + hole) / 2, 'none', `stroke="${c}" stroke-width="${r - hole}"`);
const drive = c => line('M99 100L146 60M124 146L139 110M146 98L171 81', c, 6) + pulley(160, 71.5, 17, 5.5, c) + pulley(151.5, 109, 14, 3, c);
const half = c => `<svg x="-9" y="-30" width="40" height="60" viewBox="-9 -30 40 60">${gear(28, 17, 8, c)}</svg>` + path('M8 -11Q13 -7 13 0', 'none', `stroke="${c}" stroke-width="2"`)
  + line('M-16 -20H-9M-11 -9.500H-8L-2 0L-8 9.500H-11M-18 0H-5M-16 20H-9', c, 2.600) + [[-20, -20], [-15, -9.500], [-22, 0], [-2, 0], [-15, 9.500], [-20, 20]].map(([x, y]) => disc(x, y, 3.600, 'none', `stroke="${c}" stroke-width="2.600"`)).join('');
const whole = c => gear(28, 8, 8, c) + disc(0, 0, 3, c);
const fast = c => range(3, i => line(`M${148 + i * 10} 128H${153 + i * 10}L${160 + i * 10} 139L${153 + i * 10} 150H${148 + i * 10}L${155 + i * 10} 139Z`, c, 1.800));
const light = (top, to) => cabinet(shade(top, to, 'x2="1" y2="1"'), shade('#6e6e6e', '#8a8a8a', 'x2="1" y2="0"'));
const screen = (x, y, w, h, c, right) => box(x, y, w, h, 6, '#141414') + program(x + 6, y + 5, w * .42, h - 8, c, 5) + right(x + w * .56, y + 6, w * .34, h - 11, c);
const cogs = (x, y, w, h, c) => at(x + w * .3, y + h * .62, gear(6.500, 2.600, 8, c)) + at(x + w * .78, y + h * .3, gear(4.400, 1.700, 8, c));
const plain = () => [light('#dedede', '#d6d6d6'), vent(21, 233, 36, 2, '#303030', 6, 2.600)];
// Woven carbon with a red band.
const slab = () => [cabinet(shade('#3a3a3a', '#1c1c1c', 'x2=".6" y2="1"'), '#0f1113', 211), range(33, i => line(`M12 ${12 + i * 6}H244`, '#000', 1.200, 'opacity=".28"')) + range(38, i => line(`M${14 + i * 6} 10V208`, '#000', 1.200, 'opacity=".28"')),
  path('M88 211L218 9H235A12 12 0 0 1 247 21V211Z', shade('#3a0b0c', '#260708', 'x2="0" y2="1"'), 'opacity=".96"'), path('M247 80L164 211H174L247 98ZM247 178L227 211H235L247 193Z', '#15181a'), line('M246 79L163 210M246 177L226 210', '#4d5052', 1), vent(28, 219, 37, 4, '#050505', 6.500, 3.800)];
const models = [
  ['UniversalAssembler', 'smart_assembler', 'UniversalIcon', plain, '#6b6b6b', '#c8b850', whole, ['#46a050', '#c8b850', '#151515'], cogs],
  ['AdaptiveAssembler', 'correcting_assembler', 'AdaptiveIcon', () => [whiteCabinet('#7fb2cc')], '#5f8398', '#7fb2cc', half, ['#6f8f9f', '#bfeaf8', '#151515'], chart],
  ['ImprovedAssembler', 'T4_assembler_I', 'ImprovedIcon', slab, '#6a2f6b', '#5f7f8c', half, ['#5f8ea6', '#c4e6ef', '#0a0a0a'], chart],
  ['OverclockedAssembler', 'T4_assembler_II', 'OverclockedIcon', slab, '#6a2f6b', '#5f7f8c', half, ['#5f8ea6', '#c4e6ef', '#0a0a0a'], chart],
];
for (const [look, name, icon, body, c, text, wheel, bulbs, right] of models) {
  const dark = body === slab, area = dark ? [184, 215, 54, 27] : [170, 206, 68, 34], lamps = dark ? bulbs.map((b, i) => box(97 + i * 28, 237, 15, 3, 1, b)) : bulbs.map((b, i) => box(170 + i * 27, 200, 15, 3, 1, b));
  const draw = lit => [body(), drive(c), at(104, 126, wheel(c)), look === 'OverclockedAssembler' ? fast(c) : '', lamps, lit ? screen(...area, text, right) : box(...area, 6, '#141414')];
  add(look, name, draw(false), S, 768);
  add(look, icon, draw(true), S, 256);
  add(look, 'Code', `<g transform="translate(${-area[0]} ${-area[1]})">${screen(...area, text, right)}</g>`, area.slice(2), 256); // the small screen while there is no job
  layout(look, 'screen signal', [layer('picture', V, area, { source: 'Code', when: 'idle problem' }), ...job(V, [area[0] + 3, area[1] + 3, area[2] - 6, area[3] - 6], text)]);
}

// Recipe database: a tape recorder behind blue glass.
const tape = (bright, deep) => { const metal = shade('#0f3a42', deep, 'x2="1" y2="1"'); return box(0, 0, 162, 124, 0, shade('#1a4a54', '#0a2228', 'x2="0" y2="1"'))
  + disc(36, 34, 32, '#0c1a1e', `stroke="${bright}" stroke-width="1.500" stroke-opacity=".7"`) + range(3, i => disc(36, 34, 28 - i * 3.500, 'none', 'stroke="#2b5661" stroke-width=".8"')) + disc(36, 34, 15, '#05090a', `stroke="${bright}" stroke-width="1.600" stroke-opacity=".85"`)
  + disc(124, 34, 33, bright) + disc(124, 34, 33, 'none', 'stroke="#0a3038" stroke-width="1.500"') + disc(124, 34, 17, shade('#14424c', '#2f7783', 'x2="1" y2="1"'), 'stroke="#0d3038" stroke-width="2"') + path('M124 34L132 22L128 36Z', '#5fb6c4')
  + box(70, 0, 17, 66, 1, '#0b1113') + range(11, i => box(72, 2 + i * 5.600, 13, 3, 1, '#4b5a5e') + box(74, 2.600 + i * 5.600, 5, 1, .5, '#a9c4ca')) + path('M75 56L79 59L83 56V60L79 63L75 60Z', '#c8e4ea')
  + path('M4 70H84L112 72L150 86V92H128L108 80H4Z', '#0b2a31', `stroke="${metal}"`) + box(8, 72, 78, 7, 3, '#235f6b') + box(92, 73, 26, 6, 3, '#235f6b') + path('M22 86H122Q132 88 138 100H24Q16 94 22 86Z', '#174853') + box(28, 88, 88, 4, 2, '#2f7f8c') + box(36, 104, 98, 20, 2, '#071417') + range(4, i => path(`M${44 + i * 22} 108h14l4 6h-10z`, '#1b4d58'))
  + path('M134 70H160Q162 70 162 74V110Q160 122 146 116L142 104L150 96L134 82Z', bright, 'opacity=".85"') + path('M140 104Q136 112 146 114Q154 114 152 106', '#0d2b31', `stroke="${bright}" stroke-width="1.500"`) + line('M112 62L150 96', '#cdeef4', 1.200) + '<rect width="162" height="124" fill="none" stroke="#000" stroke-width="3"/>'; };
const reels = (x, y, w, h, ...c) => `<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="0 0 162 124" preserveAspectRatio="none">${tape(...c)}</svg>`;
const north = traced(4, 816, 1.633, [box(24, 838, 339, 337, 24, '#000'), box(35, 848, 318, 316, 16, shade('#7a7a7a', '#909090', 'x2="1" y2="0"')), box(35, 848, 318, 250, 16, shade('#fff', '#f8fafc')), reels(70, 874, 247, 189, '#19bfd4', '#1c7f8d'), box(250, 1115, 91, 45, 10, '#141618'), program(258, 1122, 38, 34, '#7fb2cc', 5), chart(302, 1122, 32, 30, '#7fb2cc')]);
const south = traced(804, 816, 1.633, [box(847, 859, 297, 332, 3, '#000'), box(853, 865, 285, 320, 1, shade('#e9e9e9', '#cfcfcf')), box(853, 1106, 285, 79, 0, shade('#767373', '#5e5c5c')), reels(875, 889, 241, 185, '#19bfd4', '#1c7f8d'), box(1043, 1131, 73, 28, 0, '#d8d8d8', 'stroke="#8f8f8f" stroke-width="1"') + box(1047, 1135, 65, 20, 0, '#4d5255') + range(2, i => box(1051, 1139 + i * 7, 26, 3, 1, '#19c3e0') + box(1080, 1139 + i * 7, 9, 3, 1, '#19c3e0') + box(1092, 1139 + i * 7, 12, 3, 1, '#19c3e0')), ['#2e2e2e', '#2e2e2e', '#19c3e0'].map((c, i) => box(1050 + i * 24, 1169, 13, 3, 1, c))]);
const knob = (x, w, c, sign) => box(x, 1506, w, 32, 0, c, 'stroke="#000" stroke-width="3"') + at(x + w / 2, 1522, sign);
const east = traced(4, 1216, 1.633, [box(46, 1259, 297, 331, 3, '#000'), box(52, 1265, 285, 319, 1, '#bdbdbd'), box(52, 1560, 285, 24, 0, '#6e6e6e'), box(60, 1273, 268, 210, 0, '#dc9a3c', 'stroke="#000" stroke-width="3"'), reels(74, 1287, 240, 183, '#5fbccd', '#2f6b78'), box(73, 1495, 242, 52, 0, '#3a3d3e', 'stroke="#000" stroke-width="3"'),
  knob(84, 28, '#fff', path('M-6 -7L1 -12H4V9H7V13H-7V9H-3V-5L-6 -3Z', '#000')) + knob(133, 45, '#ff8400', path('M-9 -10L9 0L-9 10Z', '#ff1f1f')) + knob(188, 32, '#dcc81e', disc(0, 0, 8, '#e01818')) + knob(231, 32, '#bdbdbd', box(-7, -9, 5, 18, 0, '#111') + box(2, -9, 5, 18, 0, '#111')) + knob(273, 32, '#bdbdbd', box(-8, -7, 3, 14, 0, '#111') + path('M7 -7L-5 0L7 7Z', '#111'))]);
for (const [side, body] of Object.entries({ north, south, east })) add('RecipeDatabase', 'DISK_HARDWARE4_' + side, body, 240, 720);
add('RecipeDatabase', 'DatabaseIcon', north, 240, 240);

// Robotics table. The glass and the arm keep their places, the scanner of the mod runs between them.
const mount = (x, y) => box(x - 31, y - 24, 62, 48, 6, '#4b4652', 'stroke="#111" stroke-width="3"') + disc(x, y, 17, '#8f8f8f', 'stroke="#111" stroke-width="4"');
const steel = '#a9a9a9';
const link = (x, y, turn, length) => at(x, y, box(-10, -10, length, 20, 10, steel, 'stroke="#111" stroke-width="4"') + box(-3, -5, length - 14, 3, 1.500, '#d4d4d4'), turn);
const tools = at(81, 91, at(-11, 0, path('M-4 30V-8Q-13 -15 -5 -27L-3 -17L3 -16L6 -21L5 -28Q15 -18 5 -8V30Q0 36 -4 30Z', '#7d7886', 'stroke="#111" stroke-width="2.500"'), -8) + at(12, 0, box(-3, -32, 6, 36, 2, '#7d7886', 'stroke="#111" stroke-width="2.500"') + box(-5, 2, 10, 30, 4, '#5f5a68', 'stroke="#111" stroke-width="2.500"'), 12));
const deck = [box(32, 32, 384, 118, 5, '#111'), box(38, 38, 372, 106, 2, shade('#6a6a28', '#50501c', 'x2="1" y2="1"')), path('M38 38H110V144H38Z', '#3b3742'), line('M110 38V144M322 38V144', '#2c2c12', 3), tools,
  box(119, 44, 197, 86, 4, '#2f2f2f', 'stroke="#111" stroke-width="4"') + box(124, 49, 187, 76, 2, '#0c1a1d'), box(190, 134, 68, 6, 3, '#2f2f2f'), box(206, 135.500, 36, 3, 1.500, '#7fe06a'),
  mount(362, 92), link(349.68, 39.06, 78.32, 71), disc(360, 89, 11, '#4a4a4a', 'stroke="#111" stroke-width="4"'), link(289, 56, 344.4, 83), disc(349.68, 39.06, 13, '#4a4a4a', 'stroke="#111" stroke-width="4"'), disc(349.68, 39.06, 5, steel), box(279, 50, 20, 30, 4, '#4a4a4a', 'stroke="#111" stroke-width="4"'), box(282, 73, 14, 11, 2, '#7fe06a', 'stroke="#111" stroke-width="2"')].flat(9).join('');
const lip = box(32, 60, 384, 108, 5, '#111') + box(38, 66, 372, 96, 2, '#2f2f12'), short = box(-59, 130, 118, 76, 5, '#111') + box(-53, 136, 106, 64, 2, '#2f2f12');
add('RoboticMachining', 'TableRobotics_north', lip + deck, [448, 192], 448);
add('RoboticMachining', 'TableRobotics_south', lip + `<g transform="rotate(180 224 91)">${deck}</g>`, [448, 192], 448);
add('RoboticMachining', 'TableRobotics_east', at(96, 219, short + `<g transform="rotate(90) translate(-224 -91)">${deck}</g>`), [192, 448], 192);
add('RoboticMachining', 'TableRobotics_west', at(96, 219, short + `<g transform="rotate(-90) translate(-224 -91)">${deck}</g>`), [192, 448], 192);
add('RoboticMachining', 'TableRoboticsIcon', lip + deck, [448, 192], 224);

// Batteries. The cells are empty glass, the charge is a layer that grows.
const lampsOf = (x, y, k, colors) => colors.map((c, i) => box(x, y + i * 7 * k, 44 * k, 4.600 * k, 2, c)).join('');
const crack = (x, y, s) => at(x, y, line('M-60 -72L-68 -34L-52 -12L-70 22L-56 78M2 -72L10 -24L-8 4L8 76M64 -72L54 -42L72 -20', '#1f2426', 3) + '<ellipse cx="50" cy="34" rx="30" ry="40" fill="#141414" opacity=".6"/>', 0, s);
function battery(look, name, [w, h], n, upright, { suffix = '', broken = true, sides: shown, px = w, text = 148, foot = 36 } = {}) {
  const m = 26, win = [m + 4, m, w - 2 * m - 8, h - foot - 2 * m + 4], [x, y, bw, bh] = win, pad = 14;
  const span = (upright ? bw : bh - (upright ? 0 : 10)) - 2 * pad + 8, step = span / n, wide = step * .8;
  const bars = (fill, edge) => range(n, i => upright ? box(x + pad - 4 + i * step + step * .1, y + 20, wide, bh - 26, 6, fill, edge) : box(x + 12, y + 16 + i * step + step * .1, bw - 24, wide, 6, fill, edge));
  const draw = (bar, bulbs, more = '') => [box(1, 1, w - 2, h - 2, 14, '#000'), box(5, 5, w - 10, h - 10, 11, '#868686'), box(5, 5, w - 10, h - foot - 5, 11, '#c2c2c2'), box(x, y, bw, bh, 8, '#858585'), box(x, y + 24, bw, bh - 24, 8, '#a9a9a9'), bars(bar, 'stroke="#5d6b70" stroke-width="3"'), lampsOf(25, h - foot * .75, foot / 36, bulbs), more];
  add(look, name + suffix, draw('#6f7f85', ['#74fa5e', '#fae95c']), [w, h], px);
  if (broken) add(look, name + '_Broken' + suffix, draw('#4b5357', ['#e04a38', '#4a4a4a'], crack(w / 2, y + bh / 2 + 6, Math.min(1.300, bh / 170))), [w, h], px);
  // The charge covers the window, light over each cell.
  add(look, 'Charge' + suffix.replace('_', '').replace(/^./, c => c.toUpperCase()), `<g transform="translate(${-x} ${-y - 14})">${bars('#b4eeff', '') + range(n, i => upright ? box(x + pad - 4 + i * step + step * .1 + wide * .2, y + 26, wide * .16, bh - 38, 2, '#e2faff') : box(x + 18, y + 16 + i * step + step * .1 + wide * .2, bw - 36, wide * .16, 2, '#e2faff'))}</g>`, [bw, bh - 14], Math.round(px * bw / w));
  const v = [w, h], source = 'Charge' + suffix.replace('_', '').replace(/^./, c => c.toUpperCase());
  return [layer('picture', v, [x, y + 14, bw, bh - 14], { source, fit: 'stretch', visible: '0 100-{charge} 100 100', side: shown }), layer('text', v, [w - text - 14, h - foot + 2, text, foot - 8], { text: '{stored}', align: 'right', side: shown })];
}
const parts = 'meter readout glow';
layout('Battery4k', parts, battery('Battery4k', 'Battery4k', [256, 256], 3, true));
layout('Battery16k', parts, [...battery('Battery16k', 'Battery16k', [512, 256], 6, true, { suffix: '_north', sides: 'north south' }), ...battery('Battery16k', 'Battery16k', [256, 512], 6, false, { suffix: '_east', sides: 'east' })]);
layout('Battery64k', parts, battery('Battery64k', 'Battery64k', [512, 512], 6, true));
layout('Battery256k', parts, [...battery('Battery256k', 'Battery256k', [1024, 512], 9, true, { suffix: '_north', broken: false, sides: 'north south', text: 330, foot: 76 }), ...battery('Battery256k', 'Battery256k', [512, 1024], 9, false, { suffix: '_east', broken: false, sides: 'east', text: 330, foot: 76 })]);
