import Vec2 from 'gl-vec2';
import Mat4 from 'gl-mat4';
import randomColor from 'randomcolor';
import lineCircle from 'line-circle-collision';
import { makeHull, makeTransform } from 'mint-turn';
import { lerp, getLerpFactor } from './lerp';

const makeSvg = () => {
  const hull = makeHull([[-1, -1.25, 0.2], [1, -1.25, 0.2], [-1, 1.25, 0.2], [1, 1.25, 0.2]]);
  hull[0].setAttribute('fill', randomColor({ luminosity: 'dark' }));
  const transform = Mat4.create();
  const svg = makeTransform(hull, transform);
  return [svg, transform];
};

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
  
  const initial = {
    position: initialPosition,
    velocity: Vec2.create(),
    rotation: initialRotation,
    spin: 0,
    stall: 0,
  };
  
  const update = (state, dt, input, lines) => {
    const spinFactor = Math.abs(input.steering) > 0.1 || state.stall > 0 ? 0.4 : 0.99;
    const spinTarget = state.stall <= 0 ? 10 * input.steering : 0;
    state.spin = lerp(state.spin, spinTarget, getLerpFactor(spinFactor, dt));
    state.rotation += state.spin * dt;
    
    if (Vec2.squaredLength(state.velocity) > 0) {
      const alignedSpeed = Math.max(Vec2.rotate([], state.velocity, -state.rotation)[1], -5);
      const alignedVelocity = Vec2.rotate([], [0, alignedSpeed], state.rotation);
      const skidding = Vec2.distance(alignedVelocity, state.velocity) / Vec2.length(state.velocity);
      const traction = getLerpFactor(lerp(0.2, 0.02, skidding), dt*30);
      Vec2.lerp(state.velocity, state.velocity, alignedVelocity, traction);
    }
    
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
      state.stall += Vec2.squaredLength(state.velocity) / 1500;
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
