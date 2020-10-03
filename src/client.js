import Vec3 from 'gl-vec3';
import {
  makeCurve,
  makeGroup,
  makeHull,
  makePath,
  makePolyline,
  makeScene,
} from 'mint-turn';

import makePlayer from './player';

const [playerSvg, playerInitialState, playerUpdate, playerInterpolate] = makePlayer([0, 0]);

const [svg, camera, updateSvg] = makeScene(1920, 1080, [playerSvg]);
svg.setAttribute('id', 'main');
document.body.appendChild(svg);

Vec3.copy(camera.position, [0, 10, 0]);

console.log('beep boop!');
