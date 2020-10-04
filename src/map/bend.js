import Vec2 from 'gl-vec2';
import makeWall from './wall';

const make = (origin) => {
  const walls = [
    [[0, 25], [50, 5]],
    [[0, -25], [50, 5]],
    [[0, 10], [2, 10]],
    [[25, -10], [2, 10]],
    [[-25, -10], [2, 10]],
  ];
  walls.forEach(([center, bounds]) => {
    Vec2.add(center, center, origin);
  });
  return walls.map(([center, bounds]) => makeWall(center, bounds));
};

export default make;
