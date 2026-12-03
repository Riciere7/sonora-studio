import { useState } from 'react';
import {
  Check,
  ChevronDown,
  Crown,
  Disc3,
  Layers,
  ShieldCheck,
  Sparkles,
  Wand2,
  Zap,
} from 'lucide-react';
import { FAQ_ITEMS, PRICE_FORMATTED } from '../data/presets';

interface PricingAndFaqProps {
  onJumpToStudio: () => void;
}

export function PricingAndFaq({ onJumpToStudio }: PricingAndFaqProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <>
      {/* How it works + Pricing */}
      <section id="preco" className="relative border-t border-white/8 py-16 sm:py-24">
        <div className="pointer-events-none absolute top-1/3 left-1/2 h-[380px] w-[520px] -translate-x-1/2 rounded-full bg-[#FF3E6C]/10 blur-[140px]" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* 3 Steps */}
          <div className="mb-20">
            <div className="mb-10 text-center">
              <span className="font-mono-tech text-xs font-semibold tracking-widest text-[#F5A623] uppercase">
                Fluxo sem atrito
              </span>
              <h2 className="font-display mt-2 text-3xl font-extrabold text-white sm:text-4xl">
                Do pensamento ao Spotify em 3 passos
              </h2>
            </div>

            <div className="grid gap-5 md:grid-cols-3">
              {[
                {
                  step: '01',
                  icon: Wand2,
                  title: 'Descreva ou cole sua letra',
                  desc: 'Escolha o gênero, clima, BPM e tom musical — ou deixe nossa IA escrever a letra completa para você.',
                },
                {
                  step: '02',
                  icon: Layers,
                  title: 'Ouça a prévia & ajuste stems',
                  desc: 'Escute na hora, mute bateria, baixo ou voz para testar variações quantas vezes quiser sem custo.',
                },
                {
                  step: '03',
                  icon: Zap,
                  title: `Desbloqueie por ${PRICE_FORMATTED}`,
                  desc: 'Amou o resultado? Pague uma única vez via Pix ou Cartão e baixe o WAV 24-bit + Stems + Licença Comercial.',
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.step}
                    className="rounded-3xl border border-white/10 bg-[#0D0E14] p-6 transition hover:border-white/20"
                  >
                    <div className="mb-4 flex items-center justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#FF3E6C]/20 to-[#F5A623]/20 text-[#F5A623]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="font-mono-tech text-xs font-bold text-zinc-600">{item.step}</span>
                    </div>
                    <h3 className="font-display text-lg font-bold text-white">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-400">{item.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Pricing Comparison */}
          <div className="grid items-stretch gap-6 lg:grid-cols-12">
            {/* Traditional vs Subscriptions */}
            <div className="flex flex-col justify-between rounded-3xl border border-white/10 bg-[#0D0E14]/80 p-7 lg:col-span-5">
              <div>
                <span className="font-mono-tech text-xs font-semibold tracking-widest text-zinc-400 uppercase">
                  Transparência total
                </span>
                <h3 className="font-display mt-2 text-2xl font-extrabold text-white">
                  Por que pagar assinatura mensal se você só quer criar suas músicas?
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                  Chega de planos caros em dólar que vencem todo mês mesmo quando você não usa. Aqui o modelo é
                  justo: <strong className="text-white">prévia gratuita ilimitada</strong> e apenas{' '}
                  <strong className="text-[#F5A623]">{PRICE_FORMATTED}</strong> por faixa finalizada.
                </p>

                <div className="mt-6 space-y-3">
                  <div className="flex items-center justify-between rounded-2xl border border-white/6 bg-[#060609] px-4 py-3 text-xs">
                    <span className="text-zinc-400">Estúdio Tradicional (Produção + Mix)</span>
                    <span className="font-mono-tech font-semibold text-zinc-500 line-through">R$ 1.800+</span>
                  </div>
                  <div className="flex items-center justify-between rounded-2xl border border-white/6 bg-[#060609] px-4 py-3 text-xs">
                    <span className="text-zinc-400">Plataformas Gringas (Assinatura)</span>
                    <span className="font-mono-tech font-semibold text-zinc-500 line-through">R$ 149/mês</span>
                  </div>
                  <div className="flex items-center justify-between rounded-2xl border border-[#10B981]/30 bg-[#10B981]/10 px-4 py-3 text-xs">
                    <span className="font-bold text-white">Sonora AI Studio (Pagamento Único)</span>
                    <span className="font-mono-tech font-extrabold text-[#34D399]">{PRICE_FORMATTED} / música</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex items-center gap-2.5 rounded-2xl border border-white/8 bg-white/[0.03] p-3.5 text-xs text-zinc-300">
                <ShieldCheck className="h-5 w-5 shrink-0 text-[#10B981]" />
                <span>Pagamento seguro via Pix instantâneo ou Cartão de Crédito.</span>
              </div>
            </div>

            {/* Hero Price Card */}
            <div className="relative overflow-hidden rounded-3xl border border-[#F5A623]/40 bg-gradient-to-br from-[#16131E] via-[#10121B] to-[#0B0C12] p-8 shadow-2xl lg:col-span-7">
              <div className="pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full bg-[#F5A623]/15 blur-[80px]" />

              <div className="relative flex flex-wrap items-start justify-between gap-4 border-b border-white/10 pb-6">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F5A623]/40 bg-[#F5A623]/15 px-3 py-1 text-[11px] font-bold text-[#F5A623]">
                    <Crown className="h-3.5 w-3.5" />
                    PLANO ÚNICO • SEM ASSINATURA
                  </span>
                  <h3 className="font-display mt-3 text-3xl font-extrabold text-white">
                    Passe Master Completo
                  </h3>
                  <p className="mt-1 text-sm text-zinc-400">
                    Crie e ouça prévias grátis. Pague só na hora de baixar.
                  </p>
                </div>

                <div className="text-left sm:text-right">
                  <div className="font-mono-tech text-xs text-zinc-400">Apenas</div>
                  <div className="font-display text-4xl font-extrabold text-white sm:text-5xl">
                    R$ 9<span className="text-[#F5A623]">,99</span>
                  </div>
                  <div className="font-mono-tech text-[11px] text-zinc-400">por música desbloqueada</div>
                </div>
              </div>

              <div className="relative mt-6 grid gap-3 sm:grid-cols-2">
                {[
                  'Áudio Masterizado WAV (24-bit / 48kHz)',
                  'Arquivo MP3 320kbps pronto para redes',
                  '4 Stems separados (Voz, Beat, Baixo, Synths)',
                  '100% Direitos Comerciais (Royalty-Free)',
                  'Monetize no Spotify, YouTube & TikTok',
                  'Arte de capa exclusiva em alta resolução',
                  'Letra sincronizada & estrutura completa',
                  'Acesso vitalício na sua Biblioteca',
                ].map((feat) => (
                  <div key={feat} className="flex items-start gap-2.5 text-sm text-zinc-200">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#10B981]/20 text-[#34D399]">
                      <Check className="h-3 w-3" />
                    </span>
                    <span>{feat}</span>
                  </div>
                ))}
              </div>

              <div className="relative mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="button"
                  onClick={onJumpToStudio}
                  className="flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#FF3E6C] to-[#F5A623] px-6 py-4 text-sm font-extrabold text-white shadow-xl shadow-[#FF3E6C]/25 transition hover:brightness-110"
                >
                  <Sparkles className="h-4 w-4" />
                  <span>Começar a Criar Grátis Agora</span>
                </button>
                <div className="flex items-center gap-2 text-xs text-zinc-400">
                  <Disc3 className="h-4 w-4 text-zinc-500" />
                  <span>Pronta para download imediato</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="border-t border-white/8 bg-[#08090D] py-16 sm:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 text-center">
            <span className="font-mono-tech text-xs font-semibold tracking-widest text-[#00E5FF] uppercase">
              Perguntas Frequentes
            </span>
            <h2 className="font-display mt-2 text-3xl font-extrabold text-white">
              Tudo esclarecido antes de criar
            </h2>
          </div>

          <div className="space-y-3">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className="overflow-hidden rounded-2xl border border-white/10 bg-[#0D0E14] transition hover:border-white/20"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <span className="text-sm font-bold text-white sm:text-base">{item.q}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-zinc-400 transition-transform ${
                        isOpen ? 'rotate-180 text-white' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-white/6 px-5 pt-3 pb-5 text-sm leading-relaxed text-zinc-400">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
