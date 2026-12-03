import { useEffect, useState } from 'react';
import {
  Check,
  Disc,
  Download,
  FileText,
  Lock,
  Mic,
  Music2,
  Pause,
  Play,
  RefreshCw,
  Sliders,
  Sparkles,
  Square,
  Unlock,
  Wand2,
} from 'lucide-react';
import { renderTrackToWavBlob } from '../audio/synthEngine';
import {
  GENRES,
  MOODS,
  MUSICAL_KEYS,
  PRICE_FORMATTED,
  PROMPT_INSPIRATIONS,
  generateLyricsForTrack,
  generateTrackTitle,
  getGenreDefinition,
} from '../data/presets';
import type {
  GeneratedTrack,
  GenreId,
  MoodId,
  MusicalKey,
  StemKey,
  StemState,
} from '../types/music';
import { AlbumArtwork } from './AlbumArtwork';
import { SpectrumVisualizer } from './SpectrumVisualizer';

interface StudioPresetPayload {
  prompt: string;
  genre: GenreId;
  mood: MoodId;
  key: MusicalKey;
  bpm?: number;
  title?: string;
  lyrics?: string;
  mode?: 'vocal' | 'instrumental';
  autoGenerate?: boolean;
  nonce: number;
}

interface MusicStudioProps {
  incomingPreset: StudioPresetPayload | null;
  currentTrack: GeneratedTrack;
  onTrackGenerated: (track: GeneratedTrack) => void;
  activeTrackId: string | null;
  isPlaying: boolean;
  elapsedSeconds: number;
  stems: StemState;
  onToggleStem: (stem: StemKey) => void;
  onTogglePlay: (track: GeneratedTrack) => void;
  onStop: () => void;
  onRequestUnlock: (track: GeneratedTrack) => void;
}

const GENERATION_STEPS = [
  'Interpretando intenção poética e energia...',
  'Compondo progressão harmônica e melodia...',
  'Sintetizando bateria, sub-bass 808 e camadas...',
  'Aplicando masterização estéreo 24-bit...',
];

function formatTime(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  const mins = Math.floor(s / 60);
  const rem = s % 60;
  return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
}

