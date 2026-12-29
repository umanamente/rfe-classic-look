// Cookers, preparation and the fermenter. Pack layers show the work in place of the painted ovens of the mod.
import { add, at, box, disc, line, path, range, shade, lamp, vent, mini, housing, layout, layer, job, lamps, glow, traced } from '../lib.mjs';
const W = [240, 240];
const pen = c => `fill="none" stroke="${c}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;
const pot = c => `<path ${pen(c)} d="M-30 -6H30V24A10 10 0 0 1 20 34H-20A10 10 0 0 1 -30 24ZM-36 -6H36M-30 6H-40M30 6H40M-26 -14H26M-6 -14V-20H6V-14M-38 44H38${range(3, i => `M${i * 16 - 16} -28C${i * 16 - 22} -34 ${i * 16 - 10} -38 ${i * 16 - 16} -44`)}"/>`;
const chef = c => `<path ${pen(c)} d="M-22 42V14C-40 10 -42 -16 -22 -18C-18 -38 18 -38 22 -18C42 -16 40 10 22 14V42ZM-22 30H22M-9 14V4M9 14V4"/>`;
const sack = c => { const s = `fill="none" stroke="${c}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;
  return `<path ${s} d="M-31 -16H15M-31 -16C-28 -27 -20 -35 -8 -37C4 -35 12 -27 15 -16M-31 -8H15M-27 -8C-40 8 -40 34 -34 40H8M11 -8C14 -4 16 0 17 4"/>` + [[-14, -27], [-4, -29], [2, -23], [-9, -22]].map(p => disc(...p, 1.8, c)).join('')
    + at(24, 16, line('M0 30V-22', c, 4) + range(4, i => [-1, 1].map(k => path(`M0 ${8 - i * 11}C${k * 3} ${-2 - i * 11} ${k * 13} ${-4 - i * 11} ${k * 15} ${-12 - i * 11}C${k * 5} ${-12 - i * 11} 0 ${-6 - i * 11} 0 ${8 - i * 11}Z`, 'none', `stroke="${c}" stroke-width="3" stroke-linejoin="round"`)).join('')), 18); };
const steps = (area, color) => layer('picture', W, area, { color, visible: '0 0 {progress} 100', when: 'working' });

const cooker1 = [housing(240, 240, { top: '#6d6d6d', to: '#838383', front: '#2b2b2b', r: 25 }), at(120, 100, pot('#474747')), vent(25, 206, 34, 4, '#0e0e0e', 5.500, 3), lamp(158, 203, '#1f1f1f', 11, 5), box(158, 212, 11, 5, 2, '#4a1719'), box(158, 220, 11, 5, 2, '#1b4a22'), box(176, 201, 46, 27, 4, '#141414', 'stroke="#3a3a3a" stroke-width="1.500"')];
add('CookerI', 'cooker1', cooker1, 240, 512);
layout('CookerI', 'animation', [...lamps(W, [158, 220, 11, 5], [158, 212, 11, 5]), ...job(W, [178, 202, 43, 25], '#d8b43c')]);
const cooker2 = [housing(216, 216, { x: 12, y: 12, r: 21 }), at(120, 98, chef('#3f3f3f')), lamp(24, 194, '#cfeec0', 5, 4), lamp(33, 194, '#cfeec0', 5, 4), box(46, 191, 44, 22, 3, '#161616', 'stroke="#333" stroke-width="1.500"'), box(164, 198, 22, 3, 1.500, '#5a1f1a'), box(192, 198, 22, 3, 1.500, '#1f5a1a')];
add('CookerII', 'cooker2', cooker2, 240, 768);
layout('CookerII', 'animation', [...lamps(W, [192, 198, 22, 3], [164, 198, 22, 3]), ...job(W, [48, 192, 40, 20], '#8fd0ff')]);
const outside = '#000';
const cooker3 = [path('M22 4H126A13 13 0 0 1 139 17V125H147V108H140V17A13 13 0 0 1 153 6H223A14 14 0 0 1 237 20V107A15 15 0 0 1 222 122H198V139C212 148 220 162 220 178V222A14 14 0 0 1 206 236H18A14 14 0 0 1 4 222V22A18 18 0 0 1 22 4Z', outside),
  path('M22 9H124A9 9 0 0 1 133 18V125H9V22A13 13 0 0 1 22 9Z', shade('#e9e9e9', '#b9b9b9', 'x2="1" y2="1"')), line('M12 86H48L98 34H132', '#4a4a4a', 1.600), path('M100 124L132 92V124Z', '#8f8f8f'), line('M116 118L128 106M122 121L130 113', '#5c5c5c', 1.500), lamp(116, 14, '#a8d8ff', 12, 4),
  box(145, 11, 87, 106, 9, '#a9a9a9') + box(145, 11, 87, 30, 9, '#cfcfcf') + box(158, 22, 60, 52, 5, '#5a5a5a') + vent(163, 27, 50, 6, '#d6d6d6', 8, 3) + box(208, 84, 22, 24, 2, '#6a6a6a') + vent(210, 86, 18, 4, '#1f1f1f', 5.500, 3),
  [156, 178].map(x => box(x, 94, 14, 50, 7, '#8b8b8b') + box(x + 2, 94, 10, 34, 5, shade('#f0c4a8', '#c9c9c9'))).join(''),
  path('M9 126H150C190 128 214 150 214 180V222A8 8 0 0 1 206 230H18A9 9 0 0 1 9 221Z', shade('#cdcdcd', '#9c9c9c', 'x2="1" y2="1"')), path('M9 188H120C160 188 190 200 212 222Q210 230 206 230H18A9 9 0 0 1 9 221Z', '#6a6a6a'), box(14, 221, 24, 6, 3, '#2a2a2a'), lamp(16, 139, '#d5ffc0', 5, 4), lamp(26, 139, '#d5ffc0', 5, 4), box(14, 148, 66, 31, 4, '#161616', 'stroke="#333" stroke-width="1.500"')];
add('CookerIII', 'SpacerCooker', cooker3, 240, 768);
layout('CookerIII', 'animation', [...job(W, [16, 150, 62, 27], '#a8dcff'), layer('picture', W, [156, 96, 14, 44], { source: 'Heat', fit: 'stretch', when: 'working' }), layer('picture', W, [178, 96, 14, 44], { source: 'Heat', fit: 'stretch', when: 'working' })]);
add('CookerIII', 'Heat', box(2, 2, 24, 84, 12, shade('#ff7a2a', '#ffb070', 'x2="0" y2="1"'), 'opacity=".85"'), [28, 88], 28);

const prepper = [housing(240, 240, { top: '#5c5c5c', to: '#7a7a7a', front: '#2b2b2b', r: 25 }), at(120, 100, sack('#3f3f3f')), vent(25, 208, 34, 4, '#0e0e0e', 5.500, 3), box(197, 206, 9, 6, 3, '#4a1719'), box(210, 206, 9, 6, 3, '#1b4a22'), box(128, 202, 58, 26, 4, '#141414', 'stroke="#3a3a3a" stroke-width="1.500"')];
add('Prepper', 'smart_prepper', prepper, 240, 512);
layout('Prepper', 'animation', [...lamps(W, [210, 206, 9, 6], [197, 206, 9, 6]), ...job(W, [130, 203, 54, 24], '#d8b43c')]);

// Butcher: white blades around a dark shaft, in pixels of the original at 500 for 240.
const curl = (from, flare) => [...Array(9)].map((_, i) => { const r = 30 + i * 24, t = (from + flare * (i / 8) ** .8) * Math.PI / 180; return `${(254 + r * Math.sin(t)).toFixed(1)} ${(1268 - r * Math.cos(t)).toFixed(1)}`; });
const blades = range(5, i => { const from = i * 72 - 50; return path('M' + [...curl(from, 62), ...curl(from + 69, 52).reverse()].join('L') + 'Z', shade('#f6f6f6', ['#cfcfcf', '#9f9f9f', '#c4c4c4', '#8f8f8f', '#bdbdbd'][i], 'x2="1" y2="1"')) + line('M' + curl(from, 62).join('L'), '#fff', 3.500); });
const butcher = traced(4, 1056, 2.0833, [box(22, 1074, 465, 464, 26, '#000'), box(34, 1086, 440, 440, 14, shade('#2c2c2c', '#1c1c1c')), path('M48 1086H460A14 14 0 0 1 474 1100V1444Q474 1456 460 1456H48Q34 1456 34 1444V1100A14 14 0 0 1 48 1086Z', shade('#696969', '#4d4d4d', 'x2="1" y2="1"')), box(104, 1137, 300, 263, 22, '#2d2d2d'),
  `<clipPath id="bw"><rect x="126" y="1178" width="256" height="200" rx="14"/></clipPath><g clip-path="url(#bw)">${box(126, 1178, 256, 200, 0, '#7c1c1c')}${blades}${path('M126 1300Q160 1322 176 1322Q200 1330 226 1316Q214 1334 184 1330Q150 1326 126 1312ZM222 1206Q232 1188 262 1178H238Q226 1190 222 1206Z', '#7c1c1c')}</g>`,
  path('M232 1246Q254 1236 270 1242Q282 1262 280 1282Q264 1300 246 1298Q228 1288 224 1268Q226 1254 232 1246Z', shade('#6a6a6a', '#b4b4b4'), 'stroke="#fff" stroke-width="3"'), disc(109, 1416, 6, '#3fb52c'), disc(132, 1416, 6, '#a01410'), [264, 334].map(x => vent(x, 1409, 60, 2, '#2e2e2e', 11, 4)), vent(42, 1476, 87, 4, '#070707', 12, 8), vent(389, 1476, 76, 4, '#070707', 12, 8),
  path('M234 1474Q234 1469 240 1469H268Q274 1469 274 1474V1484L270 1526H257V1494Q254 1482 248 1488L242 1510L240 1522L236 1510Z', '#7a0f0f'), path('M234 1474Q234 1469 240 1469H268Q274 1469 274 1474V1481H234Z', '#360606')]);
add('Butcher', 'smart_butcher', butcher, 240, 512);
layout('Butcher', 'animation', lamps([500, 500], [99, 354, 12, 12], [122, 354, 12, 12]).slice(1));

// Brewing vessel, 264 by 328 units in the old picture, moved to the place of the current one.
const tank = [[78, 132, 40], [148, 132, 40]].map(([x, y, h]) => box(x, y - 16, 17, h + 34, 8, '#000') + box(x + 5, y - 10, 7, h + 23, 3, '#9a9a9a')).join('') + path('M118 4C156 4 170 30 170 62V126L120 178L68 126V62C68 30 82 4 118 4Z', '#000') + path('M118 11C150 11 163 34 163 62V123L120 168L75 123V62C75 34 88 11 118 11Z', shade('#5a5a5a', '#2c2c2c')) + disc(119, 58, 41, shade('#a4a4a4', '#6c6c6c'))
  + box(152, 22, 46, 116, 17, '#000') + `<path d="M154 52V44A10 10 0 0 1 164 32H176A14 14 0 0 1 190 46V118A12 12 0 0 1 178 130H160V122H168A8 8 0 0 0 176 114V54H166V60A6 6 0 0 1 154 60Z" fill="#a4a4a4"/>` + vent(84, 42, 18, 4, '#2c2c2c', 5, 2.600) + box(107, 108, 7, 11, 3, '#1b4a22') + box(122, 108, 7, 11, 3, '#4a1719') + path('M108 146A11 11 0 0 1 130 146Q130 153 125 155V163H113V155Q108 153 108 146Z', '#9a9a9a');
const vessel = at(0, 2, tank, 0, 1);
add('Fermenter', 'brewer', vessel, 240, 512);
layout('Fermenter', 'animation', [...lamps(W, [107, 110, 7, 11], [122, 110, 7, 11]), layer('picture', W, [98, 52, 42, 5], { color: '#2a2a2a', when: 'working' }), layer('picture', W, [98, 52, 42, 5], { color: '#e8a02c', visible: '0 0 {progress} 100', when: 'working' }), layer('text', W, [98, 62, 42, 18], { text: '{progress}%', font: 'VT323', color: '#1f1f1f', when: 'working' })]);
