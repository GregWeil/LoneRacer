import Vec3 from 'gl-vec3';
import Mat4 from 'gl-mat4';
import { makeHull, makeTransform } from 'mint-turn';

const make = () => {
  const pool = Array(64).fill(null).map(() => {
    const obj = makeHull([[0,0,0], [1,1,1]], false);
    obj[0].classList.add('dust');
    const transform = Mat4.create();
    const svg = makeTransform(obj, transform);
    return { svg, transform };
  });
  
  const initial = {
    index: 0,
    particles: pool.map(() => ({ position: Vec3.create(), life: 0, })),
  };
  
  const spawn = (state, position, velocity) => {
    state.particles[state.index] = { position, life: 1 };
    state.index = (state.index + 1) % pool.length;
  };
  
  const update = (state, dt) => {
    for (let i = 0; i < state.particles.length; ++i) {
      state.particles[i].life -= dt;
    }
  };
  
  const interpolate = (state, nextState, factor) => {
    for (let i = 0; i < pool.length; ++i) {
      if (state.particles[i].life > 0) {
        const position = Vec3.lerp(state.particles[i].position, nextState.particles[i].position, factor);
        Mat4.fromTranslation(pool[i].transform, position);
      } else {
        Mat4.fromTranslation(pool[i].transform, [NaN, NaN, NaN]);
      }
    }
  };
  
  const svgs = pool.map(({ svg }) => svg);
  return [svgs, initial, update, interpolate, spawn];
};

export default make;