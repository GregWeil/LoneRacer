const make = () => {
  const context = new AudioContext();
  
  const gainNode = context.createGain();
  gainNode.connect(context.destination);
  gainNode.gain.value = 0;
  
  const triangleNode = context.createOscillator();
  triangleNode.connect(gainNode);
  triangleNode.type = 'square';
  triangleNode.frequency.value = 100;
  triangleNode.start();
  
  const updateAccelerator = (gain) => {
    gainNode.gain.linearRampToValueAtTime(gain, context.currentTime + 0.1);
  };
  return updateAccelerator;
};

export default make;
