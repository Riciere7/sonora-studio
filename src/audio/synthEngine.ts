import type { GeneratedTrack, GenreId, MusicalKey, StemKey, StemState } from '../types/music';

const KEY_ROOT_MIDI: Record<MusicalKey, number> = {
  Am: 57, // A3
  Cm: 60, // C4
  Dm: 62, // D4
  Em: 64, // E4
  'F#m': 66, // F#4
  G: 55, // G3
};

// Natural minor / major scale intervals in semitones
const MINOR_SCALE = [0, 2, 3, 5, 7, 8, 10, 12];
const MAJOR_SCALE = [0, 2, 4, 5, 7, 9, 11, 12];

// 4-bar chord progressions as scale degree offsets
const PROGRESSIONS: Record<GenreId, number[][]> = {
  trap: [
    [0, 3, 7, 10],
    [5, 8, 12, 15],
    [3, 7, 10, 14],
    [7, 10, 14, 17],
  ],
  synthwave: [
    [0, 3, 7, 12],
    [5, 8, 12, 15],
    [3, 7, 10, 14],
    [7, 10, 14, 15],
  ],
  lofi: [
    [0, 3, 7, 10, 14],
    [5, 8, 12, 15, 19],
    [3, 7, 10, 14, 17],
    [2, 5, 8, 12, 15],
  ],
  bossanova: [
    [0, 4, 7, 11, 14],
    [2, 5, 9, 12, 16],
    [7, 11, 14, 17, 21],
    [0, 4, 7, 11, 14],
  ],
  house: [
    [0, 3, 7, 10],
    [5, 8, 12, 15],
    [7, 10, 14, 17],
    [3, 7, 10, 14],
  ],
  funk: [
    [0, 3, 7],
    [0, 3, 7],
    [5, 8, 12],
    [7, 10, 14],
  ],
  sertanejo: [
    [0, 4, 7, 12],
    [7, 11, 14, 19],
    [9, 12, 16, 21],
    [5, 9, 12, 17],
  ],
  rock: [
    [0, 7, 12],
    [5, 12, 17],
    [3, 10, 15],
    [7, 14, 19],
  ],
};

function midiToFreq(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

function seededRand(seed: number, step: number): number {
  const x = Math.sin(seed * 9301 + step * 49297 + 233280) * 10000;
  return x - Math.floor(x);
}

function createNoiseBuffer(ctx: BaseAudioContext): AudioBuffer {
  const length = Math.floor(ctx.sampleRate * 1.0);
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i++) {
    data[i] = Math.random() * 2 - 1;
  }
  return buffer;
}

interface SynthNodes {
  drumsGain: GainNode;
  bassGain: GainNode;
  chordsGain: GainNode;
  leadGain: GainNode;
  noiseBuffer: AudioBuffer;
}

function triggerKick(ctx: BaseAudioContext, dest: AudioNode, time: number, genre: GenreId) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';

  const startFreq = genre === 'trap' || genre === 'funk' ? 145 : 125;
  const endFreq = genre === 'trap' ? 38 : 44;
  const decay = genre === 'trap' ? 0.34 : 0.22;

  osc.frequency.setValueAtTime(startFreq, time);
  osc.frequency.exponentialRampToValueAtTime(endFreq, time + 0.08);

  gain.gain.setValueAtTime(0.95, time);
  gain.gain.exponentialRampToValueAtTime(0.001, time + decay);

  osc.connect(gain);
  gain.connect(dest);
  osc.start(time);
  osc.stop(time + decay + 0.02);
}

