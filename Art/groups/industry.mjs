// Assembler of parts, recycler, mason, refinery, art printer, furnaces and the fueling machine.
import { f, add, at, box, disc, line, path, range, shade, lamp, vent, mini, housing, layout, layer, job, lamps, glow, gear, shader, traced, program, whiteCabinet } from '../lib.mjs';
const W = [240, 240], A = 'idle working problem broken off';
// Parts: a white cabinet with a gear.
const Q = [256, 256], cog = gear(31, 18.500, 8, '#4a4a4a') + path('M-9.500 -9.500H-3V-4.500L0 -2L3 -4.500V-9.500H9.500V9.500H-9.500Z', '#4a4a4a', 'stroke="#4a4a4a" stroke-width="1" stroke-linejoin="round"');
const code = box(170, 206, 68, 34, 6, '#141414') + program(176, 211, 34, 26, '#7fb2cc', 5);
const parts = lit => [whiteCabinet('#7fb2cc'), at(128, 103, cog), ['#6f8f9f', '#bfeaf8', '#151515'].map((c, i) => box(170 + i * 27, 200, 15, 3, 1, c)), lit ? code : box(170, 206, 68, 34, 6, '#141414')];
add('PartAssembler', 'part_assembler', parts(false), 256, 620);
add('PartAssembler', 'PartsIcon', parts(true), 256, 310);
add('PartAssembler', 'Code', `<g transform="translate(-170 -206)">${code}</g>`, [68, 34], 256);
layout('PartAssembler', 'animation', [layer('picture', Q, [170, 206, 68, 34], { source: 'Code', when: 'idle problem' }), ...job(Q, [173, 209, 62, 28], '#7fb2cc')]);

// Recycler and mason share a case: a feed at the top leads through a hexagon to the outlet. In pixels of the original at 500 for 240.
const K = 2.0833, R = [500, 500];
const feed = (top, front, rim, inside) => [path('M36 22H236Q242 23 242 32A12 12 0 0 0 266 32Q266 23 272 22H472A26 26 0 0 1 498 48V484A26 26 0 0 1 472 510H36A26 26 0 0 1 10 484V48A26 26 0 0 1 36 22Z', '#000'),
  box(24, 36, 460, 460, 14, front), path('M38 36H470A14 14 0 0 1 484 50V424H24V50A14 14 0 0 1 38 36Z', top),
  path('M232 50V64L100 132Q82 142 82 160V298Q82 316 98 325L232 392H276L410 325Q426 316 426 298V160Q426 142 408 132L276 64V50Z', rim), path('M232 50V94L118 153Q100 162 100 180V298Q100 314 116 322L232 382V434Q232 443 241 443H267Q276 443 276 434V382L392 322Q408 314 408 298V180Q408 162 390 153L276 94V50Z', inside),
  path('M224 34H232Q236 46 240 52Q246 58 254 58T268 52Q272 46 276 34H284V22H272Q266 23 266 32A12 12 0 0 1 242 32Q242 23 236 22H224Z', '#000')];
const slots = (x, y, c) => vent(x, y, 68, 3, c, 12, 8);

// Recycler: two shafts with hooked cutters in a striped frame. While it works, they turn towards each other as in a shredder.
const rad = d => d * Math.PI / 180, polar = (r, d) => `${(r * Math.sin(rad(d))).toFixed(1)} ${(-r * Math.cos(rad(d))).toFixed(1)}`, TEETH = 7, PITCH = 360 / TEETH;
// A hook leans forward, clockwise. Its back rises slowly to the tip.
const cutter = (face, rim, hub) => path('M' + [...Array(TEETH)].map((_, i) => { const d = i * PITCH; return `${polar(43, d)}Q${polar(57, d + 13)} ${polar(70, d + 36)}L${polar(66, d + 41)}Q${polar(52, d + 34)} ${polar(43, d + 43)}`; }).join('L') + 'Z', face, `stroke="${rim}" stroke-width="3.500" stroke-linejoin="round"`)
  + (hub ? disc(0, 0, 34, 'none', `stroke="${rim}" stroke-width="2.500"`) + path('M' + range(6, i => (i ? 'L' : '') + polar(19, i * 60)) + 'Z', '#3c3c3c', `stroke="${rim}" stroke-width="3" stroke-linejoin="round"`) + disc(0, 0, 7, '#8a8a8a') : '');
