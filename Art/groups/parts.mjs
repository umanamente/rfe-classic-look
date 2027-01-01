// The items that machines are built from and fish food, as in the old mod. All are drawn in a field of 768 units.
import { add, box, disc, f } from '../lib.mjs';

/** Filled shapes over their common black outline. */
const inked = (shapes, width) => `<g stroke="#000" stroke-width="${width}" stroke-linejoin="round" stroke-linecap="round" fill="#000">${shapes.join('')}</g>` + shapes.join('');
const poly = (p, fill, r = 0) => `<path d="M${p.map(q => q.join(' ')).join('L')}Z" fill="${fill}"${r ? ` stroke="${fill}" stroke-width="${r}" stroke-linejoin="round"` : ''}/>`;
// A bar with round ends, as an outline, so that the ink can follow it.
const bar = (x1, y1, x2, y2, w, fill, r = w / 2) => { const a = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI, l = Math.hypot(x2 - x1, y2 - y1); return `<rect transform="translate(${x1} ${y1}) rotate(${f(a)})" x="${-w / 2}" y="${-w / 2}" width="${f(l + w)}" height="${w}" rx="${r}" fill="${fill}"/>`; };
const stops = s => s.map((c, i) => `<stop offset="${i / (s.length - 1)}" stop-color="${c}"/>`).join('');
const linear = (id, [x1, y1, x2, y2], ...s) => `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">${stops(s)}</linearGradient>`;
const code = (rows, color) => rows.map(([y, h, ...b]) => b.map(([a, z]) => box(a, y, z - a, h, 2, color)).join('')).join('');
const defs = d => `<defs>${d}</defs>`;

const roboticArm = defs(linear('a', [260, 540, 440, 724], '#5c5c5c', '#383838') + linear('b', [340, 690, 500, 620], '#868686', '#333') + linear('c', [-54, -10, 290, 10], '#919191', '#696969', '#585858') + linear('d', [0, 130, 0, 300], '#505050', '#6a6a6a'))
  + inked([box(231, 531, 288, 193, 11, 'url(#a)'), poly([[352, 385], [408, 360], [494, 570], [448, 622]], '#9d9d9d'), poly([[440, 660], [498, 580], [508, 600], [519, 640], [519, 700], [440, 700]], '#3a3a3a'),
    bar(150, 222, 594, 89, 66, '#9d9d9d'), bar(150, 228, 358, 340, 108, 'url(#c)'),
    poly([[514, 150], [540, 166], [538, 240], [584, 312], [560, 312], [497, 243]], 'url(#d)'), poly([[606, 134], [693, 158], [693, 264], [678, 282], [667, 192], [640, 160]], 'url(#d)'), box(560, 308, 34, 4, 2, '#000')], 56)
  + `<path d="M516 150A48 40 0 0 0 606 128Z" fill="#4e4e4e"/>` + bar(150, 222, 594, 89, 66, '#9d9d9d') + `<path d="M231 585V542A11 11 0 0 1 242 531H417L440 585Z" fill="#b0b0b0"/>` + poly([[352, 385], [408, 360], [494, 570], [448, 622]], '#9d9d9d') + bar(150, 228, 358, 340, 108, 'url(#c)')
  + `<path d="M416 662L484 578Q498 560 508 578Q519 596 519 626V713A11 11 0 0 1 508 724H344A11 11 0 0 1 333 713V640Z" fill="url(#b)"/><path d="M362 612H405L415 662H362A25 25 0 0 1 362 612Z" fill="#b0b0b0"/>`
  + disc(258, 605, 6, '#6fe04a') + disc(277, 605, 6, '#6fe04a') + [682, 693, 704].map(y => box(241, y, 59, 5, 2.5, '#1f1f1f')).join('');

const weakCore = (() => {
  const legs = [295, 378, 475].flatMap((x, i) => [bar([295, 384, 475][i], 134, [295, 384, 475][i], 610, 72, '#3f4836'), bar(146, [286, 372, 461][i], 620, [286, 372, 461][i], 72, '#3f4836')]);
  return inked([...legs.map(l => inked([l], 46)), box(222, 210, 324, 324, 4, '#7d9473')], 46)
    + [[295, 134], [384, 134], [475, 134]].map(([x]) => inked([bar(x, 134, x, 610, 72, '#3f4836')], 18)).join('') + [286, 372, 461].map(y => inked([bar(146, y, 620, y, 72, '#3f4836')], 18)).join('')
    + box(222, 210, 324, 324, 3, '#7d9473') + [0, 90, 180, 270].map(a => `<path transform="rotate(${a} 384 372)" d="M262 210H506L462 252H306Z" fill="#5f6c53"/>`).join('') + box(262, 252, 244, 240, 3, '#a0ab96')
    + code([[278, 34, [280, 438]], [330, 34, [280, 349], [356, 420]], [378, 34, [280, 394], [402, 465]], [426, 34, [280, 374]]], '#ffdc52');
})();

