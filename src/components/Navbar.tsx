import { Disc3, FolderHeart, Sparkles } from 'lucide-react';
import { PRICE_FORMATTED } from '../data/presets';

interface NavbarProps {
  libraryCount: number;
  onOpenLibrary: () => void;
  onJumpToStudio: () => void;
}

export function Navbar({ libraryCount, onOpenLibrary, onJumpToStudio }: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-white/8 bg-[#060609]/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#top" className="group flex items-center gap-3">
          <div className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-gradient-to-br from-[#FF3E6C] to-[#F5A623] shadow-lg shadow-[#FF3E6C]/20 transition-transform group-hover:scale-105">
            <Disc3 className="h-5 w-5 text-white animate-spin-slow" />
          </div>
          <div className="flex flex-col">
            <span className="font-display text-lg font-extrabold tracking-tight text-white">
              SONORA<span className="text-[#FF3E6C]">.</span>
            </span>
            <span className="font-mono-tech -mt-1 text-[10px] tracking-widest text-zinc-400 uppercase">
              AI Music Studio
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-7 text-sm font-medium text-zinc-300 md:flex">
          <a href="#studio" className="transition-colors hover:text-white">
            Estúdio IA
          </a>
          <a href="#explorar" className="transition-colors hover:text-white">
            Explorar Músicas
          </a>
          <a href="#preco" className="transition-colors hover:text-white">
            Preço <span className="font-mono-tech text-xs text-[#F5A623]">{PRICE_FORMATTED}</span>
          </a>
          <a href="#faq" className="transition-colors hover:text-white">
            Dúvidas
          </a>
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenLibrary}
            className="relative flex items-center gap-2 rounded-full border border-white/12 bg-white/5 px-3.5 py-2 text-xs font-semibold text-zinc-200 transition hover:border-white/25 hover:bg-white/10"
          >
            <FolderHeart className="h-4 w-4 text-[#F5A623]" />
            <span className="hidden sm:inline">Minha Biblioteca</span>
            {libraryCount > 0 && (
              <span className="font-mono-tech flex h-5 min-w-5 items-center justify-center rounded-full bg-[#FF3E6C] px-1.5 text-[11px] font-bold text-white">
                {libraryCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onJumpToStudio}
            className="flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-bold text-[#060609] shadow-lg shadow-white/10 transition hover:scale-[1.02] hover:bg-zinc-100"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#FF3E6C]" />
            <span>Criar Música</span>
          </button>
        </div>
      </div>
    </header>
  );
}