const blades = { Front: cutter(shade('#b4b4b4', '#7c7c7c', 'x2="1" y2="1"'), '#2e2e2e', true), Back: cutter('#5b5b5b', '#262626', false) };
const wheel = (name, left) => `<g transform="scale(${left ? 1 : -1} 1)">${blades[name]}</g>`;
// Left and right shaft: middle and the first angle of the front cutter. The hooks of one side pass between those of the other.
const shafts = [[194, 0], [314, PITCH / 2]], mid = 245, order = [['Back', PITCH / 2], ['Front', 0]];
const chamber = box(131, 170, 246, 150, 0, '#161616') + path('M131 320V306Q194 288 254 312Q314 288 377 306V320Z', '#d9d9d9');
const window_ = chamber + order.map(([name, more]) => shafts.map(([x, d], i) => at(x, mid, wheel(name, !i), (i ? -1 : 1) * (d + more))).join('')).join('');
const hazard = `<clipPath id="hz"><path clip-rule="evenodd" d="M124 152H384A24 24 0 0 1 408 176V314A24 24 0 0 1 384 338H124A24 24 0 0 1 100 314V176A24 24 0 0 1 124 152ZM131 170V320H377V170Z"/></clipPath><g clip-path="url(#hz)">` + box(100, 152, 308, 186, 0, '#ffff66') + range(8, i => path(`M${-40 + i * 58} 338L${108 + i * 58} 152H${138 + i * 58}L${-10 + i * 58} 338Z`, '#232323')) + '</g>';
const recycler = [feed(shade('#dcdcdc', '#d6d6d6'), shade('#666', '#4a4a4a', 'x2="1" y2="1"'), '#5e5e5e', '#9b9b9b'), window_, hazard,
  path('M44 318H70Q80 318 90 323L212 386Q222 392 222 402Q222 414 210 414H44Q30 414 30 400V332Q30 318 44 318Z', '#141414', 'stroke="#333" stroke-width="4"'), [[334, 0, 6, 10, 24], [348, 0, 18, 24, 26], [358, 0, 8, 12, 28, 42, 8], [368, 0, 8, 14, 32, 52, 14], [383, 0, 18, 24, 26, 60, 28], [392, 0, 8, 12, 44, 64, 24], [402, 0, 18, 24, 26, 62, 26, 128, 26]].map(([y, ...d]) => range(d.length / 2, i => box(42 + d[2 * i], y - 2, d[2 * i + 1], 3.500, 1.500, '#d8c25a'))),
  box(32, 434, 40, 6, 3, '#2c5a26'), box(80, 434, 40, 6, 3, '#222'), box(129, 434, 40, 6, 3, '#222'), slots(410, 458, '#1a1a1a')];
const green = box(32, 434, 40, 6, 3, '#5fe045');
add('Recycler', 'smart_recycler', traced(4, 16, K, recycler), 240, 756);
add('Recycler', 'RecyclerIcon', traced(4, 16, K, [recycler, green]), 240, 756);
add('Recycler', 'Chamber', `<g transform="translate(-131 -170)">${chamber}</g>`, [246, 150], 492);
for (const name in blades) for (const left of [true, false]) add('Recycler', name + (left ? 'Left' : 'Right'), at(72, 72, wheel(name, left)), 144, 288);
layout('Recycler', 'animation', [layer('picture', R, [127, 154, 246, 150], { source: 'Chamber', fit: 'stretch', when: 'working' }),
  ...order.flatMap(([name, more]) => shafts.map(([x, d], i) => layer('picture', R, [x - 76, mid - 88, 144, 144], { source: name + (i ? 'Right' : 'Left'), rotate: `${i ? '-' : ''}${(d + more).toFixed(3)}${i ? '-' : '+'}{turn}*${(PITCH / 50).toFixed(5)}`, when: 'working' }))),
  layer('picture', R, [28, 418, 40, 6], { color: '#5fe045', when: 'idle working problem' }), layer('picture', R, [76, 418, 40, 6], { color: '#ff3020', when: 'broken' })]);