const advancedCore = (() => {
  const legs = [[167, 146, 482, 678], [229, 108, 547, 645], [292, 71, 610, 608]].map(l => bar(...l, 62, '#174552'));
  return inked([...legs, poly([[390, 116], [624, 248], [624, 522], [390, 652], [156, 522], [156, 248]], '#708b91')], 46) + legs.map(l => inked([l], 20)).join('')
    + poly([[390, 116], [624, 248], [624, 522], [390, 652], [156, 522], [156, 248]], '#708b91') + `<path d="M390 177L574 281V495L390 598L206 495V281Z" fill="#55686c" stroke="#39494c" stroke-width="13"/>`
    + code([[295, 28, [233, 390]], [330, 28, [233, 319], [330, 362], [372, 436]], [366, 28, [233, 338], [348, 401]], [402, 28, [233, 372], [379, 456]], [437, 28, [233, 270], [278, 324], [331, 400]]], '#afe9dc');
})();

const qubit = (() => {
  const legs = [318, 387, 456].flatMap(c => [bar(c, 84, c, 684, 60, '#4e1515'), bar(88, c - 3, 686, c - 3, 60, '#4e1515')]), body = [[272, 196], [502, 196], [576, 270], [576, 498], [502, 572], [272, 572], [199, 498], [199, 270]];
  return inked([...legs, poly(body, '#a02b2c')], 46) + legs.map(l => inked([l], 18)).join('') + poly(body, '#a02b2c')
    + `<path d="M298 243H478L529 294V474L478 525H298L248 474V294Z" fill="#c63535" stroke="#ff5454" stroke-width="13"/>`
    + code([[318, 24, [270, 375], [384, 429], [437, 484]], [350, 24, [270, 345], [354, 414]], [382, 24, [270, 324], [330, 456]], [414, 24, [270, 378]]], '#ffee10');
})();

const smallFrame = defs(linear('a', [560, 160, 160, 560], '#b8b8b8', '#7c7c7c') + linear('b', [500, 375, 468, 485], '#b39695', '#8f706e', '#b39695'))
  + inked([poly([[238, 112], [636, 240], [485, 668], [90, 540]], 'url(#a)'), poly([[240, 400], [360, 340], [625, 424], [600, 512]], 'url(#b)'), bar(148, 338, 618, 174, 180, '#4d4d4d', 54), disc(252, 614, 86, '#8f7a6c'), disc(411, 617, 66, '#8f7a6c')], 46)
  + [[534, 158], [547, 192], [560, 228]].map(([x, y]) => bar(x - 62, y + 21, x + 62, y - 21, 26, '#1b1b1b', 3)).join('') + disc(188, 334, 28, '#d60000') + disc(255, 309, 28, '#44aa00') + disc(252, 614, 68, '#ab9d91') + disc(411, 617, 50, '#ab9d91');

const mediumFrame = defs(linear('a', [138, 0, 440, 0], '#6a5050', '#523f3f') + linear('b', [0, 408, 0, 636], '#b4b4b4', '#808080') + linear('c', [0, 442, 0, 602], '#cacaca', '#e8e8e8'))
  + inked([poly([[138, 380], [405, 300], [440, 450], [440, 506], [138, 506]], 'url(#a)'), poly([[382, 450], [440, 450], [482, 540], [482, 692], [385, 692]], '#546e69'), poly([[400, 300], [608, 230], [676, 487], [474, 546]], '#606b50'), bar(143, 327, 617, 152, 146, '#cfcfcf', 24), disc(323, 522, 114, 'url(#b)')], 46)
  + `<path fill="none" stroke="#cba92e" stroke-width="10" d="M414 343L512 313L540 425M418 364L482 346L500 402M452 485L660 426M458 512L666 451M608 470L618 508"/>` + bar(143, 327, 617, 152, 146, '#cfcfcf', 24) + disc(323, 522, 114, 'url(#b)') + disc(323, 522, 80, 'url(#c)')
  + [0, 1, 2, 3].map(i => bar(550 + i * 6, 163 + i * 17, 643 + i * 6, 130 + i * 17, 13, '#868686', 3)).join('') + bar(116, 358, 266, 301, 22, '#338000') + bar(129, 388, 278, 331, 22, '#d60000');

