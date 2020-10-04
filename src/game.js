import { makeScene } from 'mint-turn';

import makePlayer from './player';

const make = () => {
  const [playerSvg, playerInitialState, playerUpdate, playerInterpolate] = makePlayer([0, 0]);
  const [svg, camera, updateSvg] = makeScene(1920, 1080, [playerSvg]);
}