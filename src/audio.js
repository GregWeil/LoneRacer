import { lerp } from './lerp';

const make = () => {
  const context = new AudioContext();
  
  const engineGain = context.createGain();
  engineGain.connect(context.destination);
  engineGain.gain.value = 0;
  const engineSaw = context.createOscillator();
  engineSaw.connect(engineGain);
  engineSaw.type = 'sawtooth';
  engineSaw.frequency.value = 40;
  engineSaw.start();
  const updateEngine = (power) => {
    engineSaw.frequency.value = lerp(40, 50, Math.sqrt(power)/2);
    const gain = 0.002 * power;
    const delay = gain > engineGain.gain.value ? 0.05 : 0.3;
    engineGain.gain.linearRampToValueAtTime(gain, context.currentTime + delay);
  };
  
  const skidGain = context.createGain();
  skidGain.connect(context.destination);
  skidGain.gain.value = 0;
  const skidSaw = context.createOscillator();
  skidSaw.connect(skidGain);
  skidSaw.type = 'sawtooth';
  skidSaw.frequency.value = 50;
  skidSaw.start();
  const skidSquare = context.createOscillator();
  skidSquare.connect(skidGain);
  skidSquare.type = 'square';
  skidSquare.frequency.value = 80;
  skidSquare.start();
  const updateSkid = (gain) => {
    skidSaw.frequency.value = lerp(60, 50, Math.sqrt(gain)/20);
    skidGain.gain.linearRampToValueAtTime(0.005 * gain, context.currentTime + 0.05);
  };
  
  return [updateEngine, updateSkid];
};

export default make;
