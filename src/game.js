import Vec2 from 'gl-vec2';
import { makeScene } from 'mint-turn';

import { getLerpFactor } from './lerp';
import getInput from './input';
import makePlayer from './player';
import makeCamera from './camera';
import makeMap from './map';

const make = () => {
  const [playerSvg, playerInitialState, playerUpdate, playerInterpolate] = makePlayer([0, 0]);
  const [mapSvgs, mapLines] = makeMap();
  const [svg, camera, updateSvg] = makeScene(1920, 1080, [playerSvg, ...mapSvgs]);
  const [cameraInitialState, cameraUpdate, cameraInterpolate] = makeCamera(camera, playerInitialState.position);
  
  const initial = {
    player: playerInitialState,
    camera: cameraInitialState,
  };
  
  const update = (state, dt) => {
    const input = getInput();
    playerUpdate(state.player, dt, input, mapLines);
    cameraUpdate(state.camera, dt, state.player.position);
  };
  
  const render = (state, nextState, interpolate) => {
    cameraInterpolate(state.camera, nextState.camera, interpolate);
    playerInterpolate(state.player, nextState.player, interpolate);
    updateSvg();
  };
  
  return [svg, initial, update, render];
};

export default make;
