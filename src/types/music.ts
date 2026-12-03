export type GenreId =
  | 'trap'
  | 'synthwave'
  | 'lofi'
  | 'bossanova'
  | 'house'
  | 'sertanejo'
  | 'rock'
  | 'funk';

export type MoodId =
  | 'epico'
  | 'melancolico'
  | 'euforico'
  | 'romantico'
  | 'sombrio'
  | 'relaxante';

export type MusicalKey = 'Am' | 'Cm' | 'Dm' | 'Em' | 'F#m' | 'G';

export type StemKey = 'drums' | 'bass' | 'chords' | 'lead';

export type StemState = Record<StemKey, boolean>;

export interface GenreDefinition {
  id: GenreId;
  name: string;
  tag: string;
  description: string;
  defaultBpm: number;
  bpmRange: [number, number];
  accentFrom: string;
  accentTo: string;
  badgeColor: string;
}

export interface MoodDefinition {
  id: MoodId;
  name: string;
  emoji: string;
  hint: string;
}

export interface GeneratedTrack {
  id: string;
  title: string;
  prompt: string;
  genre: GenreId;
  mood: MoodId;
  bpm: number;
  key: MusicalKey;
  mode: 'vocal' | 'instrumental';
  durationSeconds: number;
  lyrics: string;
  createdAt: string;
  seed: number;
  unlocked: boolean;
  palette: [string, string, string];
  author?: string;
  plays?: number;
}