const advancedFrame = defs(linear('a', [0, 360, 0, 548], '#8f6e6c', '#ac9392') + linear('b', [0, 390, 0, 516], '#ac9392', '#8f6e6c') + linear('c', [344, 180, 368, 274], '#b6f4ff', '#4da3ff', '#3d98ff', '#4da3ff', '#b6f4ff')
    + `<radialGradient id="d" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="1" gradientTransform="translate(366 255) rotate(-14.3) scale(250 34)"><stop stop-color="#0d68ff"/><stop offset="1" stop-color="#0d68ff" stop-opacity="0"/></radialGradient>`)
  + inked([`<path d="M133 330H600V546H152A19 19 0 0 1 133 527Z" fill="#cfcfcf"/>`, poly([[348, 440], [600, 280], [600, 650], [480, 684], [480, 594], [348, 594]], '#b4b4b4'), poly([[410, 340], [530, 352], [722, 432], [686, 520], [500, 446]], '#999'), bar(74, 268, 632, 126, 62, '#fff'), bar(106, 388, 663, 246, 62, '#fff'), disc(490, 313, 41, 'url(#a)')], 46)
  + `<path d="M133 330H440V546H152A19 19 0 0 1 133 527Z" fill="#cfcfcf"/>` + poly([[400, 340], [577, 290], [577, 372], [440, 450]], '#808080') + poly([[410, 340], [530, 352], [722, 432], [686, 520], [500, 446]], '#999') + poly([[84, 294], [628, 156], [646, 224], [102, 362]], 'url(#c)') + poly([[84, 294], [628, 156], [646, 224], [102, 362]], 'url(#d)')
  + bar(74, 268, 632, 126, 62, '#fff') + bar(106, 388, 663, 246, 62, '#fff') + disc(423, 453, 96, 'url(#a)') + disc(423, 453, 64, 'url(#b)') + disc(490, 313, 41, 'url(#b)') + disc(490, 313, 30, 'url(#a)') + [456, 482, 509].map(y => box(152, y, 121, 18, 2, '#4c4c4c')).join('');

const reel = color => {
  const at = (r, a) => `${f(389 + r * Math.cos(a * Math.PI / 180))} ${f(330 + r * Math.sin(a * Math.PI / 180))}`, hole = a => `<path d="M${at(200, a)}A200 200 0 0 1 ${at(200, a + 57)}L${at(102, a + 57)}A102 102 0 0 0 ${at(102, a)}Z" fill="#6c5353"/>`;
  const wing = poly([[88, 385], [140, 397], [230, 530], [222, 625], [172, 637], [88, 557]], '#ab9d91');
  return inked([wing, `<g transform="translate(778 0) scale(-1 1)">${wing}</g>`, box(250, 500, 280, 150, 0, color)], 46) + inked([disc(389, 330, 238, '#927c6f')], 50) + hole(180) + hole(303) + hole(61.5) + disc(389, 330, 86, '#6c5353') + disc(389, 330, 67, '#000');
};
// Red is the label, which the game paints in the color of the reel.
const reelMask = box(0, 0, 768, 768, 0, '#000') + box(250, 500, 280, 150, 0, '#f00') + disc(389, 330, 263, '#000');