// Mason: the sign of a stone press.
const T0 = '#1c1c1c', press = [box(234, 127, 35, 18, 4, T0), box(240, 140, 22, 10, 0, T0), path('M182 152H263V182L250 199L237 182V164H196V218H170V174L182 164Z', T0), path('M271 152H321V162L332 174V218H306V164H271Z', T0), [208, 250, 294].map(x => box(x - 4, 211, 8, 8, 1, T0)), box(156, 225, 192, 32, 3, T0), [172, 197, 222].map(x => disc(x, 241, 10, '#484848')),
  path('M164 266H340V294L348 302V318H316L300 305H204L188 318H156V302L164 294Z', T0), [290, 315].map(x => disc(x - 1, 288, 10, '#484848') + line(`M${x} 287L${x + 10} 277`, '#484848', 9)), line('M156 258H348M188 319H156M316 319H348', '#5a5a5a', 1.500)];
const mason = lit => traced(4, 16, K, [feed(shade('#6b6b6b', '#4f4f4f', 'x2="1" y2="1"'), shade('#2e2e2e', '#1e1e1e'), '#2f2f2f', '#4a4a4a'), press, box(33, 437, 26, 13, 6, lit ? '#5fe045' : '#25401f'), disc(77, 443, 6.500, lit ? '#5fe045' : '#25401f'), disc(101, 443, 6.500, lit ? '#5fe045' : '#25401f'), slots(410, 458, '#121212')]);
add('StoneWorks', 'StoneCutter', mason(false), 240, 630);
add('StoneWorks', 'MasonIcon', mason(true), 240, 630);
layout('StoneWorks', 'animation', [[29, 421, 26, 13], [66.500, 420.500, 13, 13], [90.500, 420.500, 13, 13]].map((a, i) => layer('picture', R, a, { source: i ? 'Dot' : 'Pill', when: 'idle working problem' })));
add('StoneWorks', 'Dot', disc(8, 8, 7.500, '#5fe045'), 16, 32); add('StoneWorks', 'Pill', box(0, 0, 26, 13, 6, '#5fe045'), [26, 13], 52);

// Refinery: the tube in the middle fills with light.
const pod = (x, y, k) => box(x, y, 34, 66, 7, '#6f6f6f') + box(x, y + 7, 34, 59, 6, '#bdbdbd') + line(k > 0 ? `M${x + 2} ${y + 34}H${x + 10}L${x + 20} ${y + 24}H${x + 32}` : `M${x + 32} ${y + 34}H${x + 24}L${x + 14} ${y + 24}H${x + 2}`, '#86cdf0', 1.8);
const fluid = on => box(84, 22, 72, 162, 7, on ? '#a4ecff' : '#63767e') + box(90, 28, 60, 150, 5, on ? shade('#5fd0f4', '#86e2fb') : shade('#4b5c63', '#5a6c74')) + [104, 120, 136].map(x => box(x - 1, 28, 2, 150, 1, on ? '#b9f3ff' : '#71858d')).join('') + path('M120 72L133 86V124L120 138L107 124V86Z', on ? '#c4f6ff' : '#7d929a');
const refinery = on => [path('M20 6H220A14 14 0 0 1 234 20V220A14 14 0 0 1 220 234H176L166 224H74L64 234H20A14 14 0 0 1 6 220V20A14 14 0 0 1 20 6Z', '#000'), path('M20 13H220A7 7 0 0 1 227 20V220A7 7 0 0 1 220 227H179L169 217H71L61 227H20A7 7 0 0 1 13 220V20A7 7 0 0 1 20 13Z', '#c3c3c3'), path('M13 20A7 7 0 0 1 20 13H220A7 7 0 0 1 227 20V194H13Z', '#fcfcfc'),
  pod(18, 18, 1), pod(18, 122, 1), pod(188, 18, -1), pod(188, 122, -1), fluid(on), [58, 74, 166, 182].map((x, i) => range(3, j => box(x - 1, 34 + j * 52 + (i % 3 ? 8 : 0), 2, 24, 1, i % 3 ? '#4a4a4a' : '#86cdf0'))).join(''), vent(22, 204, 26, 2, '#7a7a7a', 7, 2), vent(192, 204, 26, 2, '#7a7a7a', 7, 2), box(92, 200, 56, 6, 3, '#8d8d8d')];
