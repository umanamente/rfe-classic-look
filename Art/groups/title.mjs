// The icon of the pack in the game and on the website: a light cabinet with two gears.
import { add, at, box, gear, shade } from '../lib.mjs';

const cog = (r, hole, color) => gear(r, hole, 8, color, ' stroke="#000" stroke-width="10" stroke-linejoin="round" paint-order="stroke"');
add('', 'ModIcon', [box(8, 8, 240, 240, 46, '#000'), box(24, 24, 208, 208, 32, '#8a8a8a'), box(24, 24, 208, 166, 32, shade('#fff', '#d4d4d4', 'x2="1" y2="1"')),
  at(108, 96, cog(62, 24, '#e07d10')), at(178, 156, cog(42, 15, '#4a4a4a'), 22.5)], 256, 128, '.', 'About');
