import Vec2 from 'gl-vec2';
import Mat4 from 'gl-mat4';
import randomColor from 'randomcolor';
import lineCircle from 'line-circle-collision';
import { makeHull, makeTransform } from 'mint-turn';

import makeAudio from './audio';
import { lerp, getLerpFactor } from './lerp';
import makeSvg from './car';

const collide = (state, lines) => {
  let collision = Vec2.create();
  for (const [a, b] of lines) {
    if (lineCircle(a, b, state.position, 1, collision)) {
      return collision;
    }
  }
  return null;
};

const make = (initialPosition, initialRotation) => {
  const [svg, transform] = makeSvg();
  const [updateEngineAudio, updateSkidAudio] = makeAudio();
  
  const initial = {
    boost: 0,
    position: initialPosition,
    velocity: Vec2.create(),
    rotation: initialRotation,
    spin: 0,
    stall: 0,
    particleAccumulator: 0,
  };
  
  const update = (state, dt, input, lines, spawnParticle) => {
    const spinFactor = Math.abs(input.steering) > 0.1 || state.stall > 0 ? 0.5 : 1-(0.01/(1+state.boost/10));
    const spinTarget = state.stall <= 0 ? 10 * (1+state.boost/10) * input.steering : 0;
    state.spin = lerp(state.spin, spinTarget, getLerpFactor(spinFactor, dt));
    state.rotation += state.spin * dt;
    
    let skidAudio = 0;
    if (Vec2.squaredLength(state.velocity) > 0) {
      const alignedSpeed = Math.max(Vec2.rotate([], state.velocity, -state.rotation)[1], -5);
      const alignedVelocity = Vec2.rotate([], [0, alignedSpeed], state.rotation);
      const skidding = Vec2.distance(alignedVelocity, state.velocity) / Vec2.length(state.velocity);
      if (skidding > 0.3) {
        state.particleAccumulator += 100 * skidding * dt;
        while (state.particleAccumulator > 1) {
          spawnParticle([...state.position, 0], [...state.velocity, 0]);
          state.particleAccumulator -= 1;
        }
        skidAudio = Math.sqrt(skidding);
      }
      const traction = getLerpFactor(lerp((1+state.boost/10)*0.2, 0.02, skidding), dt*30);
      Vec2.lerp(state.velocity, state.velocity, alignedVelocity, traction);
    }
    updateSkidAudio(skidAudio * Vec2.length(state.velocity));
    
    updateEngineAudio(input.acceleration ? Vec2.length(state.velocity) : 0);
    if (state.stall <= 0) {
      const accel = Vec2.rotate([], [0, input.acceleration], state.rotation);
      Vec2.scaleAndAdd(state.velocity, state.velocity, accel, 25 * dt);
    }
    Vec2.scale(state.velocity, state.velocity, 1-getLerpFactor(0.3, dt));
    
    const positionLast = Vec2.clone(state.position);
    Vec2.scaleAndAdd(state.position, state.position, state.velocity, dt);
    
    state.stall -= dt;
    const hit = collide(state, lines);
    if (hit) {
      state.stall = Math.max(state.stall, 0);
      state.stall += Vec2.squaredLength(state.velocity) / 5000;
      Vec2.copy(state.position, positionLast);
      Vec2.scale(state.velocity, state.velocity, -0.2);
      Vec2.subtract(hit, state.position, hit);
      Vec2.normalize(hit, hit);
      Vec2.scaleAndAdd(state.velocity, state.velocity, hit, 10);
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
