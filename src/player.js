import Vec2 from 'gl-vec2';
import Mat4 from 'gl-mat4';
import lerp from 'lerp';
import { makeHull, makeTransform } from 'mint-turn';

const makeSvg = () => {
  const group = makeHull([[-1, -1, 0], [1, -1, 0], [-1, 1, 0], [1, 1, 0]]);
  const transform = Mat4.create();
  const svg = makeTransform(group, transform);
  return [svg, transform];
};

const make = (initialPosition) => {
  const [svg, transform] = makeSvg();
  
  const initial = {
    position: initialPosition,
    velocity: Vec2.create(),
    rotation: 0,
  };
  
  const update = (state, dt, input) => {
    state.rotation += 5 * input.steering * dt;
    const accel = Vec2.rotate([], [0, input.acceleration], state.rotation);
    Vec2.scaleAndAdd(state.velocity, state.velocity, accel, 10*dt);
    Vec2.scaleAndAdd(state.position, state.position, state.velocity, dt);
  };
  
  const interpolate = (state, nextState, factor) => {
    const position = Vec2.lerp([], state.position, nextState.position, factor);
    const rotation = lerp(state.rotation, nextState.rotation, factor);
    Mat4.fromZRotation(transform, rotation);
    Mat4.translate(transform, transform, [...position, 0]);
  };
  
  return [svg, initial, update, interpolate];
};

export default make;
