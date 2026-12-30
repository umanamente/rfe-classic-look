// Cultivators, sprinklers, animal machines, slaughterhouses, fish farms and drone stations.
import { add, at, box, disc, line, path, range, shade, lamp, vent, mini, gear, housing, glow, layout, layer, shader, traced, program, source } from '../lib.mjs';

// Drone cultivators. The lamps on the front belong to the docking animation.
const half = body => [1, -1].map(k => `<g transform="scale(${k} 1)">${body}</g>`).join('');
const drops = [[54, -19], [31, -15], [59, -6], [50, -6], [31, -6], [63, 6], [53, 6], [44, 6], [34, 6], [25, 6], [39, 19], [31, 19], [22, 19]];
const watering = c => path('M-26 -40Q-24 -62 -12 -62H12Q24 -62 26 -40ZM-12 -53H12Q15 -53 15 -50T12 -47H-12Q-15 -47 -15 -50T-12 -53Z', c, 'fill-rule="evenodd"') + box(-66, -43, 132, 10, 3, c)
  + half(box(27, -50, 12, 25, 3, c) + box(60, -44, 11, 20, 3, c) + box(63, -66, 5, 24, 2, c) + box(53, -62, 25, 5, 2.500, c) + drops.map(d => disc(...d, 2.300, c)).join(''))
  + [-46, 0, 46].map(x => at(x, 0, half(path('M0 46C-1 34 -9 28 -22 29C-20 41 -12 47 0 46Z', c)) + box(-2, 42, 4, 16, 1, c) + path('M-15 65Q-10 54 0 54T15 65Z', c))).join('') + box(-67, 63, 134, 5, 1, c);
// A leaf in a gear and a wire with a list.
const leaf = c => { const pen = 4.600, teeth = range(8, i => at(132, 161, path('M-24 -47L-11 -50L-9 -62H9L11 -50L24 -47', 'none', `stroke="${c}" stroke-width="${pen}" stroke-linejoin="round"`), i * 45));
  return teeth + traced(4, 416, 1.307, [line('M240 566C188 562 146 594 147 660C214 664 244 622 240 566ZM126 676L232 575M168 634V598M190 612V584M172 634H208M192 612H226', c, 6), path('M197 573A56 56 0 0 0 128 655M160 681A56 56 0 0 0 228 648', 'none', `stroke="${c}" stroke-width="6" stroke-linecap="round" stroke-dasharray="52 9"`), line('M209 545L225 517H268', c, 6), disc(279, 517, 8.500, 'none', `stroke="${c}" stroke-width="6"`), range(5, i => box(253, 539 + i * 15, 40, 6, 3, c))]); };
const outer = low => `M42 3H78Q86 3 91 9L107 29H193L209 9Q214 3 222 3H258A40 40 0 0 1 297 43V${252 + low}A45 45 0 0 1 252 ${297 + low}H48A45 45 0 0 1 3 ${252 + low}V43A40 40 0 0 1 42 3Z`;
const rimTop = 'M46 13H76L99 39H201L224 13H254A33 33 0 0 1 287 46', rimEnd = 'V46A33 33 0 0 1 46 13Z';
function cultivator({ rim, panel, scoop, front, symbol, tab = true, low = 0, band = '' }) {
  const hood = shade(scoop, scoop, 'x2="1" y2="0"', `<stop offset=".22" stop-color="${rim}"/><stop offset=".78" stop-color="${rim}"/>`);
  return [path(outer(low), '#000'), path(`${rimTop}V${250 + low}A37 37 0 0 1 250 ${287 + low}H50A37 37 0 0 1 13 ${250 + low}${rimEnd}`, front), band,
    path(tab ? `${rimTop}V214A28 28 0 0 1 259 243H231L207 268H93L69 243H41A28 28 0 0 1 13 214${rimEnd}` : `${rimTop}V204A40 40 0 0 1 247 244H53A40 40 0 0 1 13 204${rimEnd}`, rim),
    path('M59 26H92L104 39H196L208 26H241A34 34 0 0 1 275 60V120H25V60A34 34 0 0 1 59 26Z', hood),
    tab ? path('M59 49H241A34 34 0 0 1 275 83V197A34 34 0 0 1 241 231H224L200 256H100L76 231H59A34 34 0 0 1 25 197V83A34 34 0 0 1 59 49Z', panel) : box(25, 49, 250, 181, 36, panel), symbol].join('\n');
}
const pale = { rim: '#d8d8d8', panel: shade('#d2d2d2', '#c2c2c2', 'x2="1" y2="1"'), scoop: '#8f8f8f', front: '#686868', symbol: at(150, 146, watering('#a3a3a3')) };
add('CultivatorI', 'Cultivator', cultivator({ rim: '#8b8b8b', panel: shade('#838383', '#5e5e5e', 'x2=".3" y2="1"'), scoop: '#6a6a6a', front: '#2d2d2d', symbol: at(150, 146, watering('#575757'), 0, .68), tab: false }), 300, 300);
add('CultivatorII', 'CultivatorII', cultivator(pale), 300, 300);
add('CultivatorIII', 'CultivatorIII', cultivator({ rim: '#fff', panel: shade('#fdfdfd', '#e6e6e6', 'x2="1" y2="1"'), scoop: '#a4a4a4', front: '#808080', symbol: leaf('#c3dcff') }) + lamp(52, 262, '#00e6ff', 24, 12), 300, 300);
add('CultivatorIISun', 'CultivatorWithSunLamp', at(25, 0, cultivator({ ...pale, low: 40, band: path('M13 236C18 266 40 277 62 277H238C260 277 282 266 287 236V268C282 290 262 301 240 301H60C38 301 18 290 13 268Z', '#fffb4f') })), 350, 350);
const file = name => source(`Modules/${name}.glsl`);
const change = (text, ...pairs) => pairs.reduce((t, [from, to]) => { if (!t.includes(from)) throw Error('A shader of the mod has changed: ' + from); return t.replace(from, to); }, text);
// The lamps stand on the left, as on the old machines.
shader('DroneStation', 'RFE_Dock', change(file('Drones/Graphics/Shaders/Map/RFE_Dock.frag'), ['lid.x<66. || lid.x>116. || lid.y<109. || lid.y>135.', 'lid.x<-108. || lid.x>-50. || lid.y<98. || lid.y>128.'], ['lid.y>109. && lid.y<135. && lid.x>66. && lid.x<116.', 'lid.y>98. && lid.y<128. && lid.x>-108. && lid.x<-50.'],
  ['u._Panel.w==1. ? 0. : step(90.,lid.x)', 'step(-79.,lid.x)'], ['u._Panel.w==1. ? vec2(90.,126.) : vec2(79.+22.*slot,119.)', 'vec2(-92.+26.*slot,u._Panel.w==1. ? 117. : 111.)'], ['vec2(8.,4.5),4.)', 'vec2(10.,5.5),4.5)'], ['vec3(.19,.95,.21)', 'vec3(.20,.93,.08)']));

