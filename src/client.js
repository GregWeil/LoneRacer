import produce from 'immer';
import Vec3 from 'gl-vec3';
import { makeScene } from 'mint-turn';

import makePlayer from './player';
import getInput from './input';
import makeGame from './game';

const [svg, initialState, update, render] = makeGame();
svg.setAttribute('id', 'main');
document.body.appendChild(svg);

let state = initialState;
let nextState = state;
let lastUpdate = null;

const cycle = (currentTime) => {
  if (!lastUpdate) lastUpdate = currentTime;
  const dt = 1000/120;
  
  while (lastUpdate+dt < currentTime) {
    state = nextState;
    nextState = produce(state, (draft) => update(draft, dt/1000));
    lastUpdate += dt;
  }
  
  render(state, nextState, (currentTime - lastUpdate) / dt);
  
  window.requestAnimationFrame(cycle);
};
window.requestAnimationFrame(cycle);

console.log('beep boop!');
