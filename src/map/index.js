import { makeLine } from 'mint-turn';

import makeWall from './wall';

const make = () => {
  const checkpoints = [[[0,-7,0],[0,-25,0]], [[-20,-7,0],[-20,-25,0]], [[20,-7,0],[20,-25,0]]];
  const checkpointSvgs = [checkpoints[0]].map(checkpoint => makeLine(...checkpoint));
  checkpointSvgs.forEach(([svg], index) => svg.classList.add('checkpoint'));
  checkpointSvgs[0][0].classList.add('start');
  const walls = [
    makeWall([50,0],[5,25]),
    makeWall([-50,0],[5,25]),
    //makeWall([0,30],[45,5]),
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
