import Vec2 from 'gl-vec2';
import collide from 'line-circle-collision';
import { makeScene } from 'mint-turn';

import { getLerpFactor } from './lerp';
import getInput from './input';
import makePlayer from './player';
import makeCamera from './camera';
import makeMap from './map';

const make = () => {
  const [playerSvg, playerInitialState, playerUpdate, playerInterpolate] = makePlayer([0, -15], Math.PI/2);
  const [mapSvgs, mapLines, mapCheckpoints] = makeMap();
  const [svg, camera, updateSvg] = makeScene(1920, 1080, [playerSvg, ...mapSvgs]);
  const [cameraInitialState, cameraUpdate, cameraInterpolate] = makeCamera(camera, playerInitialState.position);
  
  const getCheckpoint = (index) => {
    index = (index % mapCheckpoints.length) + mapCheckpoints.length;
    return mapCheckpoints[index % mapCheckpoints.length];
  };
  
  const initial = {
    player: playerInitialState,
    camera: cameraInitialState,
    checkpoint: 0,
  };
  
  const update = (state, dt) => {
    const input = getInput();
    playerUpdate(state.player, dt, input, mapLines);
    cameraUpdate(state.camera, dt, state.player.position);
    
    if (collide(...getCheckpoint(state.checkpoint + 1), state.player.position, 1)) {
      state.checkpoint += 1;
    } else if ()
    const nextCheckpoint = ;
    const prevCheckpoint = getCheckpoint(state.checkpoint - 1);
  };
  
  const render = (state, nextState, interpolate) => {
    cameraInterpolate(state.camera, nextState.camera, interpolate);
    playerInterpolate(state.player, nextState.player, interpolate);
    updateSvg();
  };
  
  return [svg, initial, update, render];
};

export default make;
