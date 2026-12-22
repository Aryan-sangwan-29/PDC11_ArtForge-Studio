export class SoundEngine {
  constructor() {
    this.ctx = null;
    this.noiseBuffer = null;
    this.enabled = false;
    this.lastTick = 0;
  }

  toggle(state) {
    this.enabled = Boolean(state);
    if (this.enabled && !this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
        this.noiseBuffer = this.createNoiseBuffer();
      }
    }
    if (this.ctx && this.ctx.state === "suspended" && this.enabled) {
      this.ctx.resume();
    }
  }

  createNoiseBuffer() {
    const rate = this.ctx.sampleRate;
    const len = Math.floor(rate * 0.5);
    const buf = this.ctx.createBuffer(1, len, rate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
    return buf;
  }

  playTick(mode = "default") {
    if (!this.enabled || !this.ctx || !this.noiseBuffer) return;
    const now = performance.now();
    const gap = mode === "sketch" ? 72 : (mode === "ascii" || mode === "textportrait") ? 42 : 58;
    if (now - this.lastTick < gap) return;
    this.lastTick = now;

    const ctx = this.ctx;
    const t = ctx.currentTime;

    if (mode === "sketch") {
      // Khas-khas pencil scratch on paper
      const src = ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const bp = ctx.createBiquadFilter();
      bp.type = "bandpass";
      bp.frequency.setValueAtTime(1850 + Math.random() * 900, t);
      bp.Q.setValueAtTime(1.6, t);
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(0.085, t + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.095);
      src.connect(bp); bp.connect(gain); gain.connect(ctx.destination);
      src.start(t, Math.random() * 0.25, 0.1);
      return;
    }

    if (mode === "ascii" || mode === "textportrait") {
      // Crisp mechanical typing key click
      const src = ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const hp = ctx.createBiquadFilter();
      hp.type = "highpass";
      hp.frequency.setValueAtTime(2200 + Math.random() * 1200, t);
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.075, t);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.028);
      src.connect(hp); hp.connect(gain); gain.connect(ctx.destination);
      src.start(t, Math.random() * 0.25, 0.032);
      return;
    }

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const presets = {
      blueprint: { type: "sine",     f0: 540, f1: 680, dur: 0.06, vol: 0.016 },
      cmyk:      { type: "triangle", f0: 360, f1: 520, dur: 0.04, vol: 0.015 },
      glitch:    { type: "sawtooth", f0: 140, f1: 420, dur: 0.045, vol: 0.014 },
      duotone:   { type: "sine",     f0: 240, f1: 310, dur: 0.07, vol: 0.015 }
    };
    const p = presets[mode] || { type: "sine", f0: 320, f1: 420, dur: 0.05, vol: 0.014 };
    osc.type = p.type;
    osc.frequency.setValueAtTime(p.f0 + Math.random() * 40, t);
    osc.frequency.exponentialRampToValueAtTime(p.f1, t + p.dur);
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.linearRampToValueAtTime(p.vol, t + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + p.dur);
    osc.connect(gain); gain.connect(ctx.destination);
    osc.start(t); osc.stop(t + p.dur + 0.01);
  }
}