add('MetalRefinery', 'MetalRefinery', refinery(false), 240, 620);
add('MetalRefinery', 'RefineryIcon', refinery(true), 240, 310);
add('MetalRefinery', 'Fluid', `<g transform="translate(-84 -22)">${fluid(true)}</g>`, [72, 162], 186);
layout('MetalRefinery', 'animation', [layer('picture', W, [84, 22, 72, 162], { source: 'Fluid', fit: 'stretch', visible: '0 100-{progress} 100 100', when: 'working' }), layer('text', W, [84, 197, 72, 14], { text: '{progress}%', font: 'VT323', color: '#ffffff', when: 'working' })]);

// Art printer: the work grows on the bed from the bottom up.
const hatch = range(9, i => line(`M50 ${62 + i * 13}H190`, i % 2 ? '#7a2f22' : '#6b281d', 1.2)) + range(50, i => disc(52 + (i * 47) % 136, 60 + (i * 31) % 112, 1.1, '#a54a34'));
const bust = path('M96 176Q98 158 112 154V146Q100 138 100 122Q100 100 120 100Q141 100 141 122L146 132L140 135Q140 146 130 147V154Q146 158 148 176Z', '#4a4038', 'stroke="#221c18" stroke-width="3" stroke-linejoin="round"') + line('M108 118Q120 106 134 116M106 126Q116 120 122 126', '#2f2823', 2);
const head = box(107, 92, 26, 24, 2, '#d0d0d0', 'stroke="#161616" stroke-width="3"') + box(113, 98, 14, 12, 1, '#a5a5a5');
const across = box(30, 98, 180, 12, 1, '#3c3c3c', 'stroke="#141414" stroke-width="2"'), down = box(114, 32, 12, 144, 1, '#3c3c3c', 'stroke="#141414" stroke-width="2"') + range(9, i => line(`M115 ${36 + i * 7}L125 ${40 + i * 7}`, '#1c1c1c', 2)), rails = across + down;
const printer = whole => [housing(226, 226, { x: 7, y: 7, r: 19, top: '#dedede', to: '#d2d2d2', front: shade('#5a5a5a', '#7a7a7a', 'x2="1" y2="0"') }), box(26, 26, 188, 156, 5, '#141414'), box(32, 32, 176, 144, 2, shade('#3a3a3a', '#1f1f1f')), [60, 180].map(x => box(x - 3, 32, 6, 70, 1, '#111')).join(''), box(42, 72, 156, 104, 8, '#53221a'), hatch, whole ? bust + rails + head : '',
  vent(24, 200, 32, 2, '#2f2f2f', 8, 4), box(166, 196, 22, 4, 2, '#4a1719'), box(194, 196, 22, 4, 2, '#1b4a22'), box(76, 194, 78, 24, 4, '#161616', 'stroke="#2f2f2f" stroke-width="1.5"')];
add('ArtPrinter', 'ArtPrinter', printer(false), 240, 690);
add('ArtPrinter', 'PrinterIcon', printer(true), 240, 690);
add('ArtPrinter', 'Gantry', `<g transform="translate(-26 -26)">${rails + head}</g>`, [188, 156], 540);
// The carriage at work: one rail follows the top of the sculpture, the other one goes to and fro, and the head is where they cross.
add('ArtPrinter', 'Across', `<g transform="translate(-29 -97)">${across}</g>`, [182, 14], 540); add('ArtPrinter', 'Down', `<g transform="translate(-113 -31)">${down}</g>`, [14, 146], 42); add('ArtPrinter', 'Nozzle', `<g transform="translate(-105 -90)">${head}</g>`, [30, 28], 90);
const part = (source, x, y, w, h, side, up) => layer('picture', W, [`${f((x - (side ? 56 : 0)) / 2.4)}${side ? '+{swing}*' + f(112 / 240) : ''}`, `${f((up ? 168 - h / 2 : y) / 2.4)}${up ? '-{progress}*' + f(88 / 240) : ''}`, f(w / 2.4) + '', f(h / 2.4) + ''], { source, fit: 'stretch', when: 'working problem' });
layout('ArtPrinter', 'animation', [layer('picture', W, [72, 78, 96, 96], { source: '{product}', visible: '0 100-{progress} 100 100', when: 'working problem' }), layer('picture', W, [26, 26, 188, 156], { source: 'Gantry', when: 'idle broken off' }), part('Across', 29, 0, 182, 14, false, true), part('Down', 113, 31, 14, 146, true, false), part('Nozzle', 105, 0, 30, 28, true, true), ...lamps(W, [194, 196, 22, 4], [166, 196, 22, 4]), ...job(W, [78, 195, 74, 22], '#e8a05a').slice(1)]);

