import { makeLine } from 'mint-turn';

import makeWall from './wall';
import parse from './parse';
import raw from './raw';
import makeBend from './bend';

const make = () => {
  const checkpoints = [[[0,-7,0],[0,-25,0]], [[-20,-7,0],[-20,-25,0]], [[20,-7,0],[20,-25,0]]];
  const checkpointSvgs = checkpoints.map(checkpoint => makeLine(...checkpoint));
  checkpointSvgs.forEach(([svg], index) => svg.classList.add('checkpoint'));
  checkpointSvgs[0][0].classList.add('start');
  const walls = parse(raw, [0, 0]);
  const svgs = [...checkpointSvgs, ...walls.map(([svg]) => svg)];
  const lines = walls.map(([, l]) => l).flat();
  return [svgs, lines, checkpoints];
};

export default make;
