import {
  makeCurve,
  makeGroup,
  makeHull,
  makePath,
  makePolyline,
  makeScene,
} from 'mint-turn';

const [svg, camera, updateSvg] = makeScene(1920, 1080, []);
svg.setAttribute('id', 'main');
document.body.appendChild(svg);

const initialState = {
  x: 0, y: 0, z: 0,
  xVel
}

console.log('beep boop!');