function triggerSnare(
  ctx: BaseAudioContext,
  dest: AudioNode,
  noiseBuffer: AudioBuffer,
  time: number,
  genre: GenreId
) {
  // Noise body
  const noise = ctx.createBufferSource();
  noise.buffer = noiseBuffer;
  const filter = ctx.createBiquadFilter();
  filter.type = genre === 'bossanova' ? 'bandpass' : 'highpass';
  filter.frequency.setValueAtTime(genre === 'synthwave' ? 950 : 1400, time);

  const noiseGain = ctx.createGain();
  const dur = genre === 'synthwave' ? 0.24 : genre === 'bossanova' ? 0.07 : 0.14;
  const amp = genre === 'bossanova' ? 0.22 : 0.45;
  noiseGain.gain.setValueAtTime(amp, time);
  noiseGain.gain.exponentialRampToValueAtTime(0.001, time + dur);

  noise.connect(filter);
  filter.connect(noiseGain);
  noiseGain.connect(dest);
  noise.start(time);
  noise.stop(time + dur + 0.02);

  // Body click
  if (genre !== 'bossanova') {
    const osc = ctx.createOscillator();
    const oscGain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(190, time);
    osc.frequency.exponentialRampToValueAtTime(95, time + 0.08);
    oscGain.gain.setValueAtTime(0.38, time);
    oscGain.gain.exponentialRampToValueAtTime(0.001, time + 0.09);
    osc.connect(oscGain);
    oscGain.connect(dest);
    osc.start(time);
    osc.stop(time + 0.1);
  }
}

function triggerHat(
  ctx: BaseAudioContext,
  dest: AudioNode,
  noiseBuffer: AudioBuffer,
  time: number,
  open = false,
  amp = 0.16
) {
  const noise = ctx.createBufferSource();
  noise.buffer = noiseBuffer;
  const hp = ctx.createBiquadFilter();
  hp.type = 'highpass';
  hp.frequency.setValueAtTime(6800, time);

  const gain = ctx.createGain();
  const dur = open ? 0.16 : 0.045;
  gain.gain.setValueAtTime(amp, time);
  gain.gain.exponentialRampToValueAtTime(0.001, time + dur);

  noise.connect(hp);
  hp.connect(gain);
  gain.connect(dest);
  noise.start(time);
  noise.stop(time + dur + 0.01);
}

function triggerBass(
  ctx: BaseAudioContext,
  dest: AudioNode,
  time: number,
  freq: number,
  dur: number,
  genre: GenreId
) {
  const osc = ctx.createOscillator();
  const filter = ctx.createBiquadFilter();
  const gain = ctx.createGain();

  osc.type = genre === 'synthwave' || genre === 'rock' ? 'sawtooth' : genre === 'house' ? 'triangle' : 'sine';
  osc.frequency.setValueAtTime(freq, time);

  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(genre === 'synthwave' ? 620 : genre === 'rock' ? 780 : 340, time);

  const level = genre === 'trap' || genre === 'funk' ? 0.65 : 0.45;
  gain.gain.setValueAtTime(0.001, time);
  gain.gain.linearRampToValueAtTime(level, time + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.001, time + dur);

  osc.connect(filter);
  filter.connect(gain);
  gain.connect(dest);
  osc.start(time);
  osc.stop(time + dur + 0.02);
}

function triggerChord(
  ctx: BaseAudioContext,
  dest: AudioNode,
  time: number,
  freqs: number[],
  dur: number,
  genre: GenreId
) {
  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(
    genre === 'lofi' || genre === 'bossanova' ? 1400 : genre === 'synthwave' ? 2400 : 1900,
    time
  );

  const masterGain = ctx.createGain();
  const level = genre === 'house' ? 0.16 : 0.18;
  masterGain.gain.setValueAtTime(0.001, time);
  masterGain.gain.linearRampToValueAtTime(level, time + (genre === 'synthwave' ? 0.08 : 0.02));
  masterGain.gain.exponentialRampToValueAtTime(0.001, time + dur);

  filter.connect(masterGain);
  masterGain.connect(dest);

  freqs.forEach((f, idx) => {
    const osc = ctx.createOscillator();
    osc.type =
      genre === 'lofi' || genre === 'bossanova'
        ? 'triangle'
        : genre === 'rock'
          ? 'sawtooth'
          : idx % 2 === 0
            ? 'sawtooth'
            : 'triangle';
    osc.frequency.setValueAtTime(f, time);
    osc.detune.setValueAtTime((idx - 1.5) * 6, time);
    osc.connect(filter);
    osc.start(time);
    osc.stop(time + dur + 0.03);
  });
}

