import Vec2 from 'gl-vec2';
import collide from 'line-circle-collision';
import { makeScene } from 'mint-turn';

import { getLerpFactor } from './lerp';
import getInput from './input';
import makeMap from './map/index';
import makePlayer from './player';
import makeCamera from './camera';
import makeGhost from './ghost';
import makeParticleSystem from './particle';

const make = () => {
  const [mapSvgs, mapLines, mapCheckpoints] = makeMap();
  const [playerSvg, playerInitialState, playerUpdate, playerInterpolate] = makePlayer([-150, -15], Math.PI/2);
  const [ghostSvg, ghostInitialState, ghostUpdate, ghostInterpolate] = makeGhost();
  const ghosts = Array(4).fill(null).map(() => makeGhost());
  const ghostSvgs = ghosts.map(([ghostSvg]) => ghostSvg);
  const [particleSvgs, particleInitialState, particleUpdate, particleInterpolate, spawnParticle] = makeParticleSystem();
  const [svg, camera, updateSvg] = makeScene(1920, 1080, [playerSvg, ...ghostSvgs, ...particleSvgs, ...mapSvgs]);
  const [cameraInitialState, cameraUpdate, cameraInterpolate] = makeCamera(camera, playerInitialState.position);
  
  const testCheckpoint = (position, index) => {
    index = (index % mapCheckpoints.length) + mapCheckpoints.length;
    const checkpoint = mapCheckpoints[index % mapCheckpoints.length];
    return collide(...checkpoint, position, 1);
  };
  
  const initial = {
    player: playerInitialState,
    ghosts: ghosts.map(([, ghostInitialState]) => ghostInitialState),
    ghostIndex: 0,
    particle: particleInitialState,
    camera: cameraInitialState,
    checkpoint: -1,
    lap: 0,
    lapTime: 0,
    history: [],
    time: 0,
    gameOver: false,
  };
  
  const update = (state, dt) => {
    const input = state.gameOver ? { acceleration: 0, steering: 0 } : getInput();
    playerUpdate(state.player, dt, input, mapLines, (...args) => spawnParticle(state.particle, ...args));
    for (let i = 0; i < ghosts.length; ++i) {
      const [,, ghostUpdate] = ghosts[i];
      ghostUpdate(state.ghosts[i], dt);
    }
    particleUpdate(state.particle, dt);
    cameraUpdate(state.camera, dt, state.player.position);
    
    const historyState = [state.time, ...state.player.position, state.player.rotation]
    if (!state.gameOver) state.history.push(historyState);
    if (state.ghosts[state.ghostIndex].history.length && state.time-state.lapTime < 1) {
      state.ghosts[state.ghostIndex].history.push(historyState);
    }
    state.time += dt;
    
    const lastCheckpoint = state.checkpoint;
    if (testCheckpoint(state.player.position, state.checkpoint + 1)) {
      state.checkpoint += 1;
    } else if (testCheckpoint(state.player.position, state.checkpoint - 1)) {
      state.checkpoint -= 1;
    }
    if (state.checkpoint/mapCheckpoints.length >= state.lap) {
      for (let i = 0; i < state.ghosts.length; ++i) {
        const ghostState = state.ghosts[i];
        if (ghostState.history.length && state.ghost.time > state.ghost.endTime) {
          state.gameOver = true;
        }
      }
      if (!state.gameOver) {
        if (state.lap > 0) {
          state.ghostIndex += 1;
          state.ghosts[state.ghostIndex].history = state.history;
          state.ghosts[state.ghostIndex].startTime = state.lapTime;
          state.ghosts[state.ghostIndex].endTime = state.time;
        }
        for (let i = 0; i < state.ghosts.length; ++i) {
          state.ghosts[i].time = state.ghosts[i].startTime;
          state.ghosts[i].index = 0;
        }
        state.history = state.history.slice(-1);
        state.lap += 1;
        state.lapTime = state.time;
      }
    }
    state.player.boost = state.lap;
  };
  
  const render = (state, nextState, interpolate) => {
    cameraInterpolate(state.camera, nextState.camera, interpolate);
    playerInterpolate(state.player, nextState.player, interpolate);
    for (let i = 0; i < ghosts.length; ++i) {
      const [,,, ghostInterpolate] = ghosts[i];
      ghostInterpolate(state.ghosts[i], nextState.ghosts[i], interpolate);
    }
    particleInterpolate(state.particle, nextState.particle, interpolate);
    updateSvg();
  };
  
  return [svg, initial, update, render];
};

export default make;
