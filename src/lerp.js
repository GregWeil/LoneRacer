export { default as lerp } from 'lerp';

export const getLerpFactor = (val, dt) => (1 - Math.pow(1 - val, dt));
