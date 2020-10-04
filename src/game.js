import Vec2 from 'gl-vec2';
import { makeScene } from 'mint-turn';

import { getLerpFactor } from './lerp';
import getInput from './input';
import makePlayer from './player';
import makeMap from './map';

const make = () => {
  const [playerSvg, playerInitialState, playerUpdate, playerInterpolate] = makePlayer([0, 0]);
  const [mapSvgs, mapLines] = makeMap();
  const [svg, camera, updateSvg] = makeScene(1920, 1080, [playerSvg, ...mapSvgs]);
  
  const initial = {
    player: playerInitialState,
    camera: playerInitialState.position,
  };
  
  const update = (state, dt) => {
    const input = getInput();
    playerUpdate(state.player, dt, input, mapLines);
    Vec2.lerp(state.camera, state.camera, state.player.position, getLerpFactor(0.1, dt*30));
  };
  
  const render = (state, nextState, interpolate) => {
    const cameraPosition = Vec2.lerp([], state.camera, nextState.camera, interpolate);
    camera.up = [0, 1, 0];
    camera.position = [...cameraPosition, 100];
    camera.lookAt([...cameraPosition, 0]);
    playerInterpolate(state.player, nextState.player, interpolate);
    updateSvg();
  };
  
  return [svg, initial, update, render];
};

export default make;
