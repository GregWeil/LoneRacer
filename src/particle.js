import Vec3 from 'gl-vec3';
import Mat4 from 'gl-mat4';
import { makeHull, makeTransform } from 'mint-turn';

const make = () => {
  const scale = 0.8;
  const pool = Array(64).fill(null).map(() => {
    const obj = makeHull([Vec3.random([], scale), Vec3.random([], scale), Vec3.random([], scale), Vec3.random([], scale)]);
    obj[0].classList.add('dust');
    const transform = Mat4.create();
    const svg = makeTransform(obj, transform);
    return { svg, transform };
  });
  
  const initial = {
    index: 0,
    particles: pool.map(() => ({ position: Vec3.create(), velocity: Vec3.create(), life: 0, })),
  };
  
  const spawn = (state, position, velocity) => {
    state.particles[state.index] = { position, velocity: Vec3.random([], 2), life: 0.5 };
    state.index = (state.index + 1) % pool.length;
  };
  
  const update = (state, dt) => {
    for (let i = 0; i < state.particles.length; ++i) {
      const particle = state.particles[i];
      Vec3.scaleAndAdd(particle.position, particle.position, particle.velocity, dt);
      particle.life -= dt;
    }
  };
  
  const interpolate = (state, nextState, factor) => {
    for (let i = 0; i < pool.length; ++i) {
      if (state.particles[i].life > 0) {
        const position = Vec3.lerp(Vec3.create(), state.particles[i].position, nextState.particles[i].position, factor);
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
