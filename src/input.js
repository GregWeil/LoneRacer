import { Keyboard, or } from 'contro';

const keyboard = new Keyboard();

const forward = or(keyboard.key('Up'), keyboard.key('W'));
const left = or(keyboard.key('Left'), keyboard.key('A'));
const right = or(keyboard.key('Right'), keyboard.key('D'));

const getInput = () => {
  const acceleration = forward.query();
  let steering = 0;
  if (left.query()) steering -= 1;
  if (right.query()) steering += 1;
  return { acceleration, steering };
};

export default getInput;