function triggerLead(
  ctx: BaseAudioContext,
  dest: AudioNode,
  time: number,
  freq: number,
  dur: number,
  genre: GenreId,
  isVocalStyle: boolean
) {
  const osc = ctx.createOscillator();
  const subOsc = ctx.createOscillator();
  const filter = ctx.createBiquadFilter();
  const gain = ctx.createGain();

  osc.type = isVocalStyle ? 'triangle' : genre === 'synthwave' ? 'sawtooth' : 'sine';
  subOsc.type = 'sine';

  osc.frequency.setValueAtTime(freq, time);
  subOsc.frequency.setValueAtTime(freq * 2, time);

  // Subtle vibrato on vocal-style leads
  if (isVocalStyle) {
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.frequency.setValueAtTime(5.2, time);
    lfoGain.gain.setValueAtTime(4.5, time);
    lfo.connect(lfoGain);
    lfoGain.connect(osc.frequency);
    lfo.start(time);
    lfo.stop(time + dur + 0.03);
  }

  filter.type = 'bandpass';
  filter.frequency.setValueAtTime(isVocalStyle ? 1550 : 2100, time);
  filter.Q.setValueAtTime(isVocalStyle ? 1.4 : 0.8, time);

  const subGain = ctx.createGain();
  subGain.gain.setValueAtTime(0.18, time);

  gain.gain.setValueAtTime(0.001, time);
  gain.gain.linearRampToValueAtTime(0.24, time + 0.025);
  gain.gain.exponentialRampToValueAtTime(0.001, time + dur);

  osc.connect(filter);
  subOsc.connect(subGain);
  subGain.connect(filter);
  filter.connect(gain);
  gain.connect(dest);

  osc.start(time);
  subOsc.start(time);
  osc.stop(time + dur + 0.03);
  subOsc.stop(time + dur + 0.03);
}

