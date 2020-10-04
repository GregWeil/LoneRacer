export { default as lerp } from 'lerp';

export const unlerp = (a, b, val) => (val - a) / (b - a);

export const getLerpFactor = (val, dt) => (1 - Math.pow(1 - val, dt));
