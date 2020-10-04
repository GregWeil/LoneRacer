import Vec3 from 'gl-vec3';
import Mat4 from 'gl-mat4';
import { makeHull, makeTransform } from 'mint-turn';

const make = () => {
  const svgs = [];
  
  const initial = [];
  
  const spawn = (state, position) => {
    const hull = makeHull([Vec3.random([]), Vec3.random([]), Vec3.random([]), Vec3.random([])]);
    hull[0].classList.add('dust');
    const transform = Mat4.fromTranslation([], position);
    const svg = makeTransform(hull, transform);
    state.push({ position, svg, transform, life: 1 });
  };
  
  const update = (state, dt) => {
    for (let i = 0; i < state.length; ++i) {
      state[i].life -= dt;
      if (state[i].life < 0) {
        state.splice(i, 1);
        i -= 1;
      }
    }
  };
  
  const interpolate = (state, nextState, factor) => {
    svgs.length = 0;
    svgs.push(...nextState.map(({ svg }) => svg));
  };
  
  return [svgs, initial, update, interpolate, spawn];
};

export default make;