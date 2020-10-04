import randomColor from 'randomcolor';
import { makeCurve, makeHull, makeGroup } from 'mint-turn';
import Vec2 from 'gl-vec2';

const height = 5;

const make = (center, bounds) => {
  const [x, y] = center;
  const [xp, yp] = Vec2.add([], center, bounds);
  const [xm, ym] = Vec2.subtract([], center, bounds);
  const hull = makeHull([[xm,ym,0], [xm,ym,height], [xp,ym,0], [xp,ym,height], [xm,yp,0], [xm,yp,height], [xp,yp,0], [xp,yp,height]], 0.2);
  hull[0].setAttribute('fill', randomColor({ luminosity: 'dark' }));
  const top = makeCurve([[xm,ym,height], [xp,ym,height], [xp,yp,height], [xm,yp,height]], true, 0.2);
  top[0].classList.add('shine');
  const group = makeGroup([...center, 0], [hull, top]);
  const lines = [[[xm,ym],[xp,ym]], [[xm,ym],[xm,yp]], [[xp,yp],[xp,ym]], [[xp,yp],[xm,yp]]];
  return [group, lines];
};

export default make;