const sprout = (x, y, c, k = 1) => at(x, y, box(-2.5, -13, 5, 14, 1, c) + path('M-2.5 0V-14C-4 -24 -13 -28 -25 -27C-24 -16 -16 -9 -2.5 -11ZM2.5 0V-14C4 -24 13 -28 25 -27C24 -16 16 -9 2.5 -11Z', c), 0, k);
// Nano cultivators and the small drone stations: two halves of a white hatch over a grey front.
const seam = (c, w = 4.500) => box(24, 24, 252, 126, 9, 'none', `stroke="${c}" stroke-width="${w}"`) + line('M122 24V72L172 98V150', c, w) + line('M122 71L172 97', c, w + 3);
const chest = (more, c = '#767676', hatch = '#fff') => [box(1, 1, 298, 298, 23, '#000'), box(12, 12, 276, 276, 11, '#979797'), path('M23 12H277A11 11 0 0 1 288 23V153A8 8 0 0 1 280 161H20A8 8 0 0 1 12 153V23A11 11 0 0 1 23 12Z', hatch), c && seam(c), more].join('\n');
const nano = lamp(34, 228, '#9ad2ff', 66, 7) + lamp(247, 211, '#36ff1c', 17, 8) + lamp(247, 227, '#36ff1c', 17, 8);
add('NanoCultivator', 'Cultivator2', chest(nano), 300, 300);
add('NanoCultivatorSun', 'CultivatorB18', chest(box(12, 174, 276, 26, 0, '#ff8cf0') + nano), 300, 300);
const pointer = (x, y, turn) => at(x, y, line('M0 0V-46M-16 -28L0 -46L16 -28', '#e4e4e4', 5), turn);
add('NanoCultivatorXL', 'CultivatorXL', chest(pointer(149, 74, 33) + pointer(137, 92, 213) + mini(35, 172, 60, 36, '', program(39, 177, 30, 22, '#4a86ad', 5) + at(78, 200, sprout(0, 0, '#8fd0ff', .42) + path('M-10 4Q-6 -2 0 -2T10 4Z', '#8fd0ff'))) + lamp(34, 228, '#9ad2ff', 66, 7) + lamp(247, 211, '#36ff1c', 17, 8) + box(247, 227, 17, 8, 3, '#7a35a0'), '#9fd3ff'), 300, 300);
// The readout and its three lines are drawn again by the animation.
const station = (mark, hatch = '') => chest(hatch + seam(hatch ? '#4e4522' : '#868686', 5) + (hatch ? box(24, 24, 252, 126, 9, 'none', 'stroke="#8a8a8a" stroke-width="6"') : '') + box(19, 172, 71, 27, 4, '#d6cfc6') + box(19, 167, 71, 28, 4, '#3a2f26') + program(24, 172, 64, 20, '#ef8a24', 4) + ['#7ed321', '#ef8a24', '#3f3f3f'].map((c, i) => box(94, 168 + i * 11.500, 16, 6, 3, c)).join('') + mark, '');
const atom = c => [30, 90, 150].map(a => `<ellipse rx="9" ry="23" fill="none" stroke="${c}" stroke-width="3" transform="rotate(${a})"/>`).join('') + disc(0, 0, 4, c);
const fish = c => path('M-30 -15L-16 -5C-4 -20 18 -18 32 0C18 18 -4 20 -16 5L-30 15L-25 0Z', c);
add('MiniHelper', 'MiniDroneStation', station(''), 300, 300);
add('MiniHelperAtomic', 'MiniDroneStationAtomic', station(at(256, 256, atom('#4c4c4c')), box(24, 24, 252, 126, 6, '#77692b') + `<svg x="24" y="24" width="252" height="126" viewBox="24 24 252 126">` + range(8, i => path(`M${-90 + i * 52} 150L${36 + i * 52} 24H${62 + i * 52}L${-64 + i * 52} 150Z`, '#cb9d2d')) + '</svg>'), 300, 300);
add('MiniHelperFishing', 'MiniDroneStationFishing', station(at(252, 256, fish('#4c4c4c'), 0, .72)), 300, 300);
// Without the wide lamps and the coloured strip, which the old stations did not have.
shader('MiniHelperParts', 'RFE_MiniDock', change(file('Drones/Graphics/Shaders/Map/RFE_MiniDock.frag'), ['vec2 q=column?(p-vec2(86.,59.))/.395:p;', 'vec2 q=column?(p-vec2(86.,59.))/.395:p+vec2(5.5,11.5);'], ['col=mix(col,slot<parked && power>.5?vec3(.62,1.,.28):vec3(.25,.30,.30),aa(mark,px));', 'if(slot<parked && power>.5)col=mix(col,vec3(.47,.80,.22),aa(mark,px));'],
  ['} else if(kind<=2 && shifted.y>=113.', '} else if(kind==2 && shifted.y>=113.'], ['float strength=power*.93;', 'float strength=0.;d=99.;'], ['float d=box(strip,vec2(29.5,2.8),2.);', 'float d=99.;'], ['vec2 atom=(a-vec2(233.,237.))/1.36;', 'vec2 atom=a-vec2(256.,256.);'], ['aa(dist,px/1.36)', 'aa(dist,px)']));

