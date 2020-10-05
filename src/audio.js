const make = () => {
  const context = new AudioContext();
  
  const gainNode = context.createGain();
  gainNode.connect(context.destination);
  gainNode.gain.value = 0;
  
  const skidSaw = context.createOscillator();
  skidSaw.connect(gainNode);
  skidSaw.type = 'sawtooth';
  skidSaw.frequency.value = 50;
  skidSaw.start();
  const skidSquare = context.createOscillator();
  skidSquare.connect(gainNode);
  skidSquare.type = 'square';
  skidSquare.frequency.value = 75;
  skidSquare.start();
  
  const updateSkid = (gain) => {
    gainNode.gain.linearRampToValueAtTime(0.005 * gain, context.currentTime + 0.05);
  };
  return updateSkid;
};

export default make;
