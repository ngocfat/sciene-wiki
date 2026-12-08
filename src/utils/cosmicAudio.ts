// Procedural Deep-Space Void & Cosmic Wind Synthesizer (Web Audio API)
// Pure sine harmonics + normalized crossfaded pink-noise wind (zero clipping/buzz).

class CosmicVoidEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private isPlaying = false;
  private volume = 0.35;
  private stopTimer: number | null = null;

  private createSeamlessPinkNoise(ctx: AudioContext, seconds = 12): AudioBuffer {
    const length = ctx.sampleRate * seconds;
    const buffer = ctx.createBuffer(2, length, ctx.sampleRate);

    for (let ch = 0; ch < 2; ch++) {
      const data = buffer.getChannelData(ch);
      let b0 = 0;
      let b1 = 0;
      let b2 = 0;
      let b3 = 0;
      let b4 = 0;
      let b5 = 0;
      let b6 = 0;

      for (let i = 0; i < length; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.99886 * b0 + white * 0.0555179;
        b1 = 0.99332 * b1 + white * 0.0750759;
        b2 = 0.96900 * b2 + white * 0.1538520;
        b3 = 0.86650 * b3 + white * 0.3104856;
        b4 = 0.55000 * b4 + white * 0.5329522;
        b5 = -0.7616 * b5 - white * 0.0168980;
        const pink = b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362;
        b6 = white * 0.115926;
        // Scale safely well below 1.0 to prevent any clipping
        data[i] = Math.max(-0.5, Math.min(0.5, pink * 0.04));
      }

      // Crossfade first & last 0.5s for a 100% seamless loop
      const fadeSamples = Math.floor(ctx.sampleRate * 0.5);
      for (let i = 0; i < fadeSamples; i++) {
        const t = i / fadeSamples;
        data[i] = data[i] * t + data[length - fadeSamples + i] * (1 - t);
      }
    }

    return buffer;
  }

  private initContext() {
    if (this.ctx) return;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = new AudioCtx();

    const compressor = ctx.createDynamicsCompressor();
    compressor.threshold.setValueAtTime(-18, ctx.currentTime);
    compressor.ratio.setValueAtTime(3, ctx.currentTime);

    const master = ctx.createGain();
    master.gain.setValueAtTime(0.0001, ctx.currentTime);

    compressor.connect(master);
    master.connect(ctx.destination);

    // 1. Pure Sine Deep-Space Pad (Open C2-G2-G3-D4 chord — zero buzz/harmonics)
    const padVoices = [
      { freq: 65.41, baseGain: 0.22, lfoRate: 0.04, lfoDepth: 0.06 }, // C2 deep void
      { freq: 98.0, baseGain: 0.14, lfoRate: 0.055, lfoDepth: 0.05 }, // G2 open fifth
      { freq: 196.0, baseGain: 0.06, lfoRate: 0.07, lfoDepth: 0.04 }, // G3 airy shimmer
      { freq: 293.66, baseGain: 0.035, lfoRate: 0.03, lfoDepth: 0.03 } // D4 distant starlight
    ];

    padVoices.forEach((v) => {
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(v.freq, ctx.currentTime);

      const voiceGain = ctx.createGain();
      voiceGain.gain.setValueAtTime(v.baseGain, ctx.currentTime);

      // Gentle breathing LFO on volume (waves in and out slowly)
      const ampLfo = ctx.createOscillator();
      const ampLfoGain = ctx.createGain();
      ampLfo.type = 'sine';
      ampLfo.frequency.setValueAtTime(v.lfoRate, ctx.currentTime);
      ampLfoGain.gain.setValueAtTime(v.lfoDepth, ctx.currentTime);
      ampLfo.connect(ampLfoGain);
      ampLfoGain.connect(voiceGain.gain);
      ampLfo.start();

      osc.connect(voiceGain);
      voiceGain.connect(compressor);
      osc.start();
    });

    // 2. Smooth Airy Cosmic Wind (Stereo Pink Noise + Gentle Sweeping Low-Pass)
    const noise = ctx.createBufferSource();
    noise.buffer = this.createSeamlessPinkNoise(ctx, 12);
    noise.loop = true;

    const windLowpass = ctx.createBiquadFilter();
    windLowpass.type = 'lowpass';
    windLowpass.frequency.setValueAtTime(420, ctx.currentTime);
    windLowpass.Q.setValueAtTime(0.6, ctx.currentTime); // Very smooth, no resonant whistle

    const windHighpass = ctx.createBiquadFilter();
    windHighpass.type = 'highpass';
    windHighpass.frequency.setValueAtTime(120, ctx.currentTime); // Keep wind airy, separate from sub-bass

    // Slow, gentle wind gust sweep (300 Hz <-> 620 Hz over ~22s)
    const windLfo = ctx.createOscillator();
    const windLfoGain = ctx.createGain();
    windLfo.type = 'sine';
    windLfo.frequency.setValueAtTime(0.045, ctx.currentTime);
    windLfoGain.gain.setValueAtTime(160, ctx.currentTime);
    windLfo.connect(windLfoGain);
    windLfoGain.connect(windLowpass.frequency);
    windLfo.start();

    const windGain = ctx.createGain();
    windGain.gain.setValueAtTime(0.45, ctx.currentTime);

    noise.connect(windHighpass);
    windHighpass.connect(windLowpass);
    windLowpass.connect(windGain);
    windGain.connect(compressor);
    noise.start();

    this.ctx = ctx;
    this.masterGain = master;
  }

  async start(): Promise<void> {
    if (this.stopTimer) {
      window.clearTimeout(this.stopTimer);
      this.stopTimer = null;
    }
    this.initContext();
    if (!this.ctx || !this.masterGain) return;

    if (this.ctx.state === 'suspended') {
      await this.ctx.resume();
    }

    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now);
    this.masterGain.gain.exponentialRampToValueAtTime(Math.max(0.01, this.volume), now + 1.8);
    this.isPlaying = true;
  }

  stop(): void {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now);
    this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.9);
    this.isPlaying = false;

    this.stopTimer = window.setTimeout(() => {
      if (!this.isPlaying && this.ctx?.state === 'running') {
        void this.ctx.suspend();
      }
    }, 950);
  }

  setVolume(val: number): void {
    this.volume = Math.min(1, Math.max(0.02, val));
    if (this.ctx && this.masterGain && this.isPlaying) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.setTargetAtTime(this.volume, now, 0.1);
    }
  }

  getVolume(): number {
    return this.volume;
  }

  getIsPlaying(): boolean {
    return this.isPlaying;
  }
}

export const cosmicAudio = new CosmicVoidEngine();
