import Vec2 from 'gl-vec2';
import Mat4 from 'gl-mat4';
import randomColor from 'randomcolor';
import { checkIntersection } from 'line-intersect';
import { makeHull, makeTransform } from 'mint-turn';
import { lerp, getLerpFactor } from './lerp';

const makeSvg = () => {
  const hull = makeHull([[-1, -1.25, 0], [1, -1.25, 0], [-1, 1.25, 0], [1, 1.25, 0]]);
  hull[0].setAttribute('fill', randomColor({ luminosity: 'dark' }));
  const transform = Mat4.create();
  const svg = makeTransform(hull, transform);
  return [svg, transform];
};

const collide = (state, lines) => {
  const radius = 1.25;
  const transform = (point) => {
    Vec2.rotate(point, point, state.rotation);
    Vec2.add(point, point, state.position);
    return point;
  };
  const front = transform([0, 1.25]);
  const back = transform([0, -1.25]);
  const left = transform([1, 0]);
  const right = transform([-1, 0]);
  for (const [a, b] of lines) {
    const collision = checkIntersection(...front, ...back, ...a, ...b);
    if (collision.type === 'intersecting') {
      const point = [collision.point.x, collision.point.y];
      Vec2.subtract(point, state.position, point);
      const length = Vec2.length(point);
      Vec2.scaleAndAdd(state.position, state.position, point, (radius-length)/length);
    }
    const collision2 = checkIntersection(...left, ...right, ...a, ...b);
    if (collision2.type === 'intersecting') {
      const point = [collision2.point.x, collision2.point.y];
      Vec2.subtract(point, state.position, point);
      const length = Vec2.length(point);
      Vec2.scaleAndAdd(state.position, state.position, point, (radius-length)/length);
    }
  }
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
    collide(state, lines);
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
