import { useState } from 'react';
import { Check, Copy, CreditCard, Lock, QrCode, ShieldCheck, Sparkles, X } from 'lucide-react';
import { PRICE_FORMATTED, getGenreDefinition } from '../data/presets';
import type { GeneratedTrack } from '../types/music';
import { AlbumArtwork } from './AlbumArtwork';

interface CheckoutModalProps {
  track: GeneratedTrack | null;
  onClose: () => void;
  onConfirmUnlock: (trackId: string) => void;
}

export function CheckoutModal({ track, onClose, onConfirmUnlock }: CheckoutModalProps) {
  const [method, setMethod] = useState<'pix' | 'card'>('pix');
  const [copiedPix, setCopiedPix] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  if (!track) return null;

  const genreDef = getGenreDefinition(track.genre);
  const fakePixCode = `00020126580014br.gov.bcb.pix0136sonora-studio-${track.seed}52040000530398654049.995802BR5913SONORA STUDIO6009SAO PAULO62070503***6304B14F`;

  const handleCopyPix = () => {
    void navigator.clipboard?.writeText(fakePixCode);
    setCopiedPix(true);
    window.setTimeout(() => setCopiedPix(false), 2000);
  };

  const handleComplete = () => {
    setIsProcessing(true);
    window.setTimeout(() => {
      setIsProcessing(false);
      onConfirmUnlock(track.id);
    }, 900);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md">
      <div className="relative w-full max-w-lg overflow-hidden rounded-3xl border border-white/15 bg-[#0E1017] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-[#F5A623]" />
            <span className="font-display text-base font-bold text-white">
              Desbloquear Master Completa
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-1.5 text-zinc-400 transition hover:bg-white/10 hover:text-white"
            aria-label="Fechar checkout"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6">
          {/* Track Summary */}
          <div className="mb-5 flex items-center gap-4 rounded-2xl border border-white/10 bg-[#07080C] p-3.5">
            <AlbumArtwork
              title={track.title}
              palette={track.palette}
              seed={track.seed}
              size="sm"
            />
            <div className="min-w-0 flex-1">
              <div className="truncate font-display text-base font-bold text-white">{track.title}</div>
              <div className="font-mono-tech text-[11px] text-zinc-400">
                {genreDef.name} • {track.bpm} BPM • WAV + Stems + Licença
              </div>
            </div>
            <div className="text-right">
              <div className="font-display text-xl font-extrabold text-[#F5A623]">{PRICE_FORMATTED}</div>
              <div className="text-[10px] text-zinc-500">taxa única</div>
            </div>
          </div>

          {/* Payment Method Tabs */}
          <div className="mb-5 grid grid-cols-2 gap-2 rounded-xl border border-white/10 bg-[#07080C] p-1">
            <button
              type="button"
              onClick={() => setMethod('pix')}
              className={`flex items-center justify-center gap-2 rounded-lg py-2.5 text-xs font-bold transition ${
                method === 'pix' ? 'bg-white text-[#060609]' : 'text-zinc-400 hover:text-white'
              }`}
            >
              <QrCode className="h-4 w-4" />
              <span>Pix Instantâneo</span>
            </button>
            <button
              type="button"
              onClick={() => setMethod('card')}
              className={`flex items-center justify-center gap-2 rounded-lg py-2.5 text-xs font-bold transition ${
                method === 'card' ? 'bg-white text-[#060609]' : 'text-zinc-400 hover:text-white'
              }`}
            >
              <CreditCard className="h-4 w-4" />
              <span>Cartão de Crédito</span>
            </button>
          </div>

          {method === 'pix' ? (
            <div className="space-y-4">
              <div className="flex flex-col items-center rounded-2xl border border-white/10 bg-[#07080C] p-5 text-center">
                {/* Deterministic crisp QR SVG visual */}
                <div className="mb-3 rounded-2xl bg-white p-3">
                  <svg viewBox="0 0 100 100" className="h-32 w-32 text-[#060609]">
                    <rect x="6" y="6" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="5" />
                    <rect x="13" y="13" width="12" height="12" fill="currentColor" />
                    <rect x="68" y="6" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="5" />
                    <rect x="75" y="13" width="12" height="12" fill="currentColor" />
                    <rect x="6" y="68" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="5" />
                    <rect x="13" y="75" width="12" height="12" fill="currentColor" />
                    <rect x="42" y="12" width="8" height="8" fill="currentColor" />
                    <rect x="52" y="24" width="8" height="8" fill="currentColor" />
                    <rect x="40" y="40" width="20" height="20" fill="currentColor" />
                    <rect x="12" y="46" width="12" height="8" fill="currentColor" />
                    <rect x="68" y="44" width="12" height="10" fill="currentColor" />
                    <rect x="44" y="70" width="10" height="14" fill="currentColor" />
                    <rect x="66" y="68" width="14" height="14" fill="currentColor" />
                    <rect x="84" y="80" width="10" height="14" fill="currentColor" />
                  </svg>
                </div>
                <p className="text-xs text-zinc-300">
                  Escaneie o QR Code ou copie o código Pix abaixo para liberar na hora.
                </p>
                <button
                  type="button"
                  onClick={handleCopyPix}
                  className="mt-3 flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-white/10"
                >
                  {copiedPix ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#10B981]" />
                      <span>Código Pix Copiado!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-[#00E5FF]" />
                      <span>Copiar Pix Copia e Cola</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-3 rounded-2xl border border-white/10 bg-[#07080C] p-4">
              <div>
                <label className="mb-1 block text-[11px] font-semibold text-zinc-400">
                  Número do Cartão
                </label>
                <input
                  type="text"
                  defaultValue="4532 •••• •••• 8841"
                  className="font-mono-tech w-full rounded-xl border border-white/10 bg-[#0D0E14] px-3 py-2 text-xs text-white focus:border-white/30 focus:outline-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-[11px] font-semibold text-zinc-400">Validade</label>
                  <input
                    type="text"
                    defaultValue="09/29"
                    className="font-mono-tech w-full rounded-xl border border-white/10 bg-[#0D0E14] px-3 py-2 text-xs text-white focus:border-white/30 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[11px] font-semibold text-zinc-400">CVV</label>
                  <input
                    type="text"
                    defaultValue="742"
                    className="font-mono-tech w-full rounded-xl border border-white/10 bg-[#0D0E14] px-3 py-2 text-xs text-white focus:border-white/30 focus:outline-none"
                  />
                </div>
              </div>
            </div>
          )}

          <button
            type="button"
            disabled={isProcessing}
            onClick={handleComplete}
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#10B981] to-[#00E5FF] py-3.5 text-sm font-extrabold text-[#060609] shadow-lg transition hover:brightness-110 disabled:opacity-70"
          >
            <Lock className="h-4 w-4" />
            <span>
              {isProcessing
                ? 'Validando pagamento...'
                : `Confirmar & Liberar Música (${PRICE_FORMATTED})`}
            </span>
          </button>

          <div className="mt-3 flex items-center justify-center gap-1.5 text-[11px] text-zinc-500">
            <ShieldCheck className="h-3.5 w-3.5 text-[#10B981]" />
            <span>Ambiente demonstrativo • Liberação instantânea para download WAV real</span>
          </div>
        </div>
      </div>
    </div>
  );
}
