import Vec2 from 'gl-vec2';
import makeWall from './wall';

const parse = (data, origin) => {
  console.log('parsing');
  const blocks = {};
  for (let y = 0; y < data.length; ++y) {
    for (let x = 0; x < data[y].length; ++x) {
      const char = data[y][x];
      if (char === '.' || char === ' ') continue;
      const min = [x, y];
      const max = [x+1, y+1];
      if (!blocks[char]) {
        blocks[char] = { char, min, max };
      } else {
        Vec2.min(blocks[char].min, blocks[char].min, min);
        Vec2.max(blocks[char].max, blocks[char].max, max);
      }
    }
  }
  console.log(blocks);
  return Object.values(blocks).map(({ char, min, max }) => {
    console.log(char, min, max);
    const center = Vec2.add([], min, max);
    Vec2.scaleAndAdd(center, [0, 0], center, -0.5);
    const bounds = Vec2.subtract([], max, min);
    Vec2.scale(bounds, bounds, 2);
    Vec2.scaleAndAdd(center, origin, center, 4);
    return makeWall(center, bounds);
  });
};

export default parse;
