// A short mechanical detent followed by a softer key return. No samples or random input.
export function makeClick() {
  const rate = 44100;
  const count = Math.round(0.105 * rate);
  const wav = Buffer.alloc(44 + 2 * count);
  wav.write('RIFF');
  wav.writeUInt32LE(wav.length - 8, 4);
  wav.write('WAVEfmt ', 8);
  wav.writeUInt32LE(16, 16);
  wav.writeUInt16LE(1, 20); // PCM
  wav.writeUInt16LE(1, 22); // mono
  wav.writeUInt32LE(rate, 24);
  wav.writeUInt32LE(2 * rate, 28);
  wav.writeUInt16LE(2, 32);
  wav.writeUInt16LE(16, 34);
  wav.write('data', 36);
  wav.writeUInt32LE(2 * count, 40);

  function hit(t, frequency) {
    if (t < 0) return 0;
    const phase = 2 * Math.PI * t * frequency;
    const body = Math.sin(phase) * Math.exp(-t * 98);
    const edge = (Math.sin(phase * 2.73) + 0.65 * Math.sin(phase * 4.17)) * Math.exp(-t * 310);
    return (body + 0.55 * edge) * (1 - Math.exp(-t * 2400));
  }
  for (let i = 0; i < count; i++) {
    const t = i / rate;
    const value = hit(t, 786) + 0.45 * hit(t - 0.023, 538);
    const fade = Math.min(1, (count - 1 - i) / 400);
    wav.writeInt16LE(Math.round(7600 * value * fade), 44 + 2 * i);
  }
  return wav;
}
