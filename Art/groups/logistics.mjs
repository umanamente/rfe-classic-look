// Belts, arms, the sprout puller, the hopper and wagons. 112 units to a tile, the origin is in the middle.
import { add, at, box, disc, line, path, range, shade, vent, glow, grey, shader, layout, source } from '../lib.mjs';
const st = (c = '#000', w = 4) => `stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const points = p => 'M' + range(p.length / 2, i => `${i ? 'L' : ''}${p[2 * i]} ${p[2 * i + 1]}`);
const poly = (p, fill, c = '#000', w = 4) => path(points(p) + 'Z', fill, st(c, w));
const pull = (p, c, w) => line(points(p), c, w);
const scaled = (x, y, body) => `<g transform="scale(${x} ${y})">${[body].flat(9).join('')}</g>`;
const turned = (deg, body) => at(0, 0, [body].flat(9).join(''), deg);
const both = make => [1, -1].map(k => scaled(k, 1, make(k))).join('');
const ring = (r, from, to, c, w) => { const p = a => `${(r * Math.cos(a)).toFixed(2)} ${(r * Math.sin(a)).toFixed(2)}`; return path(`M${p(from)}A${r} ${r} 0 ${to - from > Math.PI ? 1 : 0} 1 ${p(to)}`, 'none', `stroke="${c}" stroke-width="${w}"`); };
const art = (look, name, body, span = 112, px = 2 * span) => add(look, name, `<svg x="0" y="0" width="${span}" height="${span}" viewBox="${-span / 2} ${-span / 2} ${span} ${span}">${[body].flat(9).join('')}</svg>`, span, px);
const light = shade('#f0f0f0', '#cfcfcf', 'x2="1" y2="1"'), gold = '#dba940';

// Belts: dark blue rubber between light rails. The mod draws the moving belt with a shader.
const tiers = ['#e0ac3c', '#e0423c', '#4f9be0'];
const chevrons = (n, c = tiers[n], k = 1) => range(n + 1, i => { const x = (i - n / 2) * 15; return poly([x - 10, -14 * k, x - 2, -14 * k, x + 9, 0, x - 2, 14 * k, x - 10, 14 * k, x + 1, 0], c, 'none', 0); });
const arrow = (n, k = 1) => poly([-16 * k, -12 * k, 15 * k, 0, -16 * k, 12 * k, -9 * k, 0], tiers[n], 'none', 0);
// Interlocking plates of rubber, four rows to a tile.
const plates = range(4, i => { const y = -48 + i * 28; return line(`M-33 ${y}H-26V${y + 9}H-9V${y}H9V${y + 9}H26V${y}H33`, '#14131b', 3.500); });
const track = n => [box(-48, -60, 96, 130, 0, '#000'), box(-44, -60, 88, 130, 0, '#8a8a8a'), [-1, 1].map(k => box(k * 41 - 3, -60, 6, 130, 0, '#d6d6d6')), box(-37, -60, 74, 130, 0, '#000'), box(-34, -60, 68, 130, 0, '#1f1e2a'), plates, turned(-90, arrow(n))];
for (const n of [0, 1, 2]) art('Belts', 'Belt' + (n + 1), track(n));
shader('Belts', 'RFE_TransitBelt', `#version 450
layout(std430,set=2,binding=2) readonly buffer _Transit { vec4 info[]; };
layout(set=2,binding=0) uniform MaterialUniforms { vec4 _RFETransitTick; } clockData;
layout(location=0) in vec3 local;
layout(location=1) flat in float tier;
layout(location=2) flat in vec4 tint;
layout(location=0) out vec4 outColor;

float stripe(float d, float width, float aa) {
    return 1.-smoothstep(width-aa,width+aa,abs(d));
}