export function MusicStudio({
  incomingPreset,
  currentTrack,
  onTrackGenerated,
  activeTrackId,
  isPlaying,
  elapsedSeconds,
  stems,
  onToggleStem,
  onTogglePlay,
  onStop,
  onRequestUnlock,
}: MusicStudioProps) {
  const [prompt, setPrompt] = useState(currentTrack.prompt);
  const [genre, setGenre] = useState<GenreId>(currentTrack.genre);
  const [mood, setMood] = useState<MoodId>(currentTrack.mood);
  const [bpm, setBpm] = useState<number>(currentTrack.bpm);
  const [musicalKey, setMusicalKey] = useState<MusicalKey>(currentTrack.key);
  const [mode, setMode] = useState<'vocal' | 'instrumental'>(currentTrack.mode);
  const [durationSeconds, setDurationSeconds] = useState<number>(195);
  const [lyrics, setLyrics] = useState<string>(currentTrack.lyrics);

  const [isGenerating, setIsGenerating] = useState(false);
  const [genStepIdx, setGenStepIdx] = useState(0);
  const [isExportingWav, setIsExportingWav] = useState(false);

  const genreDef = getGenreDefinition(genre);
  const activeGenreDef = getGenreDefinition(currentTrack.genre);
  const isCurrentPlaying = isPlaying && activeTrackId === currentTrack.id;

  const runGeneration = (cfg: {
    promptText: string;
    g: GenreId;
    m: MoodId;
    b: number;
    k: MusicalKey;
    md: 'vocal' | 'instrumental';
    dur: number;
    lyr: string;
    customTitle?: string;
  }) => {
    setIsGenerating(true);
    setGenStepIdx(0);

    const t1 = window.setTimeout(() => setGenStepIdx(1), 500);
    const t2 = window.setTimeout(() => setGenStepIdx(2), 1050);
    const t3 = window.setTimeout(() => setGenStepIdx(3), 1600);
    const t4 = window.setTimeout(() => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);

      const gDef = getGenreDefinition(cfg.g);
      const seed = Math.floor(1000 + Math.random() * 8999);
      const finalLyrics =
        cfg.lyr.trim() || generateLyricsForTrack(cfg.promptText, cfg.g, cfg.m, cfg.md);

      const newTrack: GeneratedTrack = {
        id: `track-${Date.now()}`,
        title: cfg.customTitle || generateTrackTitle(cfg.promptText, cfg.g, cfg.m),
        prompt: cfg.promptText.trim() || 'Composição original gerada no Estúdio Sonora IA',
        genre: cfg.g,
        mood: cfg.m,
        bpm: cfg.b,
        key: cfg.k,
        mode: cfg.md,
        durationSeconds: cfg.dur,
        lyrics: finalLyrics,
        createdAt: new Date().toISOString().slice(0, 10),
        seed,
        unlocked: false,
        palette: [gDef.accentFrom, gDef.accentTo, '#0A0B14'],
        plays: 1,
      };

      setLyrics(finalLyrics);
      setIsGenerating(false);
      onTrackGenerated(newTrack);
    }, 2150);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.clearTimeout(t4);
    };
  };

  useEffect(() => {
    if (!incomingPreset) return;
    const gDef = getGenreDefinition(incomingPreset.genre);
    const nextBpm = incomingPreset.bpm ?? gDef.defaultBpm;
    const nextMode = incomingPreset.mode ?? 'vocal';
    const nextLyrics =
      incomingPreset.lyrics ??
      generateLyricsForTrack(incomingPreset.prompt, incomingPreset.genre, incomingPreset.mood, nextMode);

    setPrompt(incomingPreset.prompt);
    setGenre(incomingPreset.genre);
    setMood(incomingPreset.mood);
    setMusicalKey(incomingPreset.key);
    setBpm(nextBpm);
    setMode(nextMode);
    setLyrics(nextLyrics);

    if (incomingPreset.autoGenerate) {
      runGeneration({
        promptText: incomingPreset.prompt,
        g: incomingPreset.genre,
        m: incomingPreset.mood,
        b: nextBpm,
        k: incomingPreset.key,
        md: nextMode,
        dur: 195,
        lyr: nextLyrics,
        customTitle: incomingPreset.title,
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [incomingPreset?.nonce]);

  const handleSelectGenre = (gId: GenreId) => {
    setGenre(gId);
    const def = getGenreDefinition(gId);
    setBpm(def.defaultBpm);
  };

  const handleInspire = () => {
    const pick = PROMPT_INSPIRATIONS[Math.floor(Math.random() * PROMPT_INSPIRATIONS.length)];
    const def = getGenreDefinition(pick.genre);
    setPrompt(pick.prompt);
    setGenre(pick.genre);
    setMood(pick.mood);
    setMusicalKey(pick.key);
    setBpm(def.defaultBpm);
    setLyrics(generateLyricsForTrack(pick.prompt, pick.genre, pick.mood, mode));
  };

  const handleGenerateLyrics = () => {
    setLyrics(generateLyricsForTrack(prompt, genre, mood, mode));
  };

  const handleDownloadWav = async () => {
    if (!currentTrack.unlocked || isExportingWav) return;
    setIsExportingWav(true);
    try {
      const blob = await renderTrackToWavBlob(currentTrack, stems);
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      const safeName = currentTrack.title
        .toLowerCase()
        .replace(/[^\p{L}\p{N}]+/gu, '-')
        .replace(/^-|-$/g, '');
      a.download = `${safeName || 'sonora-track'}-master-24bit.wav`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    } finally {
      setIsExportingWav(false);
    }
  };

  const handleDownloadLyrics = () => {
    const content = `${currentTrack.title}\nGênero: ${activeGenreDef.name} | ${currentTrack.bpm} BPM | Tom: ${currentTrack.key}\nGerada em Sonora AI Studio\n\n${currentTrack.lyrics}`;
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${currentTrack.title.toLowerCase().replace(/\s+/g, '-')}-letra.txt`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const previewLimit = currentTrack.unlocked ? currentTrack.durationSeconds : 30;
  const displayElapsed = activeTrackId === currentTrack.id ? elapsedSeconds : 0;
  const progressPct = Math.min(100, (displayElapsed / previewLimit) * 100);

  const stemLabels: Array<{ key: StemKey; label: string; desc: string }> = [
    { key: 'lead', label: currentTrack.mode === 'vocal' ? 'Voz / Lead' : 'Melodia Lead', desc: 'Canal 1' },
    { key: 'drums', label: 'Bateria & Groove', desc: 'Canal 2' },
    { key: 'bass', label: 'Sub-Bass 808', desc: 'Canal 3' },
    { key: 'chords', label: 'Harmonia & Pads', desc: 'Canal 4' },
  ];

  return (
    <section id="studio" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="font-mono-tech mb-2 inline-flex items-center gap-2 text-xs font-semibold tracking-widest text-[#FF3E6C] uppercase">
              <Sliders className="h-3.5 w-3.5" />
              <span>Estúdio Interativo Sonora</span>
            </div>
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Monte sua música nota por nota
            </h2>
          </div>
          <p className="max-w-md text-sm text-zinc-400">
            Ajuste o estilo, gere a letra e escute a síntese ao vivo no navegador. Só pague{' '}
            <strong className="text-white">{PRICE_FORMATTED}</strong> quando quiser baixar a faixa completa.
          </p>
        </div>

        {/* Main Studio Console Grid */}
        <div className="grid gap-6 lg:grid-cols-12">
          {/* LEFT RACK: Creation Controls */}
          <div className="rounded-3xl border border-white/10 bg-[#0D0E14] p-5 shadow-2xl sm:p-7 lg:col-span-7">
            {/* Mode Toggle + Inspire */}
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex rounded-xl border border-white/10 bg-[#060609] p-1">
                <button
                  type="button"
                  onClick={() => setMode('vocal')}
                  className={`flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
                    mode === 'vocal'
                      ? 'bg-white text-[#060609] shadow'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  <Mic className="h-3.5 w-3.5" />
                  <span>Completa com Voz IA</span>
                </button>
                <button
                  type="button"
                  onClick={() => setMode('instrumental')}
                  className={`flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
                    mode === 'instrumental'
                      ? 'bg-white text-[#060609] shadow'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  <Music2 className="h-3.5 w-3.5" />
                  <span>Instrumental / Beat</span>
                </button>
              </div>

              <button
                type="button"
                onClick={handleInspire}
                className="flex items-center gap-1.5 rounded-xl border border-white/12 bg-white/[0.04] px-3 py-2 text-xs font-medium text-zinc-200 transition hover:border-[#F5A623]/40 hover:text-[#F5A623]"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                <span>Inspirar ideia</span>
              </button>
            </div>

            {/* Prompt textarea */}
            <div className="mb-6">
              <label className="mb-2 block text-xs font-semibold tracking-wider text-zinc-300 uppercase">
                1. Descreva sua música ou história
              </label>
              <textarea
                rows={3}
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Ex: Um trap melódico sobre vencer obstáculos de madrugada, com piano triste e 808 pesado..."
                className="w-full resize-none rounded-2xl border border-white/10 bg-[#060609] px-4 py-3 text-sm text-white placeholder-zinc-600 transition focus:border-[#FF3E6C]/60 focus:outline-none"
              />
            </div>

            {/* Genre Picker */}
            <div className="mb-6">
              <div className="mb-2.5 flex items-center justify-between">
                <label className="text-xs font-semibold tracking-wider text-zinc-300 uppercase">
                  2. Gênero Musical
                </label>
                <span className="font-mono-tech text-[11px] text-zinc-500">{genreDef.tag}</span>
              </div>
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {GENRES.map((g) => {
                  const selected = g.id === genre;
                  return (
                    <button
                      key={g.id}
                      type="button"
                      onClick={() => handleSelectGenre(g.id)}
                      className={`group relative overflow-hidden rounded-xl border p-3 text-left transition ${
                        selected
                          ? 'border-white/35 bg-white/[0.08] shadow-lg'
                          : 'border-white/8 bg-[#060609]/70 hover:border-white/20 hover:bg-white/[0.04]'
                      }`}
                    >
                      <div
                        className="mb-2 h-1.5 w-8 rounded-full"
                        style={{ background: `linear-gradient(90deg, ${g.accentFrom}, ${g.accentTo})` }}
                      />
                      <div className="text-xs font-bold text-white">{g.name}</div>
                      <div className="font-mono-tech mt-0.5 text-[10px] text-zinc-400">
                        {g.defaultBpm} BPM
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Mood & Technical Controls */}
            <div className="mb-6 grid gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-2.5 block text-xs font-semibold tracking-wider text-zinc-300 uppercase">
                  3. Clima / Emoção
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {MOODS.map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setMood(m.id)}
                      className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-xs font-medium transition ${
                        mood === m.id
                          ? 'border-[#FF3E6C]/60 bg-[#FF3E6C]/15 text-white'
                          : 'border-white/8 bg-[#060609]/70 text-zinc-400 hover:border-white/20 hover:text-zinc-200'
                      }`}
                    >
                      <span>{m.emoji}</span>
                      <span>{m.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-4 rounded-2xl border border-white/8 bg-[#060609]/70 p-4">
                <div>
                  <div className="mb-1.5 flex items-center justify-between text-xs">
                    <span className="font-semibold text-zinc-300">Andamento (BPM)</span>
                    <span className="font-mono-tech font-bold text-[#F5A623]">{bpm} BPM</span>
                  </div>
                  <input
                    type="range"
                    min={68}
                    max={160}
                    value={bpm}
                    onChange={(e) => setBpm(Number(e.target.value))}
                    className="studio-slider w-full"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <span className="mb-1.5 block text-[11px] font-semibold text-zinc-400">Tom</span>
                    <div className="flex flex-wrap gap-1">
                      {MUSICAL_KEYS.map((k) => (
                        <button
                          key={k}
                          type="button"
                          onClick={() => setMusicalKey(k)}
                          className={`font-mono-tech rounded-md px-2 py-1 text-[11px] font-semibold transition ${
                            musicalKey === k
                              ? 'bg-[#00E5FF] text-[#060609]'
                              : 'bg-white/5 text-zinc-400 hover:bg-white/10'
                          }`}
                        >
                          {k}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <span className="mb-1.5 block text-[11px] font-semibold text-zinc-400">Duração Final</span>
                    <div className="flex flex-col gap-1">
                      {[
                        { label: '2:30 Radio', sec: 150 },
                        { label: '3:15 Padrão', sec: 195 },
                        { label: '4:00 Estendida', sec: 240 },
                      ].map((d) => (
                        <button
                          key={d.sec}
                          type="button"
                          onClick={() => setDurationSeconds(d.sec)}
                          className={`font-mono-tech rounded-md px-2 py-1 text-left text-[11px] transition ${
                            durationSeconds === d.sec
                              ? 'bg-white/15 font-semibold text-white'
                              : 'text-zinc-400 hover:bg-white/5'
                          }`}
                        >
                          {d.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Lyrics Box */}
            <div className="mb-6">
              <div className="mb-2 flex items-center justify-between">
                <label className="text-xs font-semibold tracking-wider text-zinc-300 uppercase">
                  4. Letra / Estrutura da Faixa
                </label>
                <button
                  type="button"
                  onClick={handleGenerateLyrics}
                  className="flex items-center gap-1.5 rounded-lg border border-[#00E5FF]/30 bg-[#00E5FF]/10 px-2.5 py-1 text-[11px] font-semibold text-[#00E5FF] transition hover:bg-[#00E5FF]/20"
                >
                  <Wand2 className="h-3 w-3" />
                  <span>Escrever Letra com IA</span>
                </button>
              </div>
              <textarea
                rows={4}
                value={lyrics}
                onChange={(e) => setLyrics(e.target.value)}
                className="font-mono-tech w-full resize-none rounded-2xl border border-white/10 bg-[#060609] px-4 py-3 text-xs leading-relaxed text-zinc-200 focus:border-[#00E5FF]/50 focus:outline-none"
              />
            </div>

            {/* Generate CTA */}
            <button
              type="button"
              disabled={isGenerating}
              onClick={() =>
                runGeneration({
                  promptText: prompt,
                  g: genre,
                  m: mood,
                  b: bpm,
                  k: musicalKey,
                  md: mode,
                  dur: durationSeconds,
                  lyr: lyrics,
                })
              }
              className="relative flex w-full items-center justify-center gap-2.5 overflow-hidden rounded-2xl bg-gradient-to-r from-[#FF3E6C] via-[#FF5E5B] to-[#F5A623] px-6 py-4 text-base font-extrabold text-white shadow-xl shadow-[#FF3E6C]/25 transition hover:brightness-110 disabled:cursor-wait disabled:opacity-80"
            >
              {isGenerating ? (
                <>
                  <Disc className="h-5 w-5 animate-spin" />
                  <span>{GENERATION_STEPS[genStepIdx]}</span>
                </>
              ) : (
                <>
                  <Sparkles className="h-5 w-5" />
                  <span>Gerar Música com IA (Prévia Grátis)</span>
                </>
              )}
            </button>
          </div>

          {/* RIGHT DECK: Mastering & Unlock */}
          <div className="flex flex-col justify-between rounded-3xl border border-white/12 bg-gradient-to-b from-[#13151F] to-[#0B0C11] p-5 shadow-2xl sm:p-7 lg:col-span-5">
            <div>
              {/* Deck Header */}
              <div className="mb-5 flex items-center justify-between border-b border-white/8 pb-4">
                <div className="flex items-center gap-2">
                  <span
                    className={`h-2.5 w-2.5 rounded-full ${
                      isCurrentPlaying ? 'bg-[#10B981] shadow-[0_0_10px_#10B981]' : 'bg-zinc-600'
                    }`}
                  />
                  <span className="font-mono-tech text-xs font-semibold tracking-wider text-zinc-300 uppercase">
                    Master Deck
                  </span>
                </div>
                {currentTrack.unlocked ? (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#10B981]/35 bg-[#10B981]/15 px-3 py-1 text-[11px] font-bold text-[#34D399]">
                    <Unlock className="h-3 w-3" />
                    Master Completa Liberada
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F5A623]/35 bg-[#F5A623]/12 px-3 py-1 text-[11px] font-bold text-[#F5A623]">
                    <Lock className="h-3 w-3" />
                    Prévia Grátis (30s)
                  </span>
                )}
              </div>

              {/* Cover + Metadata */}
              <div className="mb-5 flex flex-col items-center gap-5 sm:flex-row">
                <AlbumArtwork
                  title={currentTrack.title}
                  palette={currentTrack.palette}
                  seed={currentTrack.seed}
                  isPlaying={isCurrentPlaying}
                  size="lg"
                />
                <div className="min-w-0 flex-1 text-center sm:text-left">
                  <span
                    className={`inline-block rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${activeGenreDef.badgeColor}`}
                  >
                    {activeGenreDef.name}
                  </span>
                  <h3 className="font-display mt-2 truncate text-2xl font-extrabold text-white">
                    {currentTrack.title}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs text-zinc-400">“{currentTrack.prompt}”</p>
                  <div className="font-mono-tech mt-3 flex flex-wrap justify-center gap-2 text-[11px] text-zinc-300 sm:justify-start">
                    <span className="rounded-md bg-white/6 px-2 py-1">{currentTrack.bpm} BPM</span>
                    <span className="rounded-md bg-white/6 px-2 py-1">Tom {currentTrack.key}</span>
                    <span className="rounded-md bg-white/6 px-2 py-1">
                      {formatTime(currentTrack.durationSeconds)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Live Spectrum Canvas */}
              <SpectrumVisualizer
                isPlaying={isCurrentPlaying}
                accentFrom={currentTrack.palette[0]}
                accentTo={currentTrack.palette[1]}
                height={88}
              />

              {/* Transport Controls */}
              <div className="mt-4 rounded-2xl border border-white/8 bg-[#060609]/80 p-3.5">
                <div className="mb-2.5 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onTogglePlay(currentTrack)}
                      className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#060609] shadow-lg transition hover:scale-105"
                      aria-label={isCurrentPlaying ? 'Pausar' : 'Tocar'}
                    >
                      {isCurrentPlaying ? (
                        <Pause className="h-4 w-4 fill-current" />
                      ) : (
                        <Play className="ml-0.5 h-4 w-4 fill-current" />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={onStop}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-zinc-300 transition hover:bg-white/10"
                      aria-label="Parar"
                    >
                      <Square className="h-3.5 w-3.5 fill-current" />
                    </button>
                  </div>

                  <div className="font-mono-tech text-xs text-zinc-300">
                    <span>{formatTime(displayElapsed)}</span>
                    <span className="text-zinc-600"> / </span>
                    <span className="text-zinc-400">
                      {formatTime(previewLimit)}
                      {!currentTrack.unlocked && ' (prévia)'}
                    </span>
                  </div>
                </div>

                <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full transition-all duration-150"
                    style={{
                      width: `${progressPct}%`,
                      background: `linear-gradient(90deg, ${currentTrack.palette[0]}, ${currentTrack.palette[1]})`,
                    }}
                  />
                </div>
              </div>

              {/* Live Stem Mixer */}
              <div className="mt-4">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-[11px] font-semibold tracking-wider text-zinc-400 uppercase">
                    Mixer de Stems Ao Vivo (clique para solar/mutar)
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {stemLabels.map((st) => {
                    const active = stems[st.key];
                    return (
                      <button
                        key={st.key}
                        type="button"
                        onClick={() => onToggleStem(st.key)}
                        className={`flex items-center justify-between rounded-xl border px-3 py-2 text-left transition ${
                          active
                            ? 'border-white/18 bg-white/[0.06] text-white'
                            : 'border-white/5 bg-[#060609]/60 text-zinc-500 opacity-65'
                        }`}
                      >
                        <div>
                          <div className="text-xs font-semibold">{st.label}</div>
                          <div className="font-mono-tech text-[10px] text-zinc-500">{st.desc}</div>
                        </div>
                        <span
                          className={`h-2.5 w-2.5 rounded-full ${
                            active ? 'bg-[#00E5FF] shadow-[0_0_8px_#00E5FF]' : 'bg-zinc-700'
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Lyrics Preview */}
              <div className="mt-4 rounded-2xl border border-white/8 bg-[#060609]/70 p-3.5">
                <div className="mb-1.5 flex items-center justify-between text-[11px] font-semibold text-zinc-400 uppercase">
                  <span>Letra Sincronizada</span>
                  <span className="font-mono-tech text-zinc-500">PT-BR</span>
                </div>
                <pre className="max-h-28 overflow-y-auto font-sans text-xs leading-relaxed whitespace-pre-wrap text-zinc-300">
                  {currentTrack.lyrics}
                </pre>
              </div>
            </div>

            {/* Bottom Paywall / Export Card */}
            <div className="mt-5 border-t border-white/10 pt-5">
              {currentTrack.unlocked ? (
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-xs text-[#34D399]">
                    <Check className="h-4 w-4" />
                    <span>Licença Comercial 100% liberada • Pronta para Spotify, YouTube & TikTok</span>
                  </div>
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    <button
                      type="button"
                      disabled={isExportingWav}
                      onClick={handleDownloadWav}
                      className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#10B981] to-[#00E5FF] px-4 py-3 text-xs font-extrabold text-[#060609] shadow-lg transition hover:brightness-110 disabled:opacity-60"
                    >
                      <Download className="h-4 w-4" />
                      <span>{isExportingWav ? 'Renderizando WAV...' : 'Baixar Áudio WAV'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleDownloadLyrics}
                      className="flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-xs font-bold text-white transition hover:bg-white/10"
                    >
                      <FileText className="h-4 w-4 text-[#F5A623]" />
                      <span>Baixar Letra (.txt)</span>
                    </button>
                  </div>
                </div>
              ) : (
                <div className="rounded-2xl border border-[#F5A623]/30 bg-gradient-to-r from-[#FF3E6C]/10 via-[#F5A623]/10 to-transparent p-4">
                  <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                    <div>
                      <div className="text-xs font-bold text-white">
                        Desbloqueie a Música Completa + Stems
                      </div>
                      <p className="mt-0.5 text-[11px] text-zinc-400">
                        WAV 24-bit + MP3 + 4 Stems + Direitos Comerciais
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRequestUnlock(currentTrack)}
                      className="shrink-0 rounded-xl bg-white px-4 py-2.5 text-xs font-extrabold text-[#060609] shadow-lg transition hover:scale-[1.03]"
                    >
                      Liberar por {PRICE_FORMATTED}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
