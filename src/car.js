import Mat4 from 'gl-mat4';
import randomColor from 'randomcolor';
import { makeCurve, makeHull, makeGroup, makeTransform } from 'mint-turn';

const make = () => {
  const hull = makeHull([[-1, -1.25, 0.2], [1, -1.25, 0.2], [-1, 1.25, 0.2], [1, 1.25, 0.2]]);
  hull[0].setAttribute('fill', randomColor({ luminosity: 'dark' }));
  const shine = makeCurve([[-0.7, 0, 0.4], [0.7, 0, 0.4], [0.7, 0.8, 0.3], [-0.7, 0.8, 0.3]], true, 0.4);
  shine[0].classList.add('shine');
  const group = makeGroup([0, 0, 1], [hull, shine]);
  const transform = Mat4.create();
  const svg = makeTransform(group, transform);
  return [svg, transform];
};

export default make;
