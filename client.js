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

console.log('beep boop!');
