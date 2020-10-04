import produce from 'immer';
import Vec3 from 'gl-vec3';
import { makeScene } from 'mint-turn';

import makePlayer from './player';
import getInput from './input';
import makeGame from './game';

const [svg, initialState, update, render] = makeGame();
svg.setAttribute('id', 'main');
document.body.prepend(svg);
const lap = document.querySelector('#lap');

let state = initialState;
let nextState = state;
let lastUpdate = null;

const cycle = (currentTime) => {
  if (!lastUpdate) lastUpdate = currentTime;
  const dt = 1000/60;
  
  while (lastUpdate+dt < currentTime) {
    state = nextState;
    nextState = produce(state, (draft) => update(draft, dt/1000));
    lastUpdate += dt;
  }
  
  render(state, nextState, (currentTime - lastUpdate) / dt);
  lap.textContent = `Lap ${state.lap}`;
  
  window.requestAnimationFrame(cycle);
};
window.requestAnimationFrame(cycle);

console.log('beep boop!');