function scheduleStep(
  ctx: BaseAudioContext,
  nodes: SynthNodes,
  track: GeneratedTrack,
  stepIndex: number,
  time: number,
  stepDur: number
) {
  const stepInBar = stepIndex % 16;
  const barIndex = Math.floor(stepIndex / 16) % 4;
  const rootMidi = KEY_ROOT_MIDI[track.key];
  const scale = track.key === 'G' ? MAJOR_SCALE : MINOR_SCALE;
  const progression = PROGRESSIONS[track.genre];
  const chordOffsets = progression[barIndex];
  const chordRootMidi = rootMidi + chordOffsets[0];

  // 1. Drums per genre
  const g = track.genre;
  if (g === 'house') {
    if (stepInBar % 4 === 0) triggerKick(ctx, nodes.drumsGain, time, g);
    if (stepInBar === 4 || stepInBar === 12) triggerSnare(ctx, nodes.drumsGain, nodes.noiseBuffer, time, g);
    if (stepInBar % 4 === 2) triggerHat(ctx, nodes.drumsGain, nodes.noiseBuffer, time, true, 0.18);
    else if (stepInBar % 2 === 1) triggerHat(ctx, nodes.drumsGain, nodes.noiseBuffer, time, false, 0.08);
  } else if (g === 'trap') {
    if (stepInBar === 0 || stepInBar === 6 || stepInBar === 10 || (barIndex % 2 === 1 && stepInBar === 14)) {
      triggerKick(ctx, nodes.drumsGain, time, g);
    }
    if (stepInBar === 8) triggerSnare(ctx, nodes.drumsGain, nodes.noiseBuffer, time, g);
    // Hi-hat rolls
    if (stepInBar % 2 === 0 || (stepInBar >= 11 && stepInBar <= 14)) {
      triggerHat(ctx, nodes.drumsGain, nodes.noiseBuffer, time, false, 0.14);
      if (stepInBar === 12) {
        triggerHat(ctx, nodes.drumsGain, nodes.noiseBuffer, time + stepDur * 0.5, false, 0.11);
      }
    }
  } else if (g === 'funk') {
    // Tamborzão syncopated groove
    if (stepInBar === 0 || stepInBar === 3 || stepInBar === 6 || stepInBar === 10 || stepInBar === 14) {
      triggerKick(ctx, nodes.drumsGain, time, g);
    }
    if (stepInBar === 4 || stepInBar === 12) triggerSnare(ctx, nodes.drumsGain, nodes.noiseBuffer, time, g);
    if (stepInBar % 2 === 0) triggerHat(ctx, nodes.drumsGain, nodes.noiseBuffer, time, false, 0.11);
  } else if (g === 'bossanova') {
    if (stepInBar === 0 || stepInBar === 6 || stepInBar === 8 || stepInBar === 14) {
      triggerKick(ctx, nodes.drumsGain, time, g);
    }
    // Clave rimshot pattern
    if (stepInBar === 0 || stepInBar === 3 || stepInBar === 6 || stepInBar === 10 || stepInBar === 12) {
      triggerSnare(ctx, nodes.drumsGain, nodes.noiseBuffer, time, g);
    }
    triggerHat(ctx, nodes.drumsGain, nodes.noiseBuffer, time, false, stepInBar % 2 === 0 ? 0.09 : 0.04);
  } else {
    // synthwave, lofi, sertanejo, rock
    if (stepInBar === 0 || stepInBar === 8 || (g === 'rock' && stepInBar === 10)) {
      triggerKick(ctx, nodes.drumsGain, time, g);
    }
    if (stepInBar === 4 || stepInBar === 12) triggerSnare(ctx, nodes.drumsGain, nodes.noiseBuffer, time, g);
    if (stepInBar % 2 === 0) triggerHat(ctx, nodes.drumsGain, nodes.noiseBuffer, time, stepInBar === 14, 0.11);
  }

  // 2. Bassline
  if (g === 'synthwave' || g === 'rock') {
    if (stepInBar % 2 === 0) {
      triggerBass(ctx, nodes.bassGain, time, midiToFreq(chordRootMidi - 12), stepDur * 1.7, g);
    }
  } else if (g === 'house') {
    if (stepInBar % 4 === 2 || stepInBar === 0) {
      triggerBass(ctx, nodes.bassGain, time, midiToFreq(chordRootMidi - 12), stepDur * 1.9, g);
    }
  } else {
    if (stepInBar === 0 || stepInBar === 6 || stepInBar === 10) {
      triggerBass(ctx, nodes.bassGain, time, midiToFreq(chordRootMidi - 12), stepDur * 3.5, g);
    }
  }

  // 3. Chords
  if (stepInBar === 0 || (g === 'house' && stepInBar === 6) || (g === 'bossanova' && stepInBar === 10)) {
    const freqs = chordOffsets.map((off) => midiToFreq(rootMidi + off));
    const chordDur = g === 'house' ? stepDur * 3.5 : stepDur * 13;
    triggerChord(ctx, nodes.chordsGain, time, freqs, chordDur, g);
  }

  // 4. Melody / Lead / Vocal Formant Phrase
  const r = seededRand(track.seed, stepIndex);
  const shouldPlayLead =
    g === 'lofi'
      ? stepInBar % 3 === 0 && r > 0.25
      : g === 'synthwave' || g === 'house'
        ? stepInBar % 2 === 0 && r > 0.3
        : (stepInBar === 0 || stepInBar === 2 || stepInBar === 4 || stepInBar === 7 || stepInBar === 10 || stepInBar === 12) &&
          r > 0.28;

  if (shouldPlayLead) {
    const scaleIdx = Math.floor(r * scale.length);
    const noteMidi = rootMidi + 12 + scale[scaleIdx];
    const leadDur = stepDur * (r > 0.65 ? 2.6 : 1.4);
    triggerLead(ctx, nodes.leadGain, time, midiToFreq(noteMidi), leadDur, g, track.mode === 'vocal');
  }
}

class SonoraAudioEngine {
  private ctx: AudioContext | null = null;
  private analyser: AnalyserNode | null = null;
  private nodes: SynthNodes | null = null;
  private timerId: number | null = null;

  private activeTrack: GeneratedTrack | null = null;
  private stems: StemState = { drums: true, bass: true, chords: true, lead: true };
  private isPlaying = false;
  private currentStep = 0;
  private nextNoteTime = 0;
  private elapsedSeconds = 0;
  private lastTickTime = 0;