// Sprinklers.
const pond = path('M59 169H261A7 7 0 0 1 268 176V306A12 12 0 0 1 256 318H64A12 12 0 0 1 52 306V176A7 7 0 0 1 59 169Z', '#000') + box(62, 180, 196, 128, 4, '#8b8b8b') + box(71, 193, 178, 98, 5, shade('#cfe4fb', '#a9cdf4'))
  + [-1, 1].map(s => at(160, 242, line(`M${s * 60} -34Q${s * 74} 0 ${s * 60} 34M${s * 74} -36Q${s * 90} 0 ${s * 74} 36`, '#fff', 5, 'opacity=".75"'))).join('');
const pole = (top, front, more) => box(102, 3, 116, 294, 13, '#000') + box(110, 11, 100, 278, 10, front) + path('M120 11H200A10 10 0 0 1 210 21V97H110V21A10 10 0 0 1 120 11Z', top) + more;
add('SprinklerI', 'CultivatorTools_Sprinkler', pond + pole('#d9d9d9', shade('#6a6a6a', '#8b8b8b'), lamp(118, 82, '#2ee61a', 17, 9) + box(135, 111, 50, 12, 6, '#3b3b3b') + box(135, 161, 50, 12, 6, '#3b3b3b')), 320, 320);
add('SprinklerII', 'CultivatorTools_SprinklerSpacer', pond + pole('#fff', shade('#7a7a7a', '#a5a5a5'), lamp(131, 50, '#2ee61a', 21, 5) + mini(128, 62, 60, 27, '#8fc4ff') + range(6, i => box(119 + i % 3 * 33, 117 + (i / 3 | 0) * 26, 15, 15, 4, '#6b6b6b'))), 320, 320);

// Animal stations, 240 units wide. The hay is drawn into the trough, the hose leaves the machine at the sides.
// Two openings on each side. The middle of the case is hollow, so the arms cannot start there.
const openings = [[16, 120], [16, 165.7], [224, 120], [224, 165.7]].map(([x, y]) => at(x, y, box(-17, -18, 34, 36, 8, '#000') + box(-13, -14, 26, 28, 5, '#a0a0a0') + box(-13, -14, 26, 6, 3, '#cfcfcf') + box(-8, -9.5, 16, 19, 6, '#141414') + box(-8, -9.5, 16, 4, 2, '#3c3c3c'), 0, .84)).join('');
const trough = box(14, 10, 212, 38, 7, '#2b2b2b') + box(17, 14, 206, 32, 5, '#474747');
const cow = c => path('M-13 -8C-22 -14 -26 -10 -27 -4C-22 1 -17 1 -13 -2ZM13 -8C22 -14 26 -10 27 -4C22 1 17 1 13 -2Z', c) + path('M-10 -14C-15 -18 -15 -24 -12 -27C-10 -21 -6 -19 -2 -18H2C6 -19 10 -21 12 -27C15 -24 15 -18 10 -14L13 -4L10 9H-10L-13 -4Z', c)
  + box(-14, 6, 28, 17, 8, c, 'stroke="#8f8f8f" stroke-width="2.5"') + [-6, 6].map(x => disc(x, 14, 2.3, '#8f8f8f') + disc(x, -4, 2.2, '#8f8f8f')).join('');
