import Vec2 from 'gl-vec2';
import Mat4 from 'gl-mat4';

import { lerp } from './lerp';
import makeSvg from './car';

const make = () => {
  const [svg, transform] = makeSvg();
  svg[0].classList.add('ghost');
  
  const initial = {
    position: Vec2.create(),
    rotation: 0,
    history: [[0,0,0,0],[1,1,1,1]],
    time: 0,
    index: 0,
  };
  
  const update = (state, dt) => {
    state.time += dt;
    while (state.index+1 < state.history.length) {
      const [time] = state.history[state.index+1];
      if (time < state.time)
    }
    
    if (state.index+1 < state.history.length) {
      
    } else {
      const [, x, y, r] = state.history[state.index];
      state.position = [x, y];
      state.rotation = r;
    }
  };
  
  const interpolate = (state, nextState, factor) => {
    const position = Vec2.lerp([], state.position, nextState.position, factor);
    const rotation = lerp(state.rotation, nextState.rotation, factor);
    Mat4.fromZRotation(transform, rotation);
    Mat4.fromTranslation(transform, [...position, 0]);
    Mat4.rotateZ(transform, transform, rotation);
  };
  
  return [svg, initial, update, interpolate];
};

export default make;