// Blast furnace. The picture is taller than the machine: 240 by 379.2 units, the machine stands at 68 to 310.
const T = [240, 379.2], ink = 'stroke="#000" stroke-width="12" stroke-linejoin="round"', pipe = 'M86 660V592Q86 554 122 569L196 604Q215 613 215 634V676';
const tube = (c, w) => `<path d="${pipe}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round"/>`;
const vessel = 'M46 640Q50 610 88 608Q126 610 130 640Q148 700 149 770Q150 838 88 838Q26 838 26 770Q28 700 46 640Z';
const rivets = list => list.map(p => disc(...p, 3, '#262626')).join('');
const hearth = lit => box(95, 887, 90, 36, 9, lit ? shade('#ff6a1c', '#ffd24a') : shade('#050505', '#1c1c1c'));
const blast = lit => [box(15, 734, 212, 204, 8, '#000', ink) + box(157, 654, 108, 170, 8, '#000', ink) + line('M260 745V922H234', '#000', 27) + path('M226 760H262V812L250 808L232 830V890H226Z', '#000'),
  line('M260 748V922H234', shade('#262626', '#444'), 15), box(15, 734, 212, 204, 8, '#2b2b2b'), path('M23 734H202V870H86Q77 870 73 881L66 904H15V742A8 8 0 0 1 23 734Z', shade('#474747', '#636363')), path('M205 872L228 905V938H196V876Z', '#1e1e1e'), box(228, 890, 24, 16, 0, '#262626'),
  box(157, 654, 108, 165, 8, '#2b2b2b'), path('M165 654H257A8 8 0 0 1 265 662V668L208 722H157V662A8 8 0 0 1 165 654Z', shade('#6a6a6a', '#555')), rivets([[165, 663], [165, 714], [205, 714], [24, 896], [63, 896], [86, 862], [194, 862]]),
  path(vessel, '#000', ink), path(vessel, shade('#767676', '#3c3c3c', 'x2="1" y2=".6"')), '<ellipse cx="88" cy="640" rx="40" ry="30" fill="#232323" stroke="#8c8c8c" stroke-width="2"/>', range(7, i => line(`M78 ${688 + i * 23}V${694 + i * 23}H95V${688 + i * 23}`, '#b8b8b8', 3)),
  '<ellipse cx="215" cy="677" rx="25" ry="15" fill="#333"/>', `<clipPath id="tb"><path d="M0 530H300V652H0Z"/></clipPath><g clip-path="url(#tb)">${tube('#000', 58)}</g>`, tube('#454545', 45), tube('#505050', 26), '<ellipse cx="87" cy="660" rx="22.500" ry="9" fill="#454545"/>',
  box(83, 876, 113, 62, 9, '#383838'), hearth(lit), path('M83 922H196V930A8 8 0 0 1 188 938H91A8 8 0 0 1 83 930Z', '#4c4c4c')];
