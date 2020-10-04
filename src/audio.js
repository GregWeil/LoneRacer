const make = () => {
  const context = new AudioContext();
  const gainNode = context.createGain();
  gainNode.connect(context.destination);
  gainNode.gain.value = 0.5;
  
};

export default make;
