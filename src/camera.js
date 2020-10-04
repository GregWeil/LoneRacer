import Vec2 from 'gl-vec2';
import { getLerpFactor } from './lerp';

const make = (camera, initialPosition) => {
  const initial = {
    position: initialPosition,
  };
  
  const update = (state, dt, target) => {
    Vec2.lerp(state.position, state.position, target, getLerpFactor(0.1, dt*30));
  };
  
  const interpolate = (state, nextState, factor) => {
    const position = Vec2.lerp([], state.position, nextState.position, factor);
    camera.up = [0, 1, 0];
    camera.position = [...position, 100];
    camera.lookAt([...position, 0]);
  };
  
  return [initial, update, interpolate];
};

export default make;