const furnace = lit => `<g transform="matrix(.869 0 0 .792 -3.180 -425.500)">${blast(lit).join('')}</g>`;
add('FurnaceI', 'smelter_t0off', furnace(false), T, 800);
add('FurnaceI', 'smelter_t0off_m', box(0, 0, 240, 380, 0, '#000'), T, 800);
add('FurnaceI', 'Icon', at(30, -2, furnace(true), 0, .76), 244, 440);
add('FurnaceI', 'Fire', `<g transform="translate(-95 -887)">${hearth(true)}</g>`, [90, 36], 266);
layout('FurnaceI', 'animation', [layer('picture', T, [79.4, 277, 78.2, 28.5], { source: 'Fire', fit: 'stretch', when: 'working' })]);

// Electric furnace: glowing rods behind the ribs.
const rods = (from, to) => range(11, i => box(51 + i * 13, 34, 8, 104, 3, shade(from, to)));
const electric = on => [box(1, 1, 238, 238, 15, '#000'), box(8, 8, 224, 224, 9, '#3a3a3a'), box(8, 8, 224, 152, 9, shade('#7a7a7a', '#5e5e5e', 'x2="1" y2="1"')), box(40, 28, 160, 116, 9, '#4a4a4a'), rods('#6e6e6e', '#383838'), on ? rods('#ff7a2a', '#8a2a10') : '', [190, 197, 204].map(x => box(x, 14, 4, 8, 1.5, '#222')).join(''), vent(18, 128, 14, 3, '#222', 5, 3),
  path('M28 232V196Q28 188 36 188H204Q212 188 212 196V232Z', '#161616'), range(3, i => box(38, 198 + i * 11, 164, 5, 2, '#262626')), [28, 38].map(x => disc(x, 174, 3, '#1b4a22')).join(''), [202, 212].map(x => disc(x, 174, 3, '#4a1719')).join('')];
add('FurnaceII', 'smelter_t1off', electric(false), 240, 828);
add('FurnaceII', 'smelter_t1', electric(true), 240, 414);
add('FurnaceII', 'Rods', `<g transform="translate(-48 -32)">${rods('#ff7a2a', '#8a2a10')}</g>`, [148, 108], 512);
layout('FurnaceII', 'animation', [layer('picture', W, [48, 32, 148, 108], { source: 'Rods', fit: 'stretch', when: 'working' }), ...lamps(W, [25, 171, 16, 6], [199, 171, 16, 6]), layer('picture', W, [62, 171, 116, 5], { color: '#262626', when: A }), layer('picture', W, [62, 171, 116, 5], { color: '#ff9a3c', visible: '0 0 {progress} 100', when: 'working' })]);

// Late furnace: a white housing, two arms around a closed vessel.
const arm = k => at(120, 0, `<g transform="scale(${k} 1)">` + line('M94 100V116L38 168H22V178', '#4a4a4a', 17) + line('M94 100V116L38 168H22V178', '#8f8f8f', 12) + line('M91 100V114L37 164H24', '#b5b5b5', 3) + disc(94, 100, 8, '#a5a5a5', 'stroke="#4a4a4a" stroke-width="2.500"') + '</g>');
const late = on => [housing(240, 240, { top: '#efefef', to: '#dcdcdc', front: shade('#4f4f4f', '#7d7d7d', 'x2="1" y2="0"'), r: 30, split: .8 }), box(33, 34, 174, 122, 9, 'none', 'stroke="#6a6a6a" stroke-width="2"'), path('M50 40H188V130L166 158H74L50 130Z', '#a8a8a8'), path('M188 40V130L166 158V126Z', '#7c7c7c'), box(70, 50, 100, 82, 5, on ? shade('#ffb03a', '#ff6a1c') : '#e6e6e6', 'stroke="#8a8a8a" stroke-width="2"'),
  range(9, i => box(76 + i * 4.8, 56, [3, 1.5, 2.500][i % 3], 24, 0, on ? '#8a3208' : '#2f2f2f')), box(86, 142, 68, 5, 2.500, '#6a6a6a'), arm(1), arm(-1), box(18, 202, 60, 24, 3, '#161616', 'stroke="#3a3a3a" stroke-width="1.500"'), box(84, 201, 11, 5, 2, '#4a1719'), box(84, 210, 11, 5, 2, '#1b4a22'), box(128, 201, 84, 27, 2, '#161616'), range(5, i => box(132, 204 + i * 5, 76, 2.500, 0, '#4a4a4a'))];
