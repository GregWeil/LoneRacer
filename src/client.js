import produce from 'immer';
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
import getInput from './input';

const [playerSvg, playerInitialState, playerUpdate, playerInterpolate] = makePlayer([0, 0]);

const [svg, camera, updateSvg] = makeScene(1920, 1080, [playerSvg]);
svg.setAttribute('id', 'main');
document.body.appendChild(svg);

Vec3.copy(camera.position, [0, 0, 100]);
camera.lookAt([0, 0, 0]);

const state = { player: playerInitialState };
const nextState = state;
let lastUpdate = null;

const update = (state, dt) => {
  const input = getInput();
  playerUpdate(state.player, dt, input);
};

const cycle = (currentTime) => {
  if (!lastUpdate) lastUpdate = currentTime;
  const dt = 1000/60;
  
  while (lastUpdate+dt < currentTime) {
    state = nextState;
    nextState = produce(state, (draft) => update(draft, dt/1000));
    lastUpdate += dt;
  }
  
  const interpolate = (currentTime - lastUpdate) / dt;
  playerInterpolate(state.player, nextState.player, interpolate);
  updateSvg();
  
  window.requestAnimationFrame(cycle);
};
window.requestAnimationFrame(cycle);

console.log('beep boop!');
