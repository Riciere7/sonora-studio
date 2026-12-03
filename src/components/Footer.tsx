import { Disc3 } from 'lucide-react';
import { PRICE_FORMATTED } from '../data/presets';

export function Footer() {
  return (
    <footer className="border-t border-white/8 bg-[#060609] py-12">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#FF3E6C] to-[#F5A623]">
            <Disc3 className="h-5 w-5 text-white" />
          </div>
          <div>
            <div className="font-display text-base font-extrabold text-white">SONORA.</div>
            <div className="text-xs text-zinc-500">
              Músicas com IA em qualidade de estúdio por {PRICE_FORMATTED} / faixa.
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-xs text-zinc-400">
          <a href="#studio" className="hover:text-white">
            Estúdio
          </a>
          <a href="#explorar" className="hover:text-white">
            Explorar
          </a>
          <a href="#preco" className="hover:text-white">
            Preço Único
          </a>
          <a href="#faq" className="hover:text-white">
            FAQ
          </a>
          <span className="font-mono-tech text-zinc-600">© {new Date().getFullYear()} Sonora Studio</span>
        </div>
      </div>
    </footer>
  );
}
