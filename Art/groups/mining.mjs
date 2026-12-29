// Drills and the mine shaft. Pits, tools and lamps stand where the drill animation draws them. 500 units.
import { add, box, disc, grey, layout, line, path, range, shade, vent, traced } from '../lib.mjs';
// The drills are the pictures of the old mod without any motion. Every tier has a faint shade of its own.
// Coordinates are pixels of the originals. The box of the mod is slightly larger than theirs, hence the offsets.
const tint = (...rgb) => v => grey(v, rgb), st = (w = 5, c = '#000') => `stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const drill = (look, name, body, x, y, k, ky = k, px = 1024) => {
  const art = traced(x, y, k, body, ky);
  for (const [n, size] of [[name, px], [look + 'Preview', 192], [look + 'Icon', 192]]) add(look, n, art, 500, size);
  layout(look, 'animation');
};
const pill = (x, y, w, h, c) => box(x, y, w, h, h / 2, c);

// The auger: four feet around a dark block that stands in the dirt.
const m1 = tint(255, 247, 228);
const dirt = 'M52 66L62 70 78 76 92 74 100 80 190 80 198 74 208 70 212 73 204 84 198 100 190 108 192 146 198 150 200 172 212 184 206 194 210 199 198 196 190 203 178 199 124 201 118 206 112 200 70 201 58 197 48 205 58 186 54 182 64 176 66 150 64 140 70 106 60 84 54 76Z';
const foot = (x, y, w, h, body) => box(x, y, w, h, 7, '#000') + box(x + 2.500, y + 2.500, w - 5, h - 5, 6, m1(112)) + body;
const plate = (y, h) => [6, 156].map(x => foot(x, y, 102, 45, box(x + 2.500, y + 2.500, 97, h, 5, m1(178)))).join('');
const auger = [path('M106 42L112 33 116 38 128 38 138 30 144 24 140 34 156 38 156 216 150 238 146 246 142 238 128 246 122 238 112 244 106 236Z', '#1c1c1c'),
  [[8, 5], [202, 5]].map(([x]) => box(x - 2, 6, 58, 252, 7, '#000') + box(x + .5, 8, 53, 248, 6, m1(178))).join(''),
  plate(6, 27), plate(214, 26), box(30, 33, 78, 15, 0, m1(112)), box(156, 33, 78, 15, 0, m1(112)), box(31, 48, 202, 168, 6, '#0b0b0b'), path(dirt, '#2b2019'),
  // The guards at the sides.
  [1, -1].map(k => `<g transform="translate(${k > 0 ? 0 : 264} 0) scale(${k} 1)">${path('M19 73H46L66 99H70V160L46 186H19Z', '#1d1d1d', st(2.500)) + box(19, 73, 28, 112, 2, '#2b2b2b') + box(47, 84, 7, 92, 0, '#242424')}</g>`).join(''),
  path('M76 94H82L88 88H106L116 72H148L158 88H178L182 94H188V184H76Z', m1(74), st(3)), path('M83 96H181V156H83Z', m1(82)), box(83, 154, 98, 18, 3, '#2a2a2a'), pill(117, 78, 30, 5, '#262626'),
  [[90, '#7c1c18'], [106.500, '#7c1c18'], [123, '#7c1c18'], [139, '#2f8a26']].map(([x, c]) => box(x, 96, 10.500, 10, 3, c)).join(''), box(156, 96, 19, 10, 4, '#2c2c2c'),
  box(131, 113, 44, 35, 3, '#2c2c2c'), [[137, 119], [169, 119], [137, 143], [169, 143]].map(p => disc(...p, 1.200, '#0e0e0e')).join(''), box(89, 138, 28, 10, 4, '#0f0f0f'), box(109, 128, 7, 20, 2, '#2e2e2e'), box(108, 126, 9, 9, 3, '#5f5f5f'),
  [86, 158].map(x => vent(x, 159, 19, 5, '#151515', 2.500, 1.400)).join(''), path('M80 176L96 180 122 181 126 175 118 174 132 166 146 168 154 176 152 180 176 178 190 182 190 190H76Z', '#2b2019')].join('');
drill('AugerMkI', 'Drill', auger, 0, 0, .528, .528, 768);

// The quarry: two thick pipes and a bundle of hoses go into one round shaft.
const m2 = tint(255, 242, 233);
const quarry = [box(33.500, 34, 294, 294, 20, '#000'), path('M226 34L268 6Q296 -8 308 22L310 40V60H226Z', '#000'),
  box(42, 42, 278, 277, 14, shade(m2(104), m2(78), 'x2="1" y2="0"')), path('M56 42H306A14 14 0 0 1 320 56V270A12 12 0 0 1 308 282H54A12 12 0 0 1 42 270V56A14 14 0 0 1 56 42Z', shade(m2(224), m2(208), 'x2="1" y2="1"')),
  disc(181, 156, 74, m2(244)), disc(181, 162, 69, shade('#a2a2a2', '#000', 'x2="0" y2="1"', '<stop offset=".8" stop-color="#050505"/>')),
  disc(72, 147, 21.500, '#000'), disc(281, 81, 25.500, '#000'),
  box(56, 110, 33, 59, 16, m2(122)), path('M66 112L89 124V146Q74 134 66 112Z', '#00000066'), path('M56 98A17 17 0 0 1 82 83L136 113Q147 119 147 132V222A69 69 0 0 1 114 178V141L72 118Z', m2(131)), path('M114 150H147V222A69 69 0 0 1 114 178Z', shade('#00000000', '#000000d8')),
  path('M202 76Q202 62 212 55L268 15Q302 0 302 34V88A21 21 0 0 1 256 81L243 90V192A69 69 0 0 1 202 228Z', m2(131)), path('M258 80L296 48Q290 74 262 94Z', '#00000055'), path('M202 140H243V192A69 69 0 0 1 202 228Z', shade('#00000000', '#000')),
  disc(290, 198, 13, '#000'), disc(289, 230, 13.500, '#000'), disc(272.500, 264, 13.500, '#000'),
  [['M240 164L290 180V198', 18], ['M232 180L289 213V230', 18], ['M214 197L272 246V264', 18]].map(([d, w]) => line(d, '#1f1f1f', w + 3) + line(d, '#3a3a3a', w - 2)).join(''),
  box(48, 230, 83, 43, 10, m2(84)), box(48, 235, 83, 38, 9, '#161616'), range(4, i => disc(56, 243 + i * 8.300, 1.300, '#c9a35c') + pill(60, 242 + i * 8.300, 26, 2, '#c9a35c')), line('M98 256L106 247H114', '#c9a35c', 2), disc(95.500, 262, 2.400, '#e0bb78'), range(6, i => pill(118 + i % 2 * 4, 242 + i * 4.700, i % 2 ? 6 : 9, 1.700, '#c9a35c')),
  pill(50, 286, 22, 3.500, '#3ddf26'), pill(79, 286, 22, 3.500, '#3ddf26'), pill(108, 286, 22, 3.500, '#262626'), vent(217, 285, 40, 5, '#1e1e1e', 6.300, 4), vent(267, 285, 40, 5, '#1e1e1e', 6.300, 4)].join('');
drill('PulseMkI', 'DeepQuarry', quarry, 15.500, 1, .658, .658);

// The two large drills differ in the color of the beam and of the tracks.
const large = (m, c, beam, ok) => {
  const soft = (d, w = 18) => line(d, c + '30', w) + line(d, c + '30', w * .55), wire = d => soft(d) + line(d, c, 2);
  return [box(1, 1, 291, 290, 18, '#000'), box(9, 8, 275, 275, 10, shade(m(104), m(136), 'x2="1" y2="0"')), path('M19 8H274A10 10 0 0 1 284 18V84H222L186 160 172 190V200L159 246H19A10 10 0 0 1 9 236V18A10 10 0 0 1 19 8Z', m(218)), path('M200 128L159 208V246L188 214V160Z', m(150)), path('M172 186L222 84H276A8 8 0 0 1 284 92V218A9 9 0 0 1 275 227H182A10 10 0 0 1 172 217Z', m(220)),
    path('M160 208L198 136 178 104 150 170Z', shade(m(196), m(150), 'x2="1" y2="1"')), disc(109, 108, 74, m(180)),
    `<svg x="9" y="8" width="275" height="275" viewBox="9 8 275 275">` + ['M9 21H34L66 46V80', 'M9 33.500H28L60 53V84', 'M9 115H34L48 128', 'M153 8V21L134 40V60', 'M284 33.500H197L160 53V72', 'M97 180V215H76'].map(wire).join('') + '</svg>',
    disc(109, 122, 62, '#0b0b0b'), ['M60 92L82 84 90 72', 'M56 132L78 140 84 162', 'M148 150L166 142', 'M136 172L128 154'].map(d => line(d, '#1c1c1c', 2.500)).join(''),
    box(88, 84, 42, 94, 8, c + '38'), box(95, 84, 29, 90, 2, beam), [[97, 100, 5], [97, 122, 12], [97, 150, 12], [105.500, 102, 14], [105.500, 128, 14], [105.500, 153, 12], [117.500, 120, 13], [117.500, 149, 13]].map(([x, y, h]) => box(x - 1.300, y, 2.600, h, 1.300, c)).join(''),
    // The arm lies over the shaft. Its lower edge is in the shade.
    disc(247, 136, 30, m(146)), line('M110 82L242 137', m(112), 58), line('M112 75L244 130', m(174), 54), line('M121 60L133 66', m(110), 9), line('M197 97L242 117', m(104), 9),
    box(17, 203, 60, 30, 7, m(142)), box(17, 207, 60, 29, 7, '#141414'), [212, 216, 225, 229].map((y, i) => pill(21, y, 6, 1.400, c) + pill(34, y, [30, 13, 17, 6][i], 1.400, c) + (i > 1 ? pill(i === 2 ? 55 : 42, y, i === 2 ? 5 : 14, 1.400, c) : '') + disc(72, y + .7, 1, c)).join(''),
    line('M22 196H40', ok + '33', 14), pill(20.500, 194.500, 21, 3, ok), soft('M186 215H232', 20), pill(183, 213.500, 21, 3, c), pill(214.500, 213.500, 21, 3, c), [191, 241].map(x => vent(x, 257, 32, 3, m(72), 8.300, 2.800)).join('')].join('');
};
drill('PulseMkII', 'DrillT32', large(tint(246, 244, 255), '#7773dc', '#8f93c4', '#0fd46c'), 0, -13.700, .588, .6116);
drill('Plasma', 'DrillT3', large(tint(239, 250, 255), '#74a9cf', '#8fb4c0', '#22dd1c'), 0, -13.700, .588, .6116);

// Mine shaft. The rocks take the color of the stone through the mask. In pixels of the original at 512 for 448.
const facets = [
  ['47 45 70 40 100 44 113 55 116 78 100 102 82 116 50 110 39 96 43 60', '#9a9a9a', ['47 45 70 40 100 44 113 55 86 70 45 66', '#6c6c6c'], ['113 55 116 78 100 102 82 116 86 70', '#e6e6e6']],
  ['38 112 50 108 92 112 90 140 88 166 40 180 22 150', '#6e6e6e', ['38 112 50 108 92 112 90 138 66 140', '#cfcfcf'], ['66 140 90 138 88 164 64 165', '#fff']],
  ['36 180 64 166 90 158 93 182 99 208 82 226 32 226 24 194', '#9c9c9c', ['64 166 90 158 93 184', '#cacaca']],
  ['420 55 440 52 488 54 495 66 488 102 470 120 434 130 418 98', '#cfcfcf', ['420 55 440 52 488 54 495 66 452 80 419 80', '#f6f6f6'], ['419 80 446 80 452 98 434 130 418 98', '#868686']],
  ['422 128 470 118 496 116 508 170 474 172 422 160', '#cdcdcd', ['422 128 470 118 496 116 470 146 424 140', '#6c6c6c'], ['420 138 470 146 474 168 422 160', '#fff']],
  ['424 164 500 174 505 200 480 222 432 222 424 200', '#9c9c9c', ['424 164 500 174 466 182', '#dedede'], ['424 164 466 182 455 212 432 222 424 200', '#bababa']],
];
const poly = (p, c, more) => path(`M${p}Z`, c, more), ground = 'stroke="#000" stroke-width="10" stroke-linejoin="round"';
const wood = '#a45a28', frame = ['84 42 113 42 113 58 405 58 405 41 438 41 438 224 400 224 400 214 119 214 119 224 84 224'];
const dig = [poly(frame[0], '#000', ground), facets.map(([o]) => poly(o, '#000', ground)), poly(frame[0], wood), box(113, 88, 294, 128, 0, '#6f3c1a'), box(119, 88, 281, 128, 0, shade('#303030', '#121212')), poly('152 116 367 116 399 215 120 215', shade('#232323', '#0c0c0c')), poly('206 179 302 179 334 194 180 194', '#2c1b0c'), poly('158 194 358 194 400 216 120 216', '#54301a'),
  facets.map(([o, c, ...more]) => poly(o, c) + more.map(m => poly(...m)).join(''))].flat(9).join('');
const dust = box(0, 0, 520, 260, 0, '#000') + facets.map(([o]) => poly(o, '#f00')).join('');
const view = body => traced(4, 16, 1.143, body), turnedShaft = (deg, body) => deg === 90 ? `<g transform="translate(192 0) rotate(90)">${body}</g>` : `<g transform="translate(0 448) rotate(-90)">${body}</g>`;
for (const [n, turn] of [['north', 0], ['south', 0], ['east', 90], ['west', -90]]) for (const [m, body] of [['', dig], ['m', dust]])
  add('MineShaft', `MiningShaft_${n}${m}`, turn ? turnedShaft(turn, view(body)) : view(body), turn ? [192, 448] : [448, 192], turn ? 192 : 448);