const sheep = c => [[-14, -12], [-7, -19], [3, -20], [12, -14], [15, -4], [-16, -2]].map(p => disc(...p, 8.5, c)).join('') + path('M-14 -4L-26 0Q-24 8 -13 5ZM14 -4L26 0Q24 8 13 5Z', c) + path('M-11 -10H11L9 14Q6 24 0 24T-9 14Z', c, 'stroke="#8f8f8f" stroke-width="2.5"')
  + [-5, 5].map(x => disc(x, 2, 2.2, '#8f8f8f')).join('') + line('M-3 15L0 18L3 15', '#8f8f8f', 2.2);
function portal(front, top, tool, animal, spark) {
  const frame = 'M20 3H220A17 17 0 0 1 237 20V220A17 17 0 0 1 220 237H20A17 17 0 0 1 3 220V20A17 17 0 0 1 20 3Z', hole = 'M36 76V206L49 219H138L151 206V76Z';
  return [range(2, i => box(20, 105 + i * 31, 140, 9, 0, '#2b2b2b')), `<path fill-rule="evenodd" fill="#000" d="${frame}${hole}"/>`,
    `<path fill-rule="evenodd" fill="${front}" d="M20 10H220A10 10 0 0 1 230 20V220A10 10 0 0 1 220 230H20A10 10 0 0 1 10 220V20A10 10 0 0 1 20 10ZM29 69V209L46 226H141L158 209V69Z"/>`,
    path('M20 10H220A10 10 0 0 1 230 20V62H10V20A10 10 0 0 1 20 10Z', top[1]), path('M20 10H220A10 10 0 0 1 230 20V53H10V20A10 10 0 0 1 20 10Z', top[0]), trough, tool,
    box(166, 103, 27, 38, 4, '#8f8f8f'), at(179.5, 122, animal('#3a3a3a'), 0, .5), lamp(196, 106, spark, 5, 5), lamp(204, 106, spark, 5, 5), lamp(196, 133, '#2ee61a', 5, 5), vent(204, 208, 23, 4, '#0f0f0f', 5, 2.4), openings].join('\n');
}
const milker = line('M88 95C92 72 112 80 118 70M96 95C100 78 128 84 132 70', '#4b7f9c', 4) + line('M108 156C140 150 128 180 124 192Q122 210 134 212', '#8f8790', 11) + line('M108 156C140 150 128 180 124 192Q122 210 134 212', '#bcb4bd', 6)
  + box(79, 92, 32, 104, 4, '#000') + box(81, 94, 28, 70, 3, '#9b939c') + box(81, 164, 28, 30, 3, '#45414a') + box(90, 122, 11, 20, 5, '#dcd8dd') + lamp(89, 97, '#ff7a1a', 12, 6);
