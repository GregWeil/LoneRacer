import randomColor from 'randomcolor';
import { makeCurve, makeHull, makeLine, makeGroup } from 'mint-turn';
import Vec2 from 'gl-vec2';

const height = 5;

const makeWall = (center, bounds) => {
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

const make = () => {
  const checkpoints = [[[0,-7,0],[0,-25,0]], [[-20,-7,0],[-20,-25,0]], [[20,-7,0],[20,-25,0]]];
  const checkpointSvgs = [checkpoints[0]].map(checkpoint => makeLine(...checkpoint));
  checkpointSvgs.forEach(([svg], index) => svg.classList.add('checkpoint'));
  checkpointSvgs[0][0].classList.add('start');
  const walls = [
    makeWall([50,0],[5,25]),
    makeWall([-50,0],[5,25]),
    makeWall([0,30],[45,5]),
    makeWall([0,-30],[45,5]),
    makeWall([50,30],[5,5]),
    makeWall([-50,30],[5,5]),
    makeWall([50,-30],[5,5]),
    makeWall([-50,-30],[5,5]),
    makeWall([0,-5],[20,2]),
  ];
  const svgs = [...checkpointSvgs, ...walls.map(([svg]) => svg)];
  const lines = walls.map(([, l]) => l).flat();
  return [svgs, lines, checkpoints];
};

export default make;
