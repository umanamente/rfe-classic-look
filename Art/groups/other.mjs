// The research terminal.
import { add, box, disc, line, path, range, shade, vent, traced, invisible } from '../lib.mjs';
// The old picture without the curves of the mod. In pixels of the original at 256 for 1254 units.
const U = 1254, blue = '#25b0e8', gloss = c => line(c, '#404040', 4);
const device = x => box(x, 1357, 109, 63, 4, '#3c322b', 'stroke="#1f1a17" stroke-width="2"') + box(x + 1, 1358, 107, 16, 3, shade('#4a4039', '#978778'));
const terminal = [box(125, 1178, 258, 258, 15, '#000'), path('M143 1182H365A14 14 0 0 1 379 1196V1432H129V1196A14 14 0 0 1 143 1182Z', shade('#6e6e6e', '#474747')), box(129, 1349, 250, 83, 0, '#707070'), gloss('M146 1184V1324Q146 1333 156 1333H352Q362 1333 362 1324V1184'),
  gloss('M173 1230V1200H190M194 1182V1260M194 1228H219V1254M295 1182V1272M295 1248H325V1310M330 1218V1196H343V1182M343 1196V1210'), box(185, 1192, 137, 32, 4, '#565656'), [190, 272].map(x => vent(x, 1196, 45, 3, '#292929', 8.500, 6)),
  device(137.500), box(142, 1376, 60, 39, 0, '#141210'), [[1378, 3, 15, 22, 6], [1381, 2, 12], [1387, 2, 32], [1394, 2, 18, 24, 6], [1401, 2, 7, 13, 5], [1409, 2, 22, 28, 6, 40, 6, 50, 6]].map(([y, ...d]) => range(d.length / 2, i => box(142 + d[2 * i], y, d[2 * i + 1], 2.200, 1, blue))), line('M182 1388V1396H196M196 1386V1404H188', blue, 2),
  range(5, i => box(208 + i * 7, 1378, 4.500, 8, 0, '#17120f') + range(2, r => disc(210 + i * 7, 1391 + r * 7, 2, i === 3 && r ? blue : '#17120f'))), [214, 224, 235].map((x, i) => disc(x, 1411, 3.500, i < 2 ? blue : '#17120f')),
  device(256.500), range(3, r => box(260, 1377 + r * 15, 102, 11, 0, '#2a201b') + range(10, i => box(262 + i * 9.700, 1378 + r * 15, 4.500, 8, 0, [0, 6, 7, 14, 23, 28].includes(r * 10 + i) ? blue : '#120e0c')))].flat(9).join('');
const standing = traced(125, 1178, 258 / U, terminal);
for (const [side, turn] of [['north', 0], ['east', 90], ['south', 180], ['west', 270]]) add('ResearchTerminal', 'Terminal_' + side, `<g transform="rotate(${turn} 627 627)">${standing}</g>`, U, 512);
add('ResearchTerminal', 'TerminalIcon', standing, U, 256);
invisible('ResearchTerminal', 'RFE_ResearchDisplay', 'layout(location=0) in vec4 vColor;\nlayout(location=1) in vec2 vUv;');