void main() {
    // x runs along the belt, y across it, from -0.5 to 0.5. Above zero, z is the front side below the belt.
    float y = abs(local.y), x = fract(local.x+.5)-.5;
    float aa = max(.002,.55*fwidth(local.x)), across = max(.002,.55*fwidth(local.y));
    if (local.z > 0.) {
        outColor = vec4(mix(vec3(.50),vec3(0.),smoothstep(.55,.85,local.z)),1.)*tint;
        return;
    }
    // The seams of the plates: four rows to a tile, each with two teeth.
    float tooth = step(.082,y)-step(.235,y), row = fract((x-.08*tooth)*4.)-.5;
    float across_seam = stripe(abs(row)*.25-.125,.013,aa);
    float side = min(abs(y-.082),abs(y-.235)), along = fract(x*4.)*.25;
    float seam = max(across_seam,stripe(side,.013,across)*(1.-smoothstep(.08-aa,.08+aa,along)));
    vec3 rubber = mix(vec3(.122,.118,.165),vec3(.080,.076,.106),seam);
    // The arrow of the old belts runs with the rubber. Its tip is at x = .14, the notch is behind.
    float front = .14-x, edge = y-.40*front, notch = (front-.215)*1.9-y;
    float arrow = (1.-smoothstep(-across,across,edge))*(1.-smoothstep(-across,across,notch))*step(0.,front);
    vec3 paint = tier<1.5 ? vec3(.85,.66,.27) : tier<2.5 ? vec3(.88,.28,.29) : vec3(.29,.61,.86);
    rubber = mix(rubber,paint,.9*arrow);
    vec3 rail = mix(vec3(0.),mix(vec3(.54),vec3(.84),stripe(y-.368,.017,across)),stripe(y-.366,.029,across));
    outColor = vec4(mix(rail,rubber,stripe(y,.303,across)),1.)*tint;
}`);
const slot = box(-54, -18, 108, 38, 5, '#5c5c5c', st('#000', 3)) + box(-49, -12, 98, 24, 3, '#101010') + vent(-46, -8, 92, 3, '#2a2a2a', 7, 3);
const stone = box(-54.500, -54.500, 109, 109, 7, '#000') + box(-50.500, -50.500, 101, 101, 4, '#6e6e6e') + box(-50.500, -50.500, 101, 84, 4, '#9a9a9a');
art('Belts', 'Slit', slot);
art('Belts', 'Wall', [stone, turned(-90, [slot, chevrons(0)])]);
art('Belts', 'Overlay', [-1, 1].map(k => box(k * 52 - 3, -56, 6, 112, 0, '#8fd8ff')));
const deep = box(-55, -55, 110, 110, 5, '#24323a', st('#8fd8ff', 5));
art('Belts', 'Tunnel', [deep, `<svg x="-48" y="-56" width="96" height="112" viewBox="-48 -56 96 112">${[track(2)].flat(9).join('')}</svg>`, pull([-51, -52, -51, 52, 51, 52, 51, -52], '#8fd8ff', 5)]);
// The mouth of an underground belt: a dark ramp under a white lid with two arrows.
const ramp = (out, front) => turned(-90, scaled(out ? -1 : 1, 1, front ? [box(-55, -35, 44, 70, 0, shade('#00000000', '#000000d8', 'x2="1" y2="0"')), box(-18, -52, 73, 104, 11, '#000'), box(-13, -47, 63, 94, 7, light), box(-13, -47, 16, 94, 6, '#8a8a8a'), at(27, 0, scaled(out ? -1.300 : 1.300, 1.300, chevrons(1, gold)))]
  : [box(-55, -52, 110, 104, 11, '#000'), box(-50, -47, 100, 94, 7, '#8a8a8a'), box(-56, -36, 98, 72, 0, '#1a1a1a'), range(4, i => box(-54 + i * 13, -34, 6, 68, 1, '#5e5e5e')), [-1, 1].map(k => box(-50, k * 41 - 4, 60, 8, 3, '#d0d0d0'))]));
for (const out of [false, true]) { const n = out ? 'Exit' : 'Entrance'; art('Belts', n + 'Base', ramp(out, false)); art('Belts', n + 'Lid', ramp(out, true)); art('Belts', n, [ramp(out, false), ramp(out, true)]); }
// The splitter: a round table that turns the cargo.
const table = box(-54.500, -53, 109, 108, 22, '#000') + box(-50, -48.500, 100, 99, 18, '#8a8a8a') + box(-50, -48.500, 100, 91, 18, light) + disc(0, 0, 47, '#000') + disc(0, 0, 43.500, '#3c3c3c');
const rotor = disc(0, 0, 43, '#000') + disc(0, 0, 39.500, '#2a2a2a') + range(5, i => box(-35 + i * 15, -25, 10, 50, 3, '#8e8e8e', st('#000', 3)) + box(-32 + i * 15, -21, 2.500, 42, 1, '#cfcfcf')) + [1, -1].map(k => scaled(1, k, poly([-36, 24, 36, 24, 29, 36, 15, 42, -15, 42, -29, 36], '#d6d6d6', '#000', 3.500) + pull([-22, 33, 22, 33], '#8e8e8e', 2.500))).join('');
const socket = out => box(-30, -56, 60, 19, 1, '#2a2a2a') + both(() => box(29, -56, 16, 25, 2, '#000') + (out ? poly([31, -35, 37, -54, 43, -35], gold, 'none', 0) : box(32, -52, 10, 15, 2, '#6fbf6a')));
art('Belts', 'TableBase', table); art('Belts', 'Rotor', rotor); art('Belts', 'Input', socket(false)); art('Belts', 'Output', socket(true));
const splitter = [table, range(4, i => turned(90 * (i + 1), socket(i < 2))), turned(-90, rotor)];
art('Belts', 'Table', splitter); art('Belts', 'TunnelTable', [deep, scaled(.78, .78, splitter)]); art('Belts', 'WallTable', [stone, scaled(.78, .78, splitter)]);

// Arms. The mod does not draw the arm itself, only the box and the sign on its lid, which turns with the intake.
// The boxes of the old pullers: a colored lid, two pale corners and an arrow at the output.
const orange = '#d97a10', bar0 = (x, y, end, w, c) => pull([x, y, x, end], '#000', w + 7) + pull([x, y, x, end], c, w);
const arms = { Arm1: ['#852626', '#373737', '#8a8a8a', '#1b1b1b', '#242424', '#313131'], Arm2: ['#d37200'], ArmSide: ['#9b5a9b'], ArmWall: ['#d7a74a'] };
const bends = { Through: 0, Clockwise: -90, Counter: 90 };
// The intake is at the top. The output strip is at the bottom and turns with the bend.
const signOf = ([lid, face = '#d4d4d4', corner = '#fff', arrow = '#5b5b5b'], turn) => [box(-57, -57, 114, 114, 0, face),
  turn ? scaled(turn < 0 ? 1 : -1, 1, path('M-48 -52H13Q17 -52 17 -48V48Q17 52 13 52H-2A50 50 0 0 1 -52 2V-48Q-52 -52 -48 -52Z', lid) + box(-53, -46, 71, 6, 0, face) + box(-53, -35, 71, 6, 0, face)) : box(-52, -52, 104, 69, 4, lid),
  turned(turn, both(() => poly([25, 23, 52, 23, 52, 38, 38, 52, 25, 52], corner, 'none', 0)) + (face === '#373737' ? '' : [22, 28, 34].map(y => box(-14, y, 28, 2.600, 1, arrow)).join('')) + poly([-14, 38, 14, 38, 0, 53], arrow, 'none', 0))].join('');
for (const [name, look] of Object.entries(arms)) {
  const [, face = '#d4d4d4', , , ledge = '#868686', slot = '#303030'] = look;
  for (const [sign, turn] of Object.entries(bends)) art('Arms', name + sign, signOf(look, turn));
  art('Arms', name, box(-55, -55, 110, 110, 9, '#000') + box(-52, -52, 104, 104, 6, ledge) + box(-44, 44, 88, 8, 2, slot) + box(-52, -52, 104, 90, 5, face) + at(0, -8, scaled(.9, .75, turned(name === 'ArmSide' ? 90 : 180, signOf(look, name === 'ArmSide' ? -90 : 0)))));
}
const slide = bar0(0, 48, -48, 14, '#c4c4c4') + bar0(0, 48, -9.500, 22, '#7c7c7c') + box(-14, -10.500, 28, 9, 2, orange, st('#000', 3));
art('Belts', 'Slide', slide);
layout('Arms', 'arm');
for (const [key, c, pale] of [['Feed', orange, '#ffb84a'], ['Take', '#3a8a2a', '#8fd07a']]) {
  for (const tier of [1, 2]) art('Arms', key + 'Base' + tier, [box(-54, -54, 108, 109, 15, '#000'), box(-49.500, -49.500, 99, 100, 11, '#8a8a8a'), box(-49.500, -49.500, 99, 88, 11, tier === 2 ? '#fafafa' : light), disc(0, -4, 38, '#000'), disc(0, -4, 34.500, '#5a5a5a'), disc(0, -4, 28, '#3a3a3a'), both(() => poly([26, 46, 47, 25, 47, 38, 38, 46], c, '#000', 2.500) + (tier === 2 ? pull([43, -24, 43, -43, 24, -43], '#8fd8ff', 3.500) : ''))]);
  art('Arms', key + 'Hub', disc(0, 0, 26, '#8e8e8e', st()) + [-1, 1].map(i => ring(20.500, i * Math.PI / 2 - .56, i * Math.PI / 2 + .56, c, 5.500)).join('') + disc(0, 0, 15.500, '#2a2a2a', st('#000', 3)) + poly([-11, 7, 0, -10, 11, 7], pale, 'none', 0));
  art('Arms', key + 'Boom', pull([-49, 1, 49, 1], '#000', 27) + pull([-49, 1, 49, 1], '#cfcfcf', 18) + box(-54, -16, 66, 32, 5, '#8e8e8e', st()) + pull([-46, -8, 2, -8], '#c8c8c8', 3) + box(1, -13, 10, 26, 2, c, st('#000', 3)));
  art('Arms', key + 'Grip', box(-39, -8, 78, 16, 4, '#8e8e8e', st()) + box(-34, -4, 68, 5, 2, '#d0d0d0') + disc(0, 0, 12, '#a8a8a8', st('#000', 3.500)) + both(() => poly([27, -26, 41, -26, 46, -16, 46, 16, 41, 26, 27, 26, 27, 17, 33, 13, 33, -13, 27, -17], c, '#000', 3.500) + pull([39, -18, 39, 18], pale, 2.500)));
}

// Sprout puller. The mod lights the strip at the back, 42 units from the middle, and two arcs around the arrow.
const sprout = c => line('M0 16V4Q1 -3 8 -7', c, 5) + path('M0 5C-4 -14 6 -20 21 -19C21 -3 14 4 0 5Z', c) + path('M0 9C-14 9 -21 2 -21 -10C-7 -11 0 -4 0 9Z', c);
const sides = ['east', 'south', 'west', 'north'];
const puller = (dir, on, bright) => { const a = dir * 90, lamp = bright ? '#c8ffa0' : on ? '#8fc46a' : '#5e6e5e';
  return [box(-51, -49, 102, 102, 12, '#000'), box(-46.500, -44.500, 93, 93, 8, '#8a8a8a'), box(-46.500, -44.500, 93, 80, 8, '#e4e4e4'), at(0, -5, scaled(1, .9, turned(a, [box(-46, -42, 74, 84, 7, on ? '#2a8612' : '#2f5a26'), pull([-42, -34, -42, 34], '#000', 10), pull([-42, -34, -42, 34], lamp, 6), poly([31, -14, 31, 14, 45, 0], on ? '#ffb84a' : '#7a7a7a', '#7a7a7a', 1), poly([-46, 0, -46, 0], 'none', 'none', 0)]))), at(-8 * Math.cos(a * Math.PI / 180), -5 - 8 * Math.sin(a * Math.PI / 180), sprout(on ? '#f4f4f4' : '#a8b8a4'))]; };
sides.forEach((side, i) => { art('SproutPuller', 'Growzone_' + side, puller(i, false), 123.2, 256); art('SproutPuller', 'GrowzoneWorking_' + side, puller(i, true), 123.2, 256); });
art('SproutPuller', 'SproutPullerIcon', puller(0, true, true), 112, 256);

// Hopper: a box with a dark window. A field glows in the window while things fly in.
const hopper = (dir, on) => { const [ledge, body] = { north: [box(-46, -56, 92, 22, 8, '#000') + box(-41, -52, 82, 16, 5, '#a8a8a8'), [-54, -44, 108, 98]], south: [box(-46, 32, 92, 23, 8, '#000') + box(-41, 34, 82, 16, 5, '#7a7a7a'), [-54, -54, 108, 98]], east: [box(-55, -46, 26, 92, 8, '#000') + box(-51, -41, 20, 82, 5, '#a8a8a8'), [-44, -54, 99, 108]], west: [box(29, -46, 26, 92, 8, '#000') + box(31, -41, 20, 82, 5, '#a8a8a8'), [-55, -54, 99, 108]] }[dir], [x, y, w, h] = body;
  return [ledge, box(x, y, w, h, 13, '#000'), box(x + 4.500, y + 4.500, w - 9, h - 9, 9, '#7a7a7a'), box(x + 4.500, y + 4.500, w - 9, h - 25, 9, light), box(-35, -31, 70, 56, 8, '#8e8e8e'), box(-31, -27, 62, 48, 6, on ? shade('#5fd0c0', '#1f5a58') : shade('#4a4a4a', '#222')), at(0, -2, pull([-11, -14, -11, 2, -8, 10, 0, 13, 8, 10, 11, 2, 11, -14], '#000', 13) + pull([-11, -12, -11, 2, -8, 10, 0, 13, 8, 10, 11, 2, 11, -12], '#c23a2a', 8) + [-11, 11].map(q => box(q - 4.500, -17, 9, 8, 1, '#ececec')).join(''), { north: 0, east: 90, south: 180, west: 270 }[dir], .85), dir === 'south' ? '' : disc(x + 14, y + h - 11, 2.500, '#c23a2a') + disc(x + 23, y + h - 11, 2.500, '#3fae4a'), vent(x + w - 36, y + h - 14, 24, 2, '#3c3c3c', 5, 2.500)]; };
for (const side of ['north', 'east', 'south', 'west']) art('MagneticHopper', 'vacuum_' + side, hopper(side), 112, 256);
art('MagneticHopper', 'MagneticHopperIcon', hopper('north', true), 112, 256);
const original = source('Modules/Logistics/Hoppers/Graphics/Shaders/Map/RFE_MagneticHopper.frag.glsl'), from = original.indexOf('        float radius = length(local);'), to = original.indexOf('    } else {\n        // A narrow curved front');
if (from < 0 || to < 0) throw Error('The shader of the hopper has changed');
const arcs = 'light = max(1.-smoothstep(2.7,4.5,bar),\n            arc*(.76*(1.-smoothstep(2.,3.6,d))+.24*(1.-smoothstep(2.,8.,d))));';
if (!original.includes(arcs)) throw Error('The shader of the sprout puller has changed');
// The classic sprout puller has only the strip, no arcs.
shader('MagneticHopper', 'RFE_MagneticHopper', original.slice(0, from).replace(arcs, 'light = 1.-smoothstep(2.7,4.5,bar);').replace(/        vec2 q = local-vec2\(3\.,0\.\);\n.*\n.*\n/, '').replace('the flat intake strip and the two arcs in GrowzonePuller.cjs', 'the strip of the sprout puller') + `        // The window of the box, 62 by 48 units. Its frame stays dark.
        vec2 edge = abs(local-vec2(0.,2.300))-vec2(27.,24.);
        float inside = 1.-smoothstep(0.,4.,max(edge.x,edge.y));
        float ring = 1.-smoothstep(1.5,5.,abs(max(edge.x,edge.y)+4.));
        light = inside*(.30+.70*ring);
