import Mat4 from 'gl-mat4';
import randomColor from 'randomcolor';
import { makeHull, makeTransform } from 'mint-turn';

const make = () => {
  const hull = makeHull([[-1, -1.25, 0.2], [1, -1.25, 0.2], [-1, 1.25, 0.2], [1, 1.25, 0.2]]);
  hull[0].setAttribute('fill', randomColor({ luminosity: 'dark' }));
  const transform = Mat4.create();
  const svg = makeTransform(hull, transform);
  return [svg, transform];
};

export default make;
