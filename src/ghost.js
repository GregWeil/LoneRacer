import Vec2 from 'gl-vec2';
import Mat4 from 'gl-mat4';

import { lerp, unlerp } from './lerp';
import makeSvg from './car';

const make = () => {
  const [svg, transform] = makeSvg();
  svg[0].classList.add('ghost');
  
  const initial = {
    position: Vec2.create(),
    rotation: 0,
    history: [],
    startTime: 0,
    endTime: 0,
    time: 0,
    index: 0,
  };
  
  const update = (state, dt) => {
    const decay = 1 - Math.min(Math.max((state.time - state.endTime) / 0.3, 0), 1);
    state.time += 0.95 * decay * dt;
    while (state.index+1 < state.history.length) {
      const [time] = state.history[state.index+1];
      if (time > state.time) break;
      state.index += 1;
    }
    if (state.index+1 < state.history.length) {
      const [at, ax, ay, ar] = state.history[state.index];
      const [bt, bx, by, br] = state.history[state.index+1];
      const factor = unlerp(at, bt, state.time);
      state.position = [lerp(ax, bx, factor), lerp(ay, by, factor)];
      state.rotation = lerp(ar, br, factor);
    } else if (state.history.length) {
      const [, x, y, r] = state.history[state.index];
      state.position = [x, y];
      state.rotation = r;
    } else {
      state.position = [NaN, NaN];
      state.rotation = NaN;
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
