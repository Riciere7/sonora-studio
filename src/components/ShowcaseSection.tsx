import { Headphones, Pause, Play, Repeat, Sparkles } from 'lucide-react';
import { PRICE_FORMATTED, SHOWCASE_TRACKS, getGenreDefinition } from '../data/presets';
import type { GeneratedTrack } from '../types/music';
import { AlbumArtwork } from './AlbumArtwork';

interface ShowcaseSectionProps {
  activeTrackId: string | null;
  isPlaying: boolean;
  onTogglePlay: (track: GeneratedTrack) => void;
  onRemixTrack: (track: GeneratedTrack) => void;
}

export function ShowcaseSection({
  activeTrackId,
  isPlaying,
  onTogglePlay,
  onRemixTrack,
}: ShowcaseSectionProps) {
  return (
    <section id="explorar" className="border-t border-white/8 bg-[#08090D] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="font-mono-tech mb-2 inline-flex items-center gap-2 text-xs font-semibold tracking-widest text-[#00E5FF] uppercase">
              <Headphones className="h-3.5 w-3.5" />
              <span>Vitrine da Comunidade</span>
            </div>
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Músicas reais criadas por {PRICE_FORMATTED}
            </h2>
          </div>
          <p className="max-w-md text-sm text-zinc-400">
            Clique em Play para ouvir a síntese ao vivo ou remixe qualquer faixa diretamente no seu estúdio.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {SHOWCASE_TRACKS.map((track) => {
            const gDef = getGenreDefinition(track.genre);
            const active = isPlaying && activeTrackId === track.id;

            return (
              <div
                key={track.id}
                className={`group relative overflow-hidden rounded-3xl border p-5 transition ${
                  active
                    ? 'border-[#00E5FF]/45 bg-[#121521] shadow-xl shadow-[#00E5FF]/10'
                    : 'border-white/10 bg-[#0D0E14] hover:border-white/20'
                }`}
              >
                <div className="flex items-start gap-4">
                  <div className="relative">
                    <AlbumArtwork
                      title={track.title}
                      palette={track.palette}
                      seed={track.seed}
                      isPlaying={active}
                      size="md"
                    />
                    <button
                      type="button"
                      onClick={() => onTogglePlay(track)}
                      aria-label={active ? `Pausar ${track.title}` : `Tocar ${track.title}`}
                      className="absolute inset-0 flex items-center justify-center rounded-2xl bg-black/40 opacity-0 backdrop-blur-[2px] transition group-hover:opacity-100"
                    >
                      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#060609] shadow-xl">
                        {active ? (
                          <Pause className="h-4 w-4 fill-current" />
                        ) : (
                          <Play className="ml-0.5 h-4 w-4 fill-current" />
                        )}
                      </span>
                    </button>
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`rounded-full border px-2.5 py-0.5 text-[10px] font-semibold ${gDef.badgeColor}`}
                      >
                        {gDef.name}
                      </span>
                      <span className="font-mono-tech text-[11px] text-zinc-500">
                        {track.plays?.toLocaleString('pt-BR')} plays
                      </span>
                    </div>

                    <h3 className="font-display mt-2 truncate text-xl font-bold text-white">
                      {track.title}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-zinc-400">
                      “{track.prompt}”
                    </p>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                      <div className="font-mono-tech flex items-center gap-2 text-[11px] text-zinc-400">
                        <span>{track.author}</span>
                        <span>•</span>
                        <span>{track.bpm} BPM</span>
                        <span>•</span>
                        <span>{track.key}</span>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onTogglePlay(track)}
                          className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold transition ${
                            active
                              ? 'bg-[#00E5FF] text-[#060609]'
                              : 'bg-white/10 text-white hover:bg-white/20'
                          }`}
                        >
                          {active ? (
                            <>
                              <Pause className="h-3 w-3 fill-current" />
                              <span>Tocando</span>
                            </>
                          ) : (
                            <>
                              <Play className="h-3 w-3 fill-current" />
                              <span>Ouvir</span>
                            </>
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={() => onRemixTrack(track)}
                          className="flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-3 py-1.5 text-xs font-semibold text-zinc-200 transition hover:border-[#F5A623]/40 hover:text-[#F5A623]"
                        >
                          <Repeat className="h-3 w-3" />
                          <span>Remixar</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-8 flex items-center justify-center">
          <a
            href="#studio"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-2.5 text-xs font-bold text-white transition hover:border-white/30 hover:bg-white/10"
          >
            <Sparkles className="h-4 w-4 text-[#FF3E6C]" />
            <span>Criar minha própria música agora</span>
          </a>
        </div>
      </div>
    </section>
  );
}