const shears = line('M86 95C90 72 116 80 118 70M94 95C98 78 130 84 132 70', '#444', 4) + box(50, 170, 82, 14, 6, '#000') + box(52, 172, 78, 10, 5, '#9a9a9a') + range(9, i => box(56 + i * 8, 179, 3.4, 8, 1, '#c9c9c9')) + box(76, 92, 28, 82, 4, '#000') + box(78, 94, 24, 24, 3, '#b9b9b9') + box(83, 118, 14, 40, 0, '#7f7f7f') + box(87, 118, 4, 40, 0, '#a9a9a9') + box(78, 154, 24, 20, 3, '#9a9a9a') + lamp(80, 97, '#ff2a1a', 6, 6);
for (const [look, art] of [['Milker', portal(shade('#3a333d', '#2b262e'), ['#8d838e', '#6b636d'], milker, cow, '#ff8a2a')], ['Shearer', portal(shade('#3a3a3a', '#2a2a2a'), ['#8c8c8c', '#686868'], shears, sheep, '#ff2a1a')]]) {
  add(look, look, art, 240, 600); add(look, look + 'Icon', art, 240, 256); layout(look, '', [], '95 50 69');
}
function harvester(top, tray, code, extra) {
  const shape = 'M20 3H214A17 17 0 0 1 231 20V130A17 17 0 0 1 238 147V220A17 17 0 0 1 221 237H20A17 17 0 0 1 3 220V20A17 17 0 0 1 20 3Z';
  return [path(shape, '#000'), path('M20 10H214A10 10 0 0 1 224 20V137A10 10 0 0 1 231 147V220A10 10 0 0 1 221 230H20A10 10 0 0 1 10 220V20A10 10 0 0 1 20 10Z', shade('#4f4f4f', '#9b9b9b', 'x2="1" y2="1"')),
    path('M20 10H214A10 10 0 0 1 224 20V50L212 58V84L224 92V96H10V20A10 10 0 0 1 20 10Z', top), path('M224 50L212 58V84L224 92Z', '#8d8d8d'), trough, range(4, i => box(18 + i * 46, 103, 30, 3, 1.5, '#2c2c2c') + box(18 + i * 46, 109, 30, 3, 1.5, '#2c2c2c')),
    mini(16, 138, 52, 32, code), path('M133 192V176A5 5 0 0 1 138 171H198L211 137H231V166H222L210 192Z', tray), extra].join('\n');
}
const pipe = line('M130 145H140Q148 145 148 153V172', '#7d7d7d', 13) + line('M130 145H140Q148 145 148 153V172', '#ababab', 8);
for (const [look, name, art] of [['Harvester', 'Harvester', harvester('#d9d9d9', '#e0e0e0', '#e08a35', pipe + lamp(217, 172, '#ff3020', 11, 4) + lamp(217, 180, '#2ee61a', 11, 4) + vent(212, 215, 15, 3, '#4b4b4b', 5, 2.2))],
  ['HarvesterII', 'HarvesterT3', harvester('#fff', '#fff', '#79bdf5', lamp(142, 202, '#a8d2ff', 17, 4) + lamp(168, 202, '#a8d2ff', 17, 4) + [[3, 88], [221, 88]].map(([x, y]) => box(x, y, 16, 92, 7, '#000') + box(x + 5, y + 5, 6, 82, 3, '#3ccfc4')).join(''))]]) {
  add(look, name, art, 240, 600); add(look, name + 'Icon', art, 240, 256);
}
// Metal in place of the painted wood and leather.
add('HarvesterParts', 'MilkingCup', [box(14, 72, 104, 112, 16, '#000') + path('M116 88H150Q176 84 190 42H214A24 24 0 0 1 238 66V190A24 24 0 0 1 214 214H190Q176 172 150 168H116Z', '#000'), box(24, 82, 84, 92, 9, '#c9c9c9'), box(24, 128, 84, 46, 9, '#9d9d9d'), box(52, 82, 20, 92, 0, '#5b8fb0'), path('M110 98H152Q184 94 198 58V198Q184 162 152 158H110Z', '#b5d6ec'), box(200, 52, 28, 152, 13, '#565656'), box(209, 70, 8, 60, 4, '#8d8d8d')], 256, 256);

// Slaughterhouses, 292 units wide. The doors are the middle of the picture, so that they open where they are painted.
const hen = c => { const pen = `stroke="${c}" stroke-width="6.5" stroke-linejoin="round" stroke-linecap="round"`;
  return path('M-15 -31C-20 -43 -11 -49 -5 -43C-5 -54 7 -54 7 -43C14 -49 21 -40 15 -31', 'none', pen) + path('M0 -34C21 -34 29 -18 29 -2C29 16 34 22 30 38Q26 47 20 40Q12 34 0 34T-20 40Q-26 47 -30 38C-34 22 -29 16 -29 -2C-29 -18 -21 -34 0 -34Z', 'none', pen)
  + [-13, 13].map(x => disc(x, -11, 4.5, c)).join('') + path('M0 -4L11 6L0 17L-11 6Z', 'none', pen) + path('M-6 18Q-9 29 0 30Q9 29 6 18', 'none', pen); };
const plate = (w, h, top, mark) => box(0, 0, w, h, 0, '#5f5f5f') + box(3, 3, w / 2 - 4.5, h - 6, 5, top) + box(w / 2 + 1.5, 3, w / 2 - 4.5, h - 6, 5, top) + mark;
const hatch1 = plate(168, 128, shade('#dedede', '#cccccc', 'x2="1" y2="1"'), at(84, 64, hen('#8d8d8d'), 0, .92) + box(80.500, 0, 7, 128, 0, '#5f5f5f', 'opacity=".5"') + box(83, 0, 2, 128, 0, '#3c3c3c') + [8, 154].map(x => [18, 98].map(y => box(x, y, 6, 14, 2, '#8d8d8d')).join('')).join(''));
const station2 = (hatch, w, h, more, top = '#d6d6d6') => [box(3, 5, 286, 284, 26, '#000'), box(12, 14, 268, 266, 16, shade('#5c5c5c', '#8f8f8f', 'x2="1"')), box(12, 14, 268, 218, 16, shade('#dcdcdc', top, 'x2="1" y2="1"')), box(146 - w / 2 - 4, 146 - h / 2 - 4, w + 8, h + 8, 5, '#3c3c3c'),
  at(146 - w / 2, 146 - h / 2, hatch), vent(32, 252, 40, 2, '#222', 8, 3.5), lamp(204, 246, '#e8321f', 28, 4), lamp(240, 246, '#2ee61a', 28, 4), more].join('\n');