` + original.slice(to));

// Wagons. The model stays only in the window of the wagon, the shader paints it in the greys of the pack.
shader('WagonParts', 'RFE_Wagon', `#version 450
layout(location = 0) in vec4 tint;
layout(location = 1) in vec3 surface;
layout(location = 0) out vec4 outColor;
void main(){
    vec3 n=normalize(cross(dFdx(surface),dFdy(surface)));
    if(dot(n,vec3(0.,1.,-.33))<0.)n=-n;
    // Flat paint in three steps: the top, the slopes and the sides.
    float light=dot(n,normalize(vec3(-.35,1.,.40)));
    float value=mix(.52,.78,smoothstep(.22,.30,light));
    value=mix(value,1.,smoothstep(.74,.82,light));
    float shade=dot(tint.rgb,vec3(.30,.59,.11));
    // The paint turns to a light grey with a trace of its color, dark parts stay dark, lamps keep their color.
    vec3 color=mix(vec3(.16+.70*smoothstep(.10,.55,shade)),tint.rgb,.14);
    outColor=vec4(mix(color*value,tint.rgb*1.15,tint.a),1.);
}`);
// Flat pictures from above that turn on the road, with thick lines and few details. The cargo lies on the dark bed.
const block = (x, y, w, h, r, c) => box(x - 8, y - 8, w + 16, h + 16, r + 7, '#000') + box(x, y, w, h, r, c);
const tires = (x, w, h, ...ys) => both(() => ys.map(y => box(x, y - h / 2, w, h, 9, '#000') + box(x + w - 13, y - h / 2 + 10, 6, h - 20, 2, '#4c4c4c')).join(''));
const lights = (w, y) => both(() => box(w * .22, y, w * .17, 11, 3, '#fff2b0', st('#000', 5)));
const load = (x, y, w, h, c) => block(x + 8, y + 8, w - 16, h - 16, 3, c) + box(x + w * .42, y + 8, w * .16, h - 16, 0, '#00000040');
// Every part has a color and a height, white is 0.4 of a tile above the road. The shader makes the sides from the heights.
const tall = { tire: .34, hull: .60, bed: .46, cab: .95, box: .82 };
const wagon = ({ w, h, tire: [tx, tw, th, ...ys], cab, bed: [bx, by, bw, bh], rear, color, loads }) => ({
  paint: full => [tires(tx, tw, th, ...ys), block(-w / 2 + 8, -h / 2 + 8, w - 16, h - 16, 14, '#cfcfcf'), box(-w / 2 + 8, -h / 2 + cab - 4, w - 16, 7, 0, '#000'), box(-w / 2 + 20, -h / 2 + 36, w - 40, 14, 5, '#3c4650', st('#000', 6)), lights(w, -h / 2 + 16),
    block(bx, by, bw, bh, 4, '#3c3c3c'), full ? loads.map(l => load(...l)).join('') : '', rear ? block(...rear, 6, color) : ''],
  rise: [both(() => ys.map(y => box(tx - 4, y - th / 2 - 3, tw + 8, th + 6, 9, grey(255 * tall.tire))).join('')), box(-w / 2, -h / 2, w, h, 20, grey(255 * tall.hull)), box(-w / 2, -h / 2, w, cab, 16, grey(255 * tall.cab)),
    box(bx, by, bw, bh, 3, grey(255 * tall.bed)), rear ? box(rear[0] - 8, rear[1] - 8, rear[2] + 16, rear[3] + 16, 8, grey(255 * tall.box)) : ''],
});
const courier = wagon({ w: 140, h: 356, tire: [48, 40, 84, -96, 100], cab: 80, bed: [-42, -88, 84, 124], rear: [-46, 66, 92, 88], color: '#d7a74a', loads: [[-42, -76, 84, 100, '#b88a4a']] });
const caravan = wagon({ w: 140, h: 548, tire: [48, 40, 84, -196, 0, 200], cab: 80, bed: [-42, -184, 84, 312], rear: [-46, 158, 92, 92], color: '#d37200', loads: [[-42, -172, 84, 100, '#b88a4a'], [-42, -20, 84, 100, '#c8c8c8']] });
const platformWagon = wagon({ w: 308, h: 362, tire: [134, 48, 122, -108, 112], cab: 80, bed: [-122, -90, 244, 236], loads: [[-60, -32], [60, -32], [-60, 88], [60, 88]].map(([x, y], i) => [x - 54, y - 54, 108, 108, ['#c8c8c8', '#b88a4a', '#a8806a', '#b88a4a'][i]]) });
const service = at(0, 14, box(-78, -80, 156, 158, 18, '#000') + box(-73, -75, 146, 148, 14, '#8a8a8a') + box(-73, -75, 146, 128, 14, light) + disc(0, -8, 64, '#000') + disc(0, -8, 59, '#4a4a4a') + disc(0, -8, 50, '#7a7a7a') + disc(0, -20, 36, '#000') + disc(0, -20, 31, orange) + disc(0, -20, 20, '#2a2a2a') + disc(0, -20, 12, '#fff2b0') + box(34, -28, 28, 44, 5, '#000') + box(38, -24, 20, 20, 2, orange) + box(38, -2, 20, 14, 2, '#8e8e8e') + box(42, -13, 12, 4, 2, '#2a2a2a') + vent(-60, 60, 34, 2, '#3a3a3a', 6, 3));
for (const [look, body, span, px, scale] of [['Courier', courier, 384, 768, .62], ['Caravan', caravan, 576, 1152, .44], ['Platform', platformWagon, 384, 768, .43]]) {
  layout(look, 'model');
  art(look, look, body.paint(false), span, px); art(look, look + 'Height', [box(-span, -span, 2 * span, 2 * span, 0, '#000'), body.rise], span, px / 2);
  art(look, look + 'Icon', at(0, 0, body.paint(true).flat(9).join(''), 145, scale), 224, 448);
}
art('Service', 'Service', service, 192, 384); art('Service', 'ServiceIcon', at(0, 0, service, 0, 1.080), 192, 448);
