let ac, out, last = 0;
export function unlock() {
  if (!ac) {
    ac = new AudioContext();
    out = ac.createGain();
    out.gain.value = 0.7;
    out.connect(ac.destination);
    // tiếng vang dài, tối
    const verb = ac.createConvolver(), len = ac.sampleRate * 4;
    const ir = ac.createBuffer(2, len, ac.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const d = ir.getChannelData(ch);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len) ** 3;
    }
    verb.buffer = ir;
    const wet = ac.createGain();
    wet.gain.value = 0.35;
    out.connect(verb).connect(wet).connect(ac.destination);
    // nền rất nhỏ
    for (const f of [130.81, 196]) {
      const o = ac.createOscillator(), g = ac.createGain();
      o.frequency.value = f;
      g.gain.value = 0.018;
      o.connect(g).connect(out);
      o.start();
    }
  }
  ac.resume();
}
function note(f, vol, dur) {
  const at = ac.currentTime, o = ac.createOscillator(), g = ac.createGain();
  o.frequency.value = f;
  g.gain.setValueAtTime(0.0001, at);
  g.gain.exponentialRampToValueAtTime(vol, at + 0.03);
  g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
  o.connect(g).connect(out);
  o.start(at);
  o.stop(at + dur);
}
const SCALE = [261.63, 293.66, 329.63, 392, 440, 523.25];
let step = 0;
// tiếng chuông Giáng sinh nhẹ khi một quả châu rơi ra
export function drop() {
  if (!ac || ac.currentTime - last < 0.22) return;
  last = ac.currentTime;
  step = (step + (Math.random() < 0.5 ? 1 : SCALE.length - 1)) % SCALE.length;
  const f = SCALE[step];
  note(f, 0.12, 1.6);
  note(f * 2, 0.04, 0.7);
}
// tiếng nổ trầm, êm
export function boom() {
  if (!ac) return;
  note(55, 0.6, 3);
  note(82.41, 0.3, 3.5);
  SCALE.forEach((f) => note(f / 2, 0.05, 4));
}