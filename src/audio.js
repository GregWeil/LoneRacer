import { lerp } from './lerp';

const make = () => {
  const context = new AudioContext();
  
  const masterGain = context.createGain();
  masterGain.connect(context.destination);
  document.addEventListener('visibilitychange', (event) => {
    const visible = document.visibilityState === 'visible';
    masterGain.gain.linearRampToValueAtTime(visible ? 0.1 : 0, context.currentTime + 0.2);
  });
  masterGain.gain.value = 0.1;
  
  const engineGain = context.createGain();
  engineGain.connect(masterGain);
  engineGain.gain.value = 0;
  const engineSaw = context.createOscillator();
  engineSaw.connect(engineGain);
  engineSaw.type = 'sawtooth';
  engineSaw.frequency.value = 40;
  engineSaw.start();
  const updateEngine = (power) => {
    engineSaw.frequency.value = lerp(40, 50, Math.sqrt(power)/2);
    const gain = 0.15 * Math.sqrt(power);
    const delay = gain > engineGain.gain.value ? 0.05 : 0.6;
    engineGain.gain.linearRampToValueAtTime(gain, context.currentTime + delay);
  };
  
  const skidGain = context.createGain();
  skidGain.connect(masterGain);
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
  const updateSkid = (power) => {
    skidSaw.frequency.value = lerp(60, 50, Math.sqrt(power)/20);
    skidSquare.frequency.value = lerp(75, 80, Math.sqrt(power)/30);
    const gain = 0.1 * Math.sqrt(power);
    const delay = gain > skidGain.gain.value ? 0.05 : 0.1;
    skidGain.gain.linearRampToValueAtTime(gain, context.currentTime + delay);
  };
  
  return [updateEngine, updateSkid];
};

export default make;
