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
const gameover = document.querySelector('#gameover');

let state = initialState;
let nextState = state;
let lastUpdate = null;

const cycle = (currentTime) => {
  if (!lastUpdate) lastUpdate = currentTime;
  if (currentTime - lastUpdate > 1000) lastUpdate = currentTime;
  const dt = 1000/60;
  
  while (lastUpdate+dt < currentTime) {
    state = nextState;
    nextState = produce(state, (draft) => update(draft, dt/1000));
    lastUpdate += dt;
  }
  
  render(state, nextState, (currentTime - lastUpdate) / dt);
  if (state.lap > 1) {
    lap.textContent = `Lap ${state.lap - 1}`;
  } else if (state.lap === 1) {
    lap.textContent = 'Complete a lap to qualify';
  }
  if (state.gameOver) gameover.style.display = '';
  
  window.requestAnimationFrame(cycle);
};
window.requestAnimationFrame(cycle);

console.log('beep boop!');