const crop = (x, body) => at(-x, 0, body), open = (w, h) => box(0, 0, w, h, 0, '#101010') + box(0, 0, w, h * .16, 0, '#050505') + range(6, i => box(w * (.1 + i * .14), h * .8, w * .1, 5, 2, '#2e2e2e')) + box(2, 2, w - 4, h - 4, 4, 'none', 'stroke="#3b3b3b" stroke-width="4"');
const clip = (x, w, h, body) => `<svg x="0" y="0" width="${w}" height="${h}" viewBox="${x} 0 ${w} ${h}">${body}</svg>`;
const first = station2(hatch1, 168, 128, '');
add('SlaughterhouseI', 'Slaughter', first, 292, 876); add('SlaughterhouseI', 'SlaughterIcon', first, 292, 256);
add('SlaughterhouseI', 'SlaughterLeft', clip(0, 84, 128, hatch1), [84, 128], 252); add('SlaughterhouseI', 'SlaughterRight', clip(84, 84, 128, hatch1), [84, 128], 252);
add('SlaughterhouseI', 'SlaughterOpen', open(168, 128), [168, 128], 504);
const soot = [[90, 100, 70], [170, 80, 60], [200, 170, 74], [110, 190, 66], [150, 140, 90], [60, 150, 44], [236, 110, 40]].map(([x, y, r]) => disc(x, y, r, glow('#0a0806'))).join('') + line('M92 84L120 120L112 150L146 172L138 206M160 96L188 126L180 158L214 176M120 120L150 112', '#0b0b0b', 3.500);
add('SlaughterhouseI', 'SlaughterScorched', [first, soot], 292, 876);
// The window is painted by the animation while the hatch is locked.
const pane = x => box(x, 43, 57, 75, 9, '#000') + box(x + 3, 46, 51, 69, 7, '#9a9a9a') + box(x + 7, 50, 43, 61, 5, shade('#3a474d', '#1d262a')) + path(`M${x + 14} 111L${x + 31} 50H${x + 40}L${x + 23} 111Z`, '#5d6d74', 'opacity=".55"');
const hatch2 = plate(190, 162, shade('#cfcfcf', '#b4b4b4'), pane(36) + pane(97) + [17, 153].map(x => box(x, 7, 20, 148, 5, '#000') + box(x + 3, 10, 14, 142, 3, '#8a8a8a') + [20, 142].map(y => disc(x + 10, y, 3.500, '#d5d5d5')).join('')).join('') + at(95, 24, hen('#6c6c6c'), 0, .3)
  + box(62, 131, 66, 13, 3, '#1b1b1b') + range(5, i => path(`M${66 + i * 13} 142L${72 + i * 13} 133H${79 + i * 13}L${73 + i * 13} 142Z`, '#e8c22e')) + box(93.500, 0, 3, 162, 0, '#2c2c2c'));
const second = station2(hatch2, 190, 162, [[24, 26], [268, 26], [24, 222], [268, 222]].map(p => disc(...p, 6, '#7a7a7a') + disc(...p, 3, '#b9b9b9')).join(''), '#bdbdbd');
add('SlaughterhouseII', 'Bolt', second, 292, 876); add('SlaughterhouseII', 'BoltIcon', second, 292, 256);
add('SlaughterhouseII', 'BoltLeft', clip(0, 95, 162, hatch2), [95, 162], 285); add('SlaughterhouseII', 'BoltRight', clip(95, 95, 162, hatch2), [95, 162], 285);
add('SlaughterhouseII', 'BoltOpen', open(190, 162), [190, 162], 570);
add('SlaughterhouseII', 'BoltBar', [box(2, 2, 98, 56, 13, '#000'), box(9, 9, 84, 42, 7, '#d8a946'), box(9, 30, 84, 21, 7, '#b98a30'), box(20, 20, 62, 8, 4, '#f0cf83')], [102, 60], 102);
const steel = ['#6e6e6e', '#bdbdbd'], pin = (x, y, r) => disc(x, y, r, '#000') + disc(x, y, r - 8, steel[1]) + disc(x, y, r * .35, '#4a4a4a');
add('SlaughterhouseParts', 'SlaughterGrip', [line('M44 48C170 44 232 120 232 222', '#000', 50) + line('M44 48C170 44 232 120 232 222', steel[0], 32) + line('M50 40C168 38 224 112 226 214', steel[1], 9), at(214, 276, box(-42, -72, 84, 144, 22, '#000') + box(-32, -62, 64, 124, 14, '#8d8d8d') + box(-32, -62, 26, 124, 12, '#3a3a3a') + range(5, i => box(-30, -46 + i * 22, 18, 7, 3, '#6b6b6b')), 14), pin(48, 48, 42)], 384, 384);
add('SlaughterhouseI', 'SlaughterFinger', [box(166, 60, 52, 210, 12, '#000') + box(176, 60, 32, 210, 6, steel[0]) + box(180, 60, 9, 210, 4, steel[1]), box(158, 122, 68, 34, 10, '#000') + box(167, 131, 50, 16, 5, '#8d8d8d'), box(142, 208, 100, 142, 30, '#000') + box(152, 218, 80, 122, 22, '#8d8d8d') + box(166, 236, 52, 86, 12, '#3a3a3a') + range(4, i => box(174, 248 + i * 18, 36, 6, 3, '#6b6b6b')), pin(192, 50, 40)], 384, 384);