add('FurnaceIII', 'smelter_t2off', late(false), 240, 828);
add('FurnaceIII', 'smelter_t2', late(true), 240, 414);
add('FurnaceIII', 'Heat', box(0, 0, 98, 80, 4, shade('#ffb03a', '#ff6a1c')) + range(9, i => box(5 + i * 4.8, 5, [3, 1.5, 2.500][i % 3], 24, 0, '#8a3208')), [98, 80], 340);
layout('FurnaceIII', 'animation', [layer('picture', W, [71, 51, 98, 80], { source: 'Heat', fit: 'stretch', when: 'working' }), ...lamps(W, [84, 210, 11, 5], [84, 201, 11, 5]), ...job(W, [20, 203, 56, 22], '#ffb060')]);

// Fueling machine: a small arm on a plate, it points to the machine it feeds. Units of the old picture, 256.
const claw = [-1, 1].map(k => `<g transform="scale(${k} 1)">` + line('M4 0L18 -10V-26L8 -38', '#000', 13) + line('M4 0L18 -10V-26L8 -38', '#6e6e6e', 6) + '</g>').join('') + disc(0, 0, 11, '#000') + disc(0, 0, 6.500, '#9a9a9a');
const chevrons = (x, y, turn) => at(x, y, range(3, i => line(`M-8 ${8 + i * 8 - 8}L0 ${i * 8 - 8}L8 ${8 + i * 8 - 8}`, '#3a3a3a', 3)), turn);
const plate = [box(57, 88, 142, 142, 11, '#000'), box(63.500, 94.500, 129, 129, 6, '#8c8c8c'), box(63.500, 94.500, 129, 106, 6, '#dcdcdc'), box(72, 106, 112, 84, 5, '#5a5a5a')];
const drop = c => path('M0 -13C6 -4 10 1 10 7A10 10 0 0 1 -10 7C-10 1 -6 -4 0 -13Z', c, 'stroke="#000" stroke-width="3"');
const straight = turn => [plate, chevrons(turn ? 86 : 170, turn ? 170 : 124, turn), box(84, 122, 88, 58, 9, '#000'), box(91, 129, 74, 44, 5, '#7a7a7a'), box(91, 156, 74, 17, 5, '#4a4a4a'), at(turn ? 148 : 108, 146, drop('#e8a02c')),
  line('M128 160V78', '#000', 27), line('M128 160V78', '#9a9a9a', 15), line('M124 158V80', '#bdbdbd', 3), at(128, 66, claw), disc(128, 160, 8, '#c9c9c9', 'stroke="#000" stroke-width="3"')];
const side = [plate, chevrons(170, 128, 90), box(80, 126, 76, 54, 9, '#000'), box(87, 133, 62, 40, 5, '#7a7a7a'), box(87, 157, 62, 16, 5, '#4a4a4a'), at(103, 150, drop('#e8a02c')), line('M136 162L96 70L166 40', '#000', 27), line('M136 162L96 70L166 40', '#9a9a9a', 15), line('M133 158L93 68L164 37', '#bdbdbd', 3), disc(96, 70, 7, '#c9c9c9', 'stroke="#000" stroke-width="3"'), disc(136, 162, 7, '#c9c9c9', 'stroke="#000" stroke-width="3"'), at(172, 42, claw, 112)];
add('FuelingMachine', 'FuelingMachine_north', straight(0), 256, 256);
add('FuelingMachine', 'FuelingMachine_south', straight(180), 256, 256);
add('FuelingMachine', 'FuelingMachine_east', side, 256, 256);
add('FuelingMachine', 'FuelingMachine_west', `<g transform="translate(256 0) scale(-1 1)">${side.flat(9).join('')}</g>`, 256, 256);
add('FuelingMachine', 'FuelingMachineIcon', side, 256, 256);
// The arm has no hose, so nothing flows through it.
shader('FuelingMachine', 'RFE_FuelHose', `#version 450
layout(location=0) in vec4 vColor;
layout(location=1) in vec2 vUv;
layout(location=0) out vec4 outColor;
void main(){
    outColor = vec4(0.);
}`);
