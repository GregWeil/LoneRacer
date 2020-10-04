import { makeScene } from 'mint-turn';

import getInput from './input';
import makePlayer from './player';
import makeMap from './map';

const make = () => {
  const [playerSvg, playerInitialState, playerUpdate, playerInterpolate] = makePlayer([0, 0]);
  const mapSvgs = makeMap();
  const [svg, camera, updateSvg] = makeScene(1920, 1080, [playerSvg, ...mapSvgs]);
  
  camera.position = [0, 0, 100];
  camera.lookAt([0, 0, 0]);
  
  const initial = {
    player: playerInitialState,
  };
  
  const update = (state, dt) => {
    const input = getInput();
    playerUpdate(state.player, dt, input);
  };
  
  const render = (state, nextState, interpolate) => {
    playerInterpolate(state.player, nextState.player, interpolate);
    updateSvg();
  };
  
  return [svg, initial, update, render];
};

export default make;