// Fish farms, 887 units wide. Dark shapes of fish swim in the water, without waves and feeding.
const cold = (x, y, c, k = 1) => at(x, y, range(6, i => at(0, 0, line('M0 0V-13M-4 -10L0 -6L4 -10', c, 2.500), i * 60)) + at(19, 0, line('M0 -12V8', c, 7) + disc(0, 11, 6, c) + line('M0 -10V8', '#0a0a0a', 2.500)), 0, k);
const farm = ({ rim, front, to, water, text, lamps }) => [box(20, 14, 847, 859, 88, '#000'), box(27, 21, 833, 845, 81, shade(front, to, 'x2="1" y2="0"')), path('M108 21H779A81 81 0 0 1 860 102V663A81 81 0 0 1 779 744H108A81 81 0 0 1 27 663V102A81 81 0 0 1 108 21Z', rim), box(70, 59, 747, 330, 72, shade('#323030', '#2a2828', 'x2="1" y2="0"')),
  box(70, 142, 747, 560, 58, water), `<clipPath id="wt"><rect x="70" y="142" width="747" height="560" rx="58"/></clipPath><g clip-path="url(#wt)">` + [[180, 610, 150, .16], [690, 250, 170, .10], [430, 420, 220, .07], [780, 560, 130, .12], [260, 230, 140, .06], [560, 650, 150, .08]].map(([x, y, r, o]) => disc(x, y, r, glow('#a8d4e0'), `opacity="${o * 2}"`)).join('') + '</g>',
  box(100, 822, 255, 22, 5, '#777') + box(100, 772, 255, 62, 5, '#060606') + program(132, 784, 84, 42, text, 4) + [34, 30, 20, 38, 10, 26].map((h, i) => box(240 + i * 11, 822 - h, 5, h, 0, text)).join('') + line('M234 784V824H300', text, 2.500) + cold(318, 803, '#6fa9c4', .85) + path('M113 778L108 786H112L109 793L117 784H113L116 778Z', '#8fc46a') + path('M108 815A6 6 0 1 0 116 815M112 811V818', 'none', 'stroke="#8fc46a" stroke-width="2.500"'), lamps].join('\n');
