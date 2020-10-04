import Vec2 from 'gl-vec2';
import Mat4 from 'gl-mat4';
import randomColor from 'randomcolor';
import collide from 'line-circle-collision';
import { makeHull, makeTransform } from 'mint-turn';
import { lerp, getLerpFactor } from './lerp';

const makeSvg = () => {
  const hull = makeHull([[-1, -1.25, 0], [1, -1.25, 0], [-1, 1.25, 0], [1, 1.25, 0]]);
  hull[0].setAttribute('fill', randomColor({ luminosity: 'dark' }));
  const transform = Mat4.create();
  const svg = makeTransform(hull, transform);
  return [svg, transform];
};

const make = (initialPosition) => {
  const [svg, transform] = makeSvg();
  
  const initial = {
    position: initialPosition,
    velocity: Vec2.create(),
    rotation: 0,
    spin: 0,
  };
  
  const update = (state, dt, input, lines) => {
    const spinFactor = Math.abs(input.steering) > 0.1 ? 0.4 : 0.99;
    state.spin = lerp(state.spin, 10 * input.steering, getLerpFactor(spinFactor, dt));
    state.rotation += state.spin * dt;
    
    if (Vec2.squaredLength(state.velocity) > 0) {
      const alignedSpeed = Vec2.rotate([], state.velocity, -state.rotation)[1];
      const alignedVelocity = Vec2.rotate([], [0, Math.max(alignedSpeed, 0)], state.rotation);
      const skidding = Vec2.distance(alignedVelocity, state.velocity) / Vec2.length(state.velocity);
      const traction = getLerpFactor(lerp(0.2, 0.01, skidding), dt*30);
      Vec2.lerp(state.velocity, state.velocity, alignedVelocity, traction);
    }
    
    const accel = Vec2.rotate([], [0, input.acceleration], state.rotation);
    Vec2.scaleAndAdd(state.velocity, state.velocity, accel, 25 * dt);
    Vec2.scale(state.velocity, state.velocity, 1-getLerpFactor(0.3, dt));
    
    Vec2.scaleAndAdd(state.position, state.position, state.velocity, dt);
    
    const radius = 1.25;
    const push = Vec2.create();
    let pushCount = 0;
    const nearest = Vec2.create();
    for (const [a, b] of lines) {
      if (collide(a, b, state.position, radius, nearest)) {
        const offset = Vec2.subtract([], state.position, nearest);
        const length = Vec2.length(offset);
        Vec2.scaleAndAdd(push, push, offset, (radius-length)/length);
        pushCount += 1;
      }
    }
    if (pushCount > 0) {
      Vec2.scaleAndAdd(state.position, state.position, push, 1 / pushCount);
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
