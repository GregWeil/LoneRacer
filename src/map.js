import randomColor from 'randomcolor';
import { makeHull } from 'mint-turn';
import Vec2 from 'gl-vec2';

const makePlatform = (center, bounds, height) => {
  const [x, y] = center;
  const [xp, yp] = Vec2.add([], center, bounds);
  const [xm, ym] = Vec2.subtract([], center, bounds);
  const hull = makeHull([[xm,ym,0], [xm,ym,height], [xp,ym,0], [xp,ym,height], [xm,yp,0], [xm,yp,height], [xp,yp,0], [xp,yp,height]], 0.2);
  hull[0].setAttribute('fill', randomColor());
  return hull;
};

const make = () => {
  return [makePlatform([10,0],[5,10],2)];
};

export default make;