const lake = farm({ rim: shade('#575757', '#696969', 'x2="1" y2="0"'), front: '#2f2d2e', to: '#262425', water: shade('#33647f', '#2c5b7a', 'x2=".3" y2="1"'), text: '#2c22c8', lamps: box(655, 773, 84, 8, 3, '#19f03c') + box(655, 789, 84, 8, 3, '#f01010') });
const ocean = farm({ rim: '#d7d7d7', front: '#666867', to: '#525252', water: shade('#1c4a68', '#154160', 'x2=".3" y2="1"'), text: '#f08a24', lamps: disc(617, 790, 16, '#4f7a55') + disc(617, 790, 11, '#19f03c') + disc(680, 790, 16, '#7a4f4f') + disc(680, 790, 11, '#f01010') });
const shoal = c => path('M456 0C420 -46 340 -66 262 -50C200 -38 160 -16 132 -8L62 -62C76 -26 76 26 62 62L132 8C160 16 200 38 262 50C340 66 420 46 456 0Z', c) + path('M330 -52Q292 -96 250 -88Q264 -66 262 -48ZM320 54Q290 92 256 84Q266 66 264 48Z', c);
const slim = c => path('M456 0C410 -32 330 -44 250 -34C190 -26 160 -10 136 -7L58 -58C84 -20 84 20 58 58L136 7C160 10 190 26 250 34C330 44 410 32 456 0Z', c) + path('M300 -40Q262 -86 214 -78Q240 -56 238 -34ZM310 42Q284 78 246 74Q262 54 262 36Z', c);
for (const [look, a, b, art, swimmer] of [['AquacultureI', 'aquaT1', 'AquaIcon1', lake, shoal], ['AquacultureII', 'aquaT2', 'AquaIcon2', ocean, slim]]) {
  add(look, a, art, 887, 887);
  add(look, b, [art, [[380, 300, -12, .62], [560, 520, 170, .55], [250, 560, 30, .42]].map(([x, y, turn, k]) => at(x, y, at(-256, 0, swimmer('#0d2c40')), turn, k))], 887, 256);
}
// Blurred shapes under the water. FISH chooses a variant: the blur, how dark the shapes are, and how much the lower fish fade.
const [blur, dark, depth] = { A: [6, .8, 0], B: [13, .75, 0], C: [7, .8, .62] }[process.env.FISH ?? 'C'];
add('AquacultureParts', 'AquaFish', `<filter id="wb" x="-20%" y="-40%" width="140%" height="180%"><feGaussianBlur stdDeviation="${blur}"/></filter>` + [[128, shoal('#0f3044')], [384, slim('#0a2436')]].map(([y, s]) => `<g filter="url(#wb)">${at(0, y, s)}</g>`).join(''), 512, 512);
const sea = file('Agriculture/Aquaculture/Graphics/Shaders/Map/RFE_Aquaculture.frag'), upTo = sea.indexOf('float hash(vec2 p)'), swim = sea.slice(sea.indexOf('float box('), sea.indexOf('vec3 caustics')), body = sea.slice(sea.indexOf('// Material coordinates'), sea.indexOf('vec3 swimmers')).replace(/float swing=motion\.w\*/, 'float swing=.3*motion.w*').replace('textureLod(_Fish,uv,', 'textureLod(_Fish,uv,deep+').replace('float pixel) {', 'float pixel,float deep) {'), main = sea.indexOf('void main()');
if (upTo < 0 || !body.includes('.3*motion') || !body.includes('deep+') || !body.includes('float deep') || !swim || main < 0) throw Error('The shader of the fish farms has changed');
shader('AquacultureParts', 'RFE_Aquaculture', sea.slice(0, upTo) + swim + body + `void main() {
    bool sea=u._TankRow.y>.5;
    vec2 uv=vec2(vUv.x,1.-vUv.y);
    vec2 p=uv*887.;
    float pixel=max(.01,length(dFdx(p)));
    float edge=box(p-vec2(443.5,422.),vec2(373.5,280.),58.);
    if(edge>0.)discard;
    vec4 base=textureLod(_MainTex,uv,max(0.,log2(pixel)));
    vec3 c=base.rgb;
    // Only the shapes of the fish.
    for(int i=0;i<fishCount(sea);i++) {
        vec4 f=state(1+i);
        float len=bodyLength(i,sea);
        vec2 q=p-f.xy;
        if(dot(q,q)>1.18*len*len)continue;
        float deep=${depth.toFixed(2)}*fract(.618*float(i)+.3);
        vec4 fish=body(q,axis(f.z),len,state(7+i),sea,pixel,3.5*deep);
        c=mix(c,vec3(.047,.16,.23),${dark.toFixed(2)}*(1.-deep)*fish.a);
    }
    outColor=vec4(c,base.a);
}
`);
// The drone column, in pixels of the original at 392 for 256.
const post = 'M129 1231H258V1333H249V1418H258V1516H129V1418H139V1333H129Z';
const small = (x, c) => at(x, 1376.500, [-1, 1].map(i => [-1, 1].map(j => disc(i * 8.400, j * 8.400, 7, 'none', `stroke="${c}" stroke-width="2.800"`)).join('')).join('') + path('M0 -15Q6 -8 6 0T0 15Q-6 8 -6 0T0 -15Z', c));
const column = traced(4, 1216, 1.531, [path(post, '#000', 'stroke="#000" stroke-width="19" stroke-linejoin="round"'), box(129, 1231, 129, 102, 0, shade('#f4f4f4', '#fff')), box(129, 1231, 129, 50, 0, '#c3c3c3'), box(129, 1288, 129, 8, 0, '#bfbfbf'), box(129, 1318, 129, 8, 0, '#bfbfbf'), box(129, 1418, 129, 98, 0, '#fff'), box(129, 1418, 129, 52, 0, '#cacaca'), box(129, 1474, 129, 9, 0, '#bfbfbf'), box(129, 1503, 129, 8, 0, '#bfbfbf'), box(139, 1333, 110, 129, 0, '#fff'),
  box(145, 1351, 99, 48, 4, '#fff', 'stroke="#8c8c8c" stroke-width="2.600"'), small(166, '#c4c4c4') + small(226.500, '#c4c4c4'), line('M184 1351V1371L204 1380V1399', '#8c8c8c', 2.600), box(147, 1411, 42, 15, 2, '#3a2f26') + program(150, 1413, 38, 12, '#ef8a24', 3), ['#7ed321', '#ef8a24', '#3f3f3f'].map((c, i) => box(193, 1410 + i * 6.600, 9, 3.600, 1.500, c))]);
add('DroneStation', 'DroneColumn', column, 256, 256);
add('DroneStation', 'DroneColumn_m', [box(0, 0, 256, 256, 0, '#000'), traced(4, 1216, 1.531, [path(post, '#f00'), box(147, 1409, 56, 19, 1, '#300')])], 256, 256);
add('DroneStation', 'DroneColumnIcon', at(-20, 0, at(0, 14, column), 0, 1.155), 256, 256);
