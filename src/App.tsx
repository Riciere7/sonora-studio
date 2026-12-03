import { useEffect, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { audioEngine } from './audio/synthEngine';
import { CheckoutModal } from './components/CheckoutModal';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { LibraryDrawer } from './components/LibraryDrawer';
import { MusicStudio } from './components/MusicStudio';
import { Navbar } from './components/Navbar';
import { PricingAndFaq } from './components/PricingAndFaq';
import { ShowcaseSection } from './components/ShowcaseSection';
import { PRICE_FORMATTED, PROMPT_INSPIRATIONS, generateLyricsForTrack } from './data/presets';
import type { GeneratedTrack, GenreId, MoodId, MusicalKey, StemKey, StemState } from './types/music';

const STORAGE_KEY = 'sonora_studio_library_v1';

const INITIAL_TRACK: GeneratedTrack = {
  id: 'initial-studio-track',
  title: 'Madrugada em SP',
  prompt: PROMPT_INSPIRATIONS[0].prompt,
  genre: 'trap',
  mood: 'epico',
  bpm: 138,
  key: 'Cm',
  mode: 'vocal',
  durationSeconds: 195,
  lyrics: generateLyricsForTrack(PROMPT_INSPIRATIONS[0].prompt, 'trap', 'epico', 'vocal'),
  createdAt: '2026-12-03',
  seed: 4812,
  unlocked: false,
  palette: ['#FF3E6C', '#F5A623', '#0A0B14'],
  plays: 1,
};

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

export function App() {
  const [library, setLibrary] = useState<GeneratedTrack[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as GeneratedTrack[];
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return [INITIAL_TRACK];
  });

  const [currentTrack, setCurrentTrack] = useState<GeneratedTrack>(library[0] ?? INITIAL_TRACK);
  const [activeTrackId, setActiveTrackId] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [stems, setStems] = useState<StemState>({
    drums: true,
    bass: true,
    chords: true,
    lead: true,
  });

  const [incomingPreset, setIncomingPreset] = useState<StudioPresetPayload | null>(null);
  const [checkoutTrack, setCheckoutTrack] = useState<GeneratedTrack | null>(null);
  const [libraryOpen, setLibraryOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(library));
    } catch {
      // ignore storage errors
    }
  }, [library]);

  useEffect(() => {
    return audioEngine.subscribe((elapsed, playing, trackId) => {
      setElapsedSeconds(elapsed);
      setIsPlaying(playing);
      setActiveTrackId(trackId);
    });
  }, []);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 3500);
  };

  const scrollToStudio = () => {
    document.getElementById('studio')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleToggleStem = (stem: StemKey) => {
    setStems((prev) => {
      const next = { ...prev, [stem]: !prev[stem] };
      audioEngine.setStems(next);
      return next;
    });
  };

  const handleTrackGenerated = (track: GeneratedTrack) => {
    setCurrentTrack(track);
    setLibrary((prev) => [track, ...prev]);
    audioEngine.play(track);
    showToast(`"${track.title}" sintetizada! Prévia grátis tocando agora.`);
  };

  const handleQuickCreate = (preset: {
    prompt: string;
    genre: GenreId;
    mood: MoodId;
    key: MusicalKey;
  }) => {
    setIncomingPreset({
      ...preset,
      autoGenerate: true,
      nonce: Date.now(),
    });
    scrollToStudio();
  };

  const handleRemixTrack = (track: GeneratedTrack) => {
    setIncomingPreset({
      prompt: track.prompt,
      genre: track.genre,
      mood: track.mood,
      key: track.key,
      bpm: track.bpm,
      lyrics: track.lyrics,
      mode: track.mode,
      autoGenerate: true,
      nonce: Date.now(),
    });
    scrollToStudio();
  };

  const handleConfirmUnlock = (trackId: string) => {
    setLibrary((prev) => prev.map((t) => (t.id === trackId ? { ...t, unlocked: true } : t)));
    setCurrentTrack((prev) => (prev.id === trackId ? { ...prev, unlocked: true } : prev));
    setCheckoutTrack(null);
    showToast(`Música liberada por ${PRICE_FORMATTED}! Download em WAV disponível.`);
  };

  const handleDeleteTrack = (trackId: string) => {
    if (activeTrackId === trackId) {
      audioEngine.stop();
    }
    setLibrary((prev) => prev.filter((t) => t.id !== trackId));
  };

  return (
    <div className="min-h-screen bg-[#060609] text-[#F5F5F7]">
      <Navbar
        libraryCount={library.length}
        onOpenLibrary={() => setLibraryOpen(true)}
        onJumpToStudio={scrollToStudio}
      />

      <main>
        <HeroSection
          onQuickCreate={handleQuickCreate}
          activeTrackId={activeTrackId}
          isPlaying={isPlaying}
          onTogglePlay={(t) => audioEngine.toggle(t)}
        />

        <MusicStudio
          incomingPreset={incomingPreset}
          currentTrack={currentTrack}
          onTrackGenerated={handleTrackGenerated}
          activeTrackId={activeTrackId}
          isPlaying={isPlaying}
          elapsedSeconds={elapsedSeconds}
          stems={stems}
          onToggleStem={handleToggleStem}
          onTogglePlay={(t) => audioEngine.toggle(t)}
          onStop={() => audioEngine.stop()}
          onRequestUnlock={(t) => setCheckoutTrack(t)}
        />

        <ShowcaseSection
          activeTrackId={activeTrackId}
          isPlaying={isPlaying}
          onTogglePlay={(t) => audioEngine.toggle(t)}
          onRemixTrack={handleRemixTrack}
        />

        <PricingAndFaq onJumpToStudio={scrollToStudio} />
      </main>

      <Footer />

      <CheckoutModal
        track={checkoutTrack}
        onClose={() => setCheckoutTrack(null)}
        onConfirmUnlock={handleConfirmUnlock}
      />

      <LibraryDrawer
        open={libraryOpen}
        tracks={library}
        activeTrackId={activeTrackId}
        isPlaying={isPlaying}
        stems={stems}
        onClose={() => setLibraryOpen(false)}
        onTogglePlay={(t) => audioEngine.toggle(t)}
        onSelectTrack={(t) => {
          setCurrentTrack(t);
          scrollToStudio();
        }}
        onRequestUnlock={(t) => {
          setLibraryOpen(false);
          setCheckoutTrack(t);
        }}
        onDeleteTrack={handleDeleteTrack}
      />

      {toast && (
        <div className="fixed right-5 bottom-5 z-50 flex items-center gap-2.5 rounded-2xl border border-[#10B981]/35 bg-[#0D1117]/95 px-4 py-3 text-xs font-semibold text-white shadow-2xl backdrop-blur-md">
          <CheckCircle2 className="h-4 w-4 text-[#10B981]" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}

export default App;
