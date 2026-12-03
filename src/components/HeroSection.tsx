import { useState } from 'react';
import { ArrowRight, CheckCircle2, Headphones, Pause, Play, Sparkles, Volume2, Wand2 } from 'lucide-react';
import {
  PRICE_FORMATTED,
  PROMPT_INSPIRATIONS,
  SHOWCASE_TRACKS,
  getGenreDefinition,
} from '../data/presets';
import type { GeneratedTrack, GenreId, MoodId, MusicalKey } from '../types/music';
import { AlbumArtwork } from './AlbumArtwork';

interface HeroSectionProps {
  onQuickCreate: (preset: {
    prompt: string;
    genre: GenreId;
    mood: MoodId;
    key: MusicalKey;
  }) => void;
  activeTrackId: string | null;
  isPlaying: boolean;
  onTogglePlay: (track: GeneratedTrack) => void;
}

export function HeroSection({
  onQuickCreate,
  activeTrackId,
  isPlaying,
  onTogglePlay,
}: HeroSectionProps) {
  const [quickPrompt, setQuickPrompt] = useState(PROMPT_INSPIRATIONS[0].prompt);
  const [selectedPresetIdx, setSelectedPresetIdx] = useState(0);

  const featuredTrack = SHOWCASE_TRACKS[0];
  const featuredGenre = getGenreDefinition(featuredTrack.genre);
  const isFeaturedPlaying = isPlaying && activeTrackId === featuredTrack.id;

  const handleHeroSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const base = PROMPT_INSPIRATIONS[selectedPresetIdx] ?? PROMPT_INSPIRATIONS[0];
    onQuickCreate({
      prompt: quickPrompt.trim() || base.prompt,
      genre: base.genre,
      mood: base.mood,
      key: base.key,
    });
  };

  return (
    <section id="top" className="relative overflow-hidden border-b border-white/8 pt-12 pb-16 sm:pt-16 sm:pb-24">
      {/* Ambient studio lighting */}
      <div className="pointer-events-none absolute -top-40 left-1/4 h-[460px] w-[460px] rounded-full bg-[#FF3E6C]/15 blur-[130px] animate-pulse-glow" />
      <div className="pointer-events-none absolute top-10 right-1/6 h-[380px] w-[380px] rounded-full bg-[#F5A623]/12 blur-[120px]" />
      <div className="studio-grid-bg pointer-events-none absolute inset-0 opacity-60" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Copy & Quick Prompt */}
          <div className="lg:col-span-7">
            <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1.5 text-xs backdrop-blur-md">
              <span className="flex h-2 w-2 rounded-full bg-[#10B981] shadow-[0_0_8px_#10B981]" />
              <span className="font-medium text-zinc-200">Motor Sonora v4.2 ativo</span>
              <span className="text-zinc-500">•</span>
              <span className="font-mono-tech font-semibold text-[#F5A623]">
                APENAS {PRICE_FORMATTED} / MÚSICA
              </span>
            </div>

            <h1 className="font-display text-4xl leading-[1.04] font-extrabold tracking-tight text-white sm:text-6xl lg:text-[64px]">
              Sua ideia vira{' '}
              <span className="font-serif-accent bg-gradient-to-r from-[#FF3E6C] via-[#F5A623] to-[#00E5FF] bg-clip-text font-normal italic text-transparent">
                música de estúdio
              </span>{' '}
              em segundos.
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-lg">
              Descreva o estilo, gere letras com IA, ouça sua prévia grátis em tempo real e baixe a faixa
              masterizada em <strong className="text-white">WAV + Stems + Direitos Comerciais</strong> por{' '}
              <span className="font-mono-tech rounded-md bg-[#F5A623]/15 px-2 py-0.5 font-semibold text-[#F5A623]">
                {PRICE_FORMATTED}
              </span>{' '}
              sem mensalidade.
            </p>

            {/* Quick Prompt Bar */}
            <form
              onSubmit={handleHeroSubmit}
              className="mt-8 rounded-2xl border border-white/12 bg-[#0D0E14]/90 p-2 shadow-2xl shadow-black/60 backdrop-blur-xl"
            >
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                <div className="flex flex-1 items-center gap-3 px-3 py-2">
                  <Wand2 className="h-5 w-5 shrink-0 text-[#FF3E6C]" />
                  <input
                    type="text"
                    value={quickPrompt}
                    onChange={(e) => setQuickPrompt(e.target.value)}
                    placeholder="Ex: Trap melódico sobre vencer na madrugada..."
                    className="w-full bg-transparent text-sm text-white placeholder-zinc-500 focus:outline-none sm:text-base"
                  />
                </div>
                <button
                  type="submit"
                  className="flex shrink-0 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#FF3E6C] to-[#F5A623] px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#FF3E6C]/25 transition hover:brightness-110 active:scale-[0.99]"
                >
                  <Sparkles className="h-4 w-4" />
                  <span>Gerar Prévia Grátis</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-2 flex flex-wrap items-center gap-1.5 border-t border-white/6 px-2 pt-2.5 pb-1">
                <span className="mr-1 text-[11px] font-medium text-zinc-500">Testar ideia:</span>
                {PROMPT_INSPIRATIONS.map((item, idx) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => {
                      setSelectedPresetIdx(idx);
                      setQuickPrompt(item.prompt);
                    }}
                    className={`rounded-lg px-2.5 py-1 text-[11px] font-medium transition ${
                      selectedPresetIdx === idx
                        ? 'border border-[#FF3E6C]/40 bg-[#FF3E6C]/15 text-white'
                        : 'border border-white/8 bg-white/[0.03] text-zinc-400 hover:border-white/20 hover:text-zinc-200'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </form>

            {/* Trust indicators */}
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs text-zinc-400">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#10B981]" />
                <span>Prévia gratuita ilimitada</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#10B981]" />
                <span>Pague {PRICE_FORMATTED} só se gostar</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#10B981]" />
                <span>100% livre de royalties (Spotify / YouTube)</span>
              </div>
            </div>
          </div>

          {/* Right Live Interactive Studio Deck Preview */}
          <div className="lg:col-span-5">
            <div className="relative rounded-3xl border border-white/12 bg-gradient-to-b from-[#13141D]/95 to-[#0B0C11]/95 p-6 shadow-2xl shadow-black/70">
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Headphones className="h-4 w-4 text-[#00E5FF]" />
                  <span className="font-mono-tech text-[11px] tracking-wider text-zinc-400 uppercase">
                    Exemplo Real • Sintetizado Ao Vivo
                  </span>
                </div>
                <span className="font-mono-tech rounded-full border border-[#10B981]/30 bg-[#10B981]/10 px-2.5 py-0.5 text-[10px] font-semibold text-[#34D399]">
                  {PRICE_FORMATTED}
                </span>
              </div>

              <div className="flex items-center gap-5">
                <AlbumArtwork
                  title={featuredTrack.title}
                  palette={featuredTrack.palette}
                  seed={featuredTrack.seed}
                  isPlaying={isFeaturedPlaying}
                  size="md"
                />
                <div className="min-w-0 flex-1">
                  <span
                    className={`inline-block rounded-full border px-2.5 py-0.5 text-[10px] font-semibold ${featuredGenre.badgeColor}`}
                  >
                    {featuredGenre.name}
                  </span>
                  <h3 className="font-display mt-1.5 truncate text-xl font-bold text-white">
                    {featuredTrack.title}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-zinc-400">
                    “{featuredTrack.prompt}”
                  </p>
                </div>
              </div>

              {/* Audio Visualizer Bars */}
              <div className="mt-6 flex h-14 items-end gap-1 rounded-xl border border-white/8 bg-[#060609]/80 px-3 py-2.5">
                {Array.from({ length: 28 }).map((_, i) => (
                  <div
                    key={i}
                    className={`flex-1 rounded-full bg-gradient-to-t from-[#9D4EDD] to-[#00E5FF] transition-all ${
                      isFeaturedPlaying ? 'eq-bar opacity-95' : 'opacity-30'
                    }`}
                    style={{
                      height: isFeaturedPlaying ? `${28 + ((i * 23) % 70)}%` : `${18 + ((i * 17) % 35)}%`,
                      animationDelay: `${(i % 7) * 0.11}s`,
                      animationDuration: `${0.65 + (i % 5) * 0.14}s`,
                    }}
                  />
                ))}
              </div>

              <div className="mt-5 flex items-center justify-between gap-4">
                <div className="font-mono-tech flex items-center gap-3 text-[11px] text-zinc-400">
                  <span>{featuredTrack.bpm} BPM</span>
                  <span>•</span>
                  <span>Tom {featuredTrack.key}</span>
                  <span>•</span>
                  <span className="flex items-center gap-1 text-zinc-300">
                    <Volume2 className="h-3.5 w-3.5 text-[#00E5FF]" />
                    Web Audio
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => onTogglePlay(featuredTrack)}
                  className="flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-bold text-[#060609] transition hover:scale-105"
                >
                  {isFeaturedPlaying ? (
                    <>
                      <Pause className="h-3.5 w-3.5 fill-current" />
                      <span>Pausar</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-3.5 w-3.5 fill-current" />
                      <span>Ouvir Agora</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