const k = .768, drone = `<g transform="scale(${k})">` + defs(linear('a', [0, 230, 0, 620], '#474747', '#707070') + linear('b', [0, 230, 0, 770], '#7c7c7c', '#8d8d8d', '#a9a9a9') + `<linearGradient id="c" x2=".6" y2="1">${stops(['#3c3c3c', '#151515'])}</linearGradient><radialGradient id="g"><stop stop-color="#33ff00" stop-opacity=".85"/><stop offset="1" stop-color="#33ff00" stop-opacity="0"/></radialGradient>`
    + `<clipPath id="h"><path d="M502 226Q512 226 522 238L580 326Q597 352 597 384V620Q597 645 582 668L522 760Q512 776 502 776T482 760L422 668Q407 645 407 620V384Q407 352 422 326L482 238Q492 226 502 226Z"/></clipPath>`)
  + [[306, 306], [696, 306], [306, 696], [696, 696]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="162" fill="none" stroke="#000" stroke-width="46"/><path d="M${x + Math.sign(502 - x) * 4} ${y + Math.sign(502 - y)}L502 ${y < 502 ? 404 : 598}" stroke="#000" stroke-width="57" stroke-linecap="round"/>`).join('')
  + `<path d="M502 226Q512 226 522 238L580 326Q597 352 597 384V620Q597 645 582 668L522 760Q512 776 502 776T482 760L422 668Q407 645 407 620V384Q407 352 422 326L482 238Q492 226 502 226Z" fill="url(#b)" stroke="#000" stroke-width="40" paint-order="stroke" stroke-linejoin="round"/>`
  + `<g clip-path="url(#h)"><path d="M400 200H500V540L400 632Z" fill="url(#a)"/><ellipse cx="534" cy="469" rx="66" ry="112" fill="url(#g)"/></g>` + box(525, 427, 18, 84, 9, '#33ff00') + `<path d="M493 561Q502 552 512 561L558 597Q566 604 563 613L545 688Q543 696 534 696H470Q462 696 459 688L441 613Q439 604 446 597Z" fill="url(#c)"/></g>`;

// Flakes on a pile of fish food: the middle, the size and the turn.
const flakes = (color, ...all) => all.map(([x, y, w, h, a]) => `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" transform="rotate(${a} ${x} ${y})" fill="${color}"/>`).join('');
const pile = '<path d="M98 510Q118 370 210 250Q262 170 300 156Q360 138 425 150Q560 220 618 318Q676 380 690 462Q664 540 560 570Q390 602 230 578Q130 556 98 510Z" fill="url(#p)"/>';
const fishFood = defs(linear('p', [300, 150, 420, 590], '#f4e48a', '#ecd766', '#d2b95a') + '<clipPath id="q"><path d="M98 510Q118 370 210 250Q262 170 300 156Q360 138 425 150Q560 220 618 318Q676 380 690 462Q664 540 560 570Q390 602 230 578Q130 556 98 510Z"/></clipPath>')
  + inked([poly([[28, 374], [670, 328], [738, 612], [88, 640]], '#51402c'), pile], 30)
  + '<g clip-path="url(#q)">' + flakes('#f5ecae', [425, 180, 34, 20, 30], [235, 285, 30, 22, 0], [372, 300, 30, 22, 0], [222, 545, 34, 22, 0], [490, 535, 38, 24, 0], [548, 450, 34, 22, 0], [390, 575, 40, 18, 0], [210, 420, 30, 18, 0])
  + flakes('#6c5831', [266, 242, 42, 28, -12], [412, 248, 44, 30, 8], [398, 344, 28, 30, 0], [460, 398, 32, 28, 0], [240, 446, 22, 26, 20], [368, 472, 28, 46, -10], [552, 492, 36, 28, -38])
  + flakes('#4f806a', [318, 268, 30, 46, 22], [528, 312, 42, 36, -14], [212, 374, 38, 24, 14], [366, 398, 40, 28, 4], [196, 484, 27, 29, 0], [622, 436, 25, 36, 4], [492, 454, 22, 28, 0], [332, 528, 24, 30, 24])
  + flakes('#a21c52', [344, 184, 52, 30, 6], [462, 306, 46, 48, 30], [570, 284, 24, 42, -48], [188, 330, 34, 32, 0], [288, 382, 32, 42, 32], [140, 462, 30, 40, 12], [278, 500, 33, 35, 0], [548, 398, 42, 27, -6], [438, 502, 31, 36, 18]) + '</g>';

const parts = {
  RoboticArm: ['RoboticArm', 'PRF_RoboticArm', roboticArm], BasicChip: ['WeakAICore', 'PRF_ElectronicChip_I', weakCore], AdvancedCore: ['AdvancedAICore', 'PRF_ElectronicChip_II', advancedCore],
  QubitProcessor: ['UltraAiCore', 'PRF_ElectronicChip_III', qubit], SmallFrame: ['MachineFrameSmall', 'PRF_MachineFrame_I', smallFrame], MediumFrame: ['MachineFrame', 'PRF_MachineFrame_II', mediumFrame],
  AdvancedFrame: ['MachineFrameLarge', 'PRF_MachineFrame_III', advancedFrame], PackedDrone: ['RFE_PackedDrone', 'PRF_DroneModule', drone], TapeReel: ['datadisk', 'PRF_DataDisk', reel('#fafafa')],
};
// The display of the robotic machining table is dark, so the item there has a light edge.
const rim = '<filter id="rim" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur in="SourceAlpha" stdDeviation="9"/><feComponentTransfer result="wide"><feFuncA type="linear" slope="7"/></feComponentTransfer><feFlood flood-color="#98e5e0"/><feComposite in2="wide" operator="in" result="edge"/><feMerge><feMergeNode in="edge"/><feMergeNode in="SourceGraphic"/></feMerge></filter>';
for (const [look, [name, item, body]] of Object.entries(parts)) {
  add(look, name, body, 768, 512);
  add(look, 'TablePart_' + item, `${rim}<g transform="translate(30 30) scale(.921875)" filter="url(#rim)">${body}</g>`, 768, 256);
}
add('TapeReel', 'datadisk_m', reelMask, 768, 512);
add('FishFood', 'PRF_FishFood', fishFood, 768, 512);