  private onTickCallbacks = new Set<(elapsed: number, playing: boolean, trackId: string | null) => void>();

  private ensureContext(): AudioContext {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();

      const compressor = this.ctx.createDynamicsCompressor();
      compressor.threshold.setValueAtTime(-14, this.ctx.currentTime);
      compressor.ratio.setValueAtTime(4, this.ctx.currentTime);

      const masterGain = this.ctx.createGain();
      masterGain.gain.setValueAtTime(0.85, this.ctx.currentTime);

      this.analyser = this.ctx.createAnalyser();
      this.analyser.fftSize = 128;
      this.analyser.smoothingTimeConstant = 0.82;

      const drumsGain = this.ctx.createGain();
      const bassGain = this.ctx.createGain();
      const chordsGain = this.ctx.createGain();
      const leadGain = this.ctx.createGain();

      drumsGain.connect(compressor);
      bassGain.connect(compressor);
      chordsGain.connect(compressor);
      leadGain.connect(compressor);

      compressor.connect(masterGain);
      masterGain.connect(this.analyser);
      this.analyser.connect(this.ctx.destination);

      this.nodes = {
        drumsGain,
        bassGain,
        chordsGain,
        leadGain,
        noiseBuffer: createNoiseBuffer(this.ctx),
      };
      this.applyStemGains();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  private applyStemGains() {
    if (!this.nodes || !this.ctx) return;
    const now = this.ctx.currentTime;
    const map: Record<StemKey, GainNode> = {
      drums: this.nodes.drumsGain,
      bass: this.nodes.bassGain,
      chords: this.nodes.chordsGain,
      lead: this.nodes.leadGain,
    };
    (Object.keys(map) as StemKey[]).forEach((k) => {
      map[k].gain.setTargetAtTime(this.stems[k] ? 1 : 0, now, 0.03);
    });
  }

  public setStems(nextStems: StemState) {
    this.stems = { ...nextStems };
    this.applyStemGains();
  }

  public getAnalyser(): AnalyserNode | null {
    return this.analyser;
  }

  public subscribe(cb: (elapsed: number, playing: boolean, trackId: string | null) => void): () => void {
    this.onTickCallbacks.add(cb);
    return () => {
      this.onTickCallbacks.delete(cb);
    };
  }

  private notify() {
    const id = this.activeTrack?.id ?? null;
    this.onTickCallbacks.forEach((cb) => cb(this.elapsedSeconds, this.isPlaying, id));
  }

  public play(track: GeneratedTrack) {
    const ctx = this.ensureContext();
    const isSameTrack = this.activeTrack?.id === track.id;

    if (!isSameTrack) {
      this.elapsedSeconds = 0;
      this.currentStep = 0;
    }

    this.activeTrack = track;
    this.isPlaying = true;
    this.nextNoteTime = ctx.currentTime + 0.05;
    this.lastTickTime = performance.now();

    if (this.timerId !== null) {
      window.clearInterval(this.timerId);
    }

    this.timerId = window.setInterval(() => {
      this.scheduler();
    }, 25);

    this.notify();
  }

  public pause() {
    this.isPlaying = false;
    if (this.timerId !== null) {
      window.clearInterval(this.timerId);
      this.timerId = null;
    }
    this.notify();
  }

  public stop() {
    this.pause();
    this.elapsedSeconds = 0;
    this.currentStep = 0;
    this.notify();
  }

  public toggle(track: GeneratedTrack) {
    if (this.isPlaying && this.activeTrack?.id === track.id) {
      this.pause();
    } else {
      this.play(track);
    }
  }

  private scheduler() {
    if (!this.ctx || !this.nodes || !this.activeTrack || !this.isPlaying) return;

    const nowMs = performance.now();
    const dt = (nowMs - this.lastTickTime) / 1000;
    this.lastTickTime = nowMs;
    this.elapsedSeconds += dt;

    const maxPreview = this.activeTrack.unlocked ? this.activeTrack.durationSeconds : 30;
    if (this.elapsedSeconds >= maxPreview) {
      if (this.activeTrack.unlocked) {
        this.elapsedSeconds = 0;
      } else {
        this.stop();
        return;
      }
    }

    const stepDur = 60 / this.activeTrack.bpm / 4; // 16th note
    while (this.nextNoteTime < this.ctx.currentTime + 0.12) {
      scheduleStep(this.ctx, this.nodes, this.activeTrack, this.currentStep, this.nextNoteTime, stepDur);
      this.nextNoteTime += stepDur;
      this.currentStep++;
    }

    this.notify();
  }
}

export const audioEngine = new SonoraAudioEngine();

// Real offline 16-bit PCM WAV export so unlocked tracks download genuine playable audio!
function audioBufferToWavBlob(buffer: AudioBuffer): Blob {
  const numChannels = buffer.numberOfChannels;
  const sampleRate = buffer.sampleRate;
  const format = 1; // PCM
  const bitDepth = 16;

  const samples = buffer.length;
  const blockAlign = (numChannels * bitDepth) / 8;
  const byteRate = sampleRate * blockAlign;
  const dataSize = samples * blockAlign;
  const arrayBuffer = new ArrayBuffer(44 + dataSize);
  const view = new DataView(arrayBuffer);

  const writeStr = (offset: number, str: string) => {
    for (let i = 0; i < str.length; i++) {
      view.setUint8(offset + i, str.charCodeAt(i));
    }
  };

  writeStr(0, 'RIFF');
  view.setUint32(4, 36 + dataSize, true);
  writeStr(8, 'WAVE');
  writeStr(12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, format, true);
  view.setUint16(22, numChannels, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, byteRate, true);
  view.setUint16(32, blockAlign, true);
  view.setUint16(34, bitDepth, true);
  writeStr(36, 'data');
  view.setUint32(40, dataSize, true);

  let offset = 44;
  const channels: Float32Array[] = [];
  for (let ch = 0; ch < numChannels; ch++) {
    channels.push(buffer.getChannelData(ch));
  }

  for (let i = 0; i < samples; i++) {
    for (let ch = 0; ch < numChannels; ch++) {
      const sample = Math.max(-1, Math.min(1, channels[ch][i]));
      view.setInt16(offset, sample < 0 ? sample * 0x8000 : sample * 0x7fff, true);
      offset += 2;
    }
  }

  return new Blob([arrayBuffer], { type: 'audio/wav' });
}

export async function renderTrackToWavBlob(track: GeneratedTrack, stems: StemState): Promise<Blob> {
  const sampleRate = 44100;
  const stepDur = 60 / track.bpm / 4;
  const totalSteps = 128; // 8 full bars master render (~15-24s clean loopable master)
  const duration = totalSteps * stepDur + 0.5;

  const offline = new OfflineAudioContext(2, Math.ceil(sampleRate * duration), sampleRate);
  const compressor = offline.createDynamicsCompressor();
  compressor.threshold.setValueAtTime(-14, 0);
  compressor.ratio.setValueAtTime(4, 0);
  compressor.connect(offline.destination);

  const drumsGain = offline.createGain();
  const bassGain = offline.createGain();
  const chordsGain = offline.createGain();
  const leadGain = offline.createGain();

  drumsGain.gain.value = stems.drums ? 1 : 0;
  bassGain.gain.value = stems.bass ? 1 : 0;
  chordsGain.gain.value = stems.chords ? 1 : 0;
  leadGain.gain.value = stems.lead ? 1 : 0;

  drumsGain.connect(compressor);
  bassGain.connect(compressor);
  chordsGain.connect(compressor);
  leadGain.connect(compressor);

  const nodes: SynthNodes = {
    drumsGain,
    bassGain,
    chordsGain,
    leadGain,
    noiseBuffer: createNoiseBuffer(offline),
  };

  for (let s = 0; s < totalSteps; s++) {
    scheduleStep(offline, nodes, track, s, 0.05 + s * stepDur, stepDur);
  }

  const rendered = await offline.startRendering();
  return audioBufferToWavBlob(rendered);
}
