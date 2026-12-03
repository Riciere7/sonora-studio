import { useState } from 'react';
import { Download, FolderHeart, Lock, Pause, Play, Trash2, Unlock, X } from 'lucide-react';
import { renderTrackToWavBlob } from '../audio/synthEngine';
import { PRICE_FORMATTED, getGenreDefinition } from '../data/presets';
import type { GeneratedTrack, StemState } from '../types/music';
import { AlbumArtwork } from './AlbumArtwork';

interface LibraryDrawerProps {
  open: boolean;
  tracks: GeneratedTrack[];
  activeTrackId: string | null;
  isPlaying: boolean;
  stems: StemState;
  onClose: () => void;
  onTogglePlay: (track: GeneratedTrack) => void;
  onSelectTrack: (track: GeneratedTrack) => void;
  onRequestUnlock: (track: GeneratedTrack) => void;
  onDeleteTrack: (trackId: string) => void;
}

export function LibraryDrawer({
  open,
  tracks,
  activeTrackId,
  isPlaying,
  stems,
  onClose,
  onTogglePlay,
  onSelectTrack,
  onRequestUnlock,
  onDeleteTrack,
}: LibraryDrawerProps) {
  const [downloadingId, setDownloadingId] = useState<string | null>(null);

  if (!open) return null;

  const handleDownload = async (track: GeneratedTrack) => {
    setDownloadingId(track.id);
    try {
      const blob = await renderTrackToWavBlob(track, stems);
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${track.title.toLowerCase().replace(/\s+/g, '-')}-sonora.wav`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    } finally {
      setDownloadingId(null);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-sm">
      <div className="flex h-full w-full max-w-md flex-col border-l border-white/12 bg-[#0B0C11] shadow-2xl">
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
          <div className="flex items-center gap-2.5">
            <FolderHeart className="h-5 w-5 text-[#F5A623]" />
            <div>
              <h2 className="font-display text-lg font-bold text-white">Minha Biblioteca</h2>
              <p className="text-[11px] text-zinc-400">
                {tracks.length} {tracks.length === 1 ? 'música criada' : 'músicas criadas'} neste dispositivo
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-1.5 text-zinc-400 transition hover:bg-white/10 hover:text-white"
            aria-label="Fechar biblioteca"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 space-y-3 overflow-y-auto p-5">
          {tracks.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-white/12 p-8 text-center text-sm text-zinc-400">
              Você ainda não gerou nenhuma música. Crie sua primeira faixa no Estúdio!
            </div>
          ) : (
            tracks.map((track) => {
              const gDef = getGenreDefinition(track.genre);
              const active = isPlaying && activeTrackId === track.id;

              return (
                <div
                  key={track.id}
                  className="rounded-2xl border border-white/10 bg-[#11131C] p-3.5 transition hover:border-white/20"
                >
                  <div className="flex items-center gap-3.5">
                    <AlbumArtwork
                      title={track.title}
                      palette={track.palette}
                      seed={track.seed}
                      isPlaying={active}
                      size="sm"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            onSelectTrack(track);
                            onClose();
                          }}
                          className="truncate text-left font-display text-sm font-bold text-white hover:underline"
                        >
                          {track.title}
                        </button>
                        {track.unlocked ? (
                          <Unlock className="h-3.5 w-3.5 shrink-0 text-[#34D399]" />
                        ) : (
                          <Lock className="h-3.5 w-3.5 shrink-0 text-[#F5A623]" />
                        )}
                      </div>
                      <div className="font-mono-tech mt-0.5 text-[11px] text-zinc-400">
                        {gDef.name} • {track.bpm} BPM • {track.key}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onTogglePlay(track)}
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-[#060609] transition hover:scale-105"
                      aria-label={active ? 'Pausar' : 'Tocar'}
                    >
                      {active ? (
                        <Pause className="h-3.5 w-3.5 fill-current" />
                      ) : (
                        <Play className="ml-0.5 h-3.5 w-3.5 fill-current" />
                      )}
                    </button>
                  </div>

                  <div className="mt-3 flex items-center justify-between border-t border-white/8 pt-2.5">
                    {track.unlocked ? (
                      <button
                        type="button"
                        disabled={downloadingId === track.id}
                        onClick={() => handleDownload(track)}
                        className="flex items-center gap-1.5 rounded-lg bg-[#10B981]/15 px-3 py-1.5 text-xs font-bold text-[#34D399] transition hover:bg-[#10B981]/25"
                      >
                        <Download className="h-3.5 w-3.5" />
                        <span>{downloadingId === track.id ? 'Gerando WAV...' : 'Baixar WAV'}</span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onRequestUnlock(track)}
                        className="rounded-lg bg-[#F5A623]/15 px-3 py-1.5 text-xs font-bold text-[#F5A623] transition hover:bg-[#F5A623]/25"
                      >
                        Liberar por {PRICE_FORMATTED}
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => onDeleteTrack(track.id)}
                      className="rounded-lg p-1.5 text-zinc-500 transition hover:bg-white/5 hover:text-rose-400"
                      aria-label="Remover música"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
