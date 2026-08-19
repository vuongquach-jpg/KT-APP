// Web Audio API for synthesizing sounds without external assets
let audioContext: AudioContext | null = null;

const initAudio = () => {
  if (!audioContext) {
    audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
  }
  if (audioContext.state === 'suspended') {
    audioContext.resume();
  }
  return audioContext;
};

export const playCorrectSound = () => {
  const ctx = initAudio();
  const osc = ctx.createOscillator();
  const gainNode = ctx.createGain();

  osc.type = 'sine';
  osc.connect(gainNode);
  gainNode.connect(ctx.destination);

  const now = ctx.currentTime;
  osc.frequency.setValueAtTime(523.25, now); // C5
  osc.frequency.setValueAtTime(659.25, now + 0.1); // E5
  osc.frequency.setValueAtTime(783.99, now + 0.2); // G5

  gainNode.gain.setValueAtTime(0, now);
  gainNode.gain.linearRampToValueAtTime(0.5, now + 0.05);
  gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.5);

  osc.start(now);
  osc.stop(now + 0.5);
};

export const playIncorrectSound = () => {
  const ctx = initAudio();
  const osc = ctx.createOscillator();
  const gainNode = ctx.createGain();

  osc.type = 'sawtooth';
  osc.connect(gainNode);
  gainNode.connect(ctx.destination);

  const now = ctx.currentTime;
  osc.frequency.setValueAtTime(150, now);
  osc.frequency.exponentialRampToValueAtTime(80, now + 0.3);

  gainNode.gain.setValueAtTime(0, now);
  gainNode.gain.linearRampToValueAtTime(0.3, now + 0.05);
  gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.3);

  osc.start(now);
  osc.stop(now + 0.3);
};

export const playLevelUpSound = () => {
  const ctx = initAudio();
  const osc = ctx.createOscillator();
  const gainNode = ctx.createGain();

  osc.type = 'square';
  osc.connect(gainNode);
  gainNode.connect(ctx.destination);

  const now = ctx.currentTime;
  osc.frequency.setValueAtTime(440, now); // A4
  osc.frequency.setValueAtTime(554.37, now + 0.15); // C#5
  osc.frequency.setValueAtTime(659.25, now + 0.3); // E5
  osc.frequency.setValueAtTime(880, now + 0.45); // A5

  gainNode.gain.setValueAtTime(0, now);
  gainNode.gain.linearRampToValueAtTime(0.2, now + 0.05);
  gainNode.gain.linearRampToValueAtTime(0.2, now + 0.6);
  gainNode.gain.exponentialRampToValueAtTime(0.01, now + 1.0);

  osc.start(now);
  osc.stop(now + 1.0);
};
