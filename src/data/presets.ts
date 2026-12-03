import type {
  GeneratedTrack,
  GenreDefinition,
  GenreId,
  MoodDefinition,
  MoodId,
  MusicalKey,
} from '../types/music';

export const PRICE_PER_SONG = 9.99;
export const PRICE_FORMATTED = 'R$ 9,99';

export const GENRES: GenreDefinition[] = [
  {
    id: 'trap',
    name: 'Trap Melódico',
    tag: '808 & Hi-Hats',
    description: 'Graves 808 profundos, hi-hats acelerados e sintetizadores atmosféricos.',
    defaultBpm: 138,
    bpmRange: [115, 160],
    accentFrom: '#FF3E6C',
    accentTo: '#F5A623',
    badgeColor: 'text-[#FF6B8B] border-[#FF3E6C]/30 bg-[#FF3E6C]/10',
  },
  {
    id: 'synthwave',
    name: 'Synthwave 80s',
    tag: 'Analog Retro',
    description: 'Baixos analógicos pulsantes, caixas com reverb e leads neon.',
    defaultBpm: 116,
    bpmRange: [95, 134],
    accentFrom: '#9D4EDD',
    accentTo: '#00E5FF',
    badgeColor: 'text-[#38BDF8] border-[#00E5FF]/30 bg-[#00E5FF]/10',
  },
  {
    id: 'lofi',
    name: 'Lo-Fi Chill',
    tag: 'Rhodes & Vinyl',
    description: 'Acordes quentes de piano elétrico, batida suave e textura analógica.',
    defaultBpm: 82,
    bpmRange: [68, 96],
    accentFrom: '#F5A623',
    accentTo: '#FB7185',
    badgeColor: 'text-[#FBBF24] border-[#F5A623]/30 bg-[#F5A623]/10',
  },
  {
    id: 'bossanova',
    name: 'Bossa & MPB',
    tag: 'Acústico BR',
    description: 'Harmonia sofisticada com sétimas, balanço carioca e percussão leve.',
    defaultBpm: 96,
    bpmRange: [76, 118],
    accentFrom: '#10B981',
    accentTo: '#F59E0B',
    badgeColor: 'text-[#34D399] border-[#10B981]/30 bg-[#10B981]/10',
  },
  {
    id: 'house',
    name: 'House / Club',
    tag: 'Four-on-the-Floor',
    description: 'Groove hipnótico de pista, bumbo marcante e acordes eufóricos.',
    defaultBpm: 124,
    bpmRange: [118, 132],
    accentFrom: '#00E5FF',
    accentTo: '#3B82F6',
    badgeColor: 'text-[#00E5FF] border-[#00E5FF]/30 bg-[#00E5FF]/10',
  },
  {
    id: 'funk',
    name: 'Funk Melody',
    tag: 'Tamborzão + Synth',
    description: 'Swing brasileiro envolvente, grave pesado e melodia viciante.',
    defaultBpm: 130,
    bpmRange: [120, 145],
    accentFrom: '#F43F5E',
    accentTo: '#EC4899',
    badgeColor: 'text-[#FB7185] border-[#F43F5E]/30 bg-[#F43F5E]/10',
  },
  {
    id: 'sertanejo',
    name: 'Sertanejo Pop',
    tag: 'Acústico Moderno',
    description: 'Progressões emocionantes, batida pop de arena e refrão aberto.',
    defaultBpm: 108,
    bpmRange: [88, 126],
    accentFrom: '#F59E0B',
    accentTo: '#EF4444',
    badgeColor: 'text-[#FBBF24] border-[#F59E0B]/30 bg-[#F59E0B]/10',
  },
  {
    id: 'rock',
    name: 'Indie Rock',
    tag: 'Drive & Energia',
    description: 'Bateria pulsante, baixo distorcido e riffs melódicos marcantes.',
    defaultBpm: 128,
    bpmRange: [105, 152],
    accentFrom: '#EF4444',
    accentTo: '#A855F7',
    badgeColor: 'text-[#F87171] border-[#EF4444]/30 bg-[#EF4444]/10',
  },
];

export const MOODS: MoodDefinition[] = [
  { id: 'epico', name: 'Épico', emoji: '⚡', hint: 'Grandioso e cinematográfico' },
  { id: 'melancolico', name: 'Melancólico', emoji: '🌧️', hint: 'Nostálgico e profundo' },
  { id: 'euforico', name: 'Eufórico', emoji: '🔥', hint: 'Alta energia e impacto' },
  { id: 'romantico', name: 'Romântico', emoji: '✨', hint: 'Caloroso e envolvente' },
  { id: 'sombrio', name: 'Sombrio', emoji: '🌑', hint: 'Noturno e misterioso' },
  { id: 'relaxante', name: 'Relaxante', emoji: '🌊', hint: 'Fluido e contemplativo' },
];

export const MUSICAL_KEYS: MusicalKey[] = ['Am', 'Cm', 'Dm', 'Em', 'F#m', 'G'];

export const PROMPT_INSPIRATIONS: Array<{
  label: string;
  prompt: string;
  genre: GenreId;
  mood: MoodId;
  key: MusicalKey;
}> = [
  {
    label: 'Trap da madrugada',
    prompt:
      'Um trap melódico sobre atravessar São Paulo de madrugada perseguindo um sonho grande, com 808 forte e clima cinematográfico',
    genre: 'trap',
    mood: 'epico',
    key: 'Cm',
  },
  {
    label: 'Bossa em Copacabana',
    prompt:
      'Bossa nova intimista num fim de tarde chuvoso em Copacabana, café quente, violão com sétimas e saudade boa',
    genre: 'bossanova',
    mood: 'romantico',
    key: 'Dm',
  },
  {
    label: 'Neon na rodovia 1986',
    prompt:
      'Synthwave retrô anos 80 dirigindo um carro esportivo sob luzes neon na chuva, refrão grandioso e nostalgia futurista',
    genre: 'synthwave',
    mood: 'epico',
    key: 'Am',
  },
  {
    label: 'Lo-Fi para programar',
    prompt:
      'Batida lo-fi chill com piano elétrico Rhodes, som suave de chuva na janela e foco absoluto para madrugadas de código',
    genre: 'lofi',
    mood: 'relaxante',
    key: 'Em',
  },
  {
    label: 'House de pôr do sol',
    prompt:
      'Deep house solar para tocar num rooftop no pôr do sol, baixo grooveado e energia contagiante de pista',
    genre: 'house',
    mood: 'euforico',
    key: 'F#m',
  },
];

export const SHOWCASE_TRACKS: GeneratedTrack[] = [
  {
    id: 'showcase-1',
    title: 'Neon na Marginal',
    prompt:
      'Synthwave noturno sobre dirigir pela cidade sob luzes neon após a chuva, com baixo analógico pulsante.',
    genre: 'synthwave',
    mood: 'epico',
    bpm: 118,
    key: 'Am',
    mode: 'vocal',
    durationSeconds: 194,
    seed: 1042,
    unlocked: true,
    palette: ['#9D4EDD', '#00E5FF', '#120826'],
    author: '@lucas.beats',
    plays: 14820,
    createdAt: '2026-11-28',
    lyrics: `[Verso 1]
Asfalto molhado reflete o letreiro
O painel acende, o ponteiro inteiro
Sem olhar pra trás, a cidade dorme
Enquanto o grave corta o silêncio enorme

[Refrão]
Luzes de neon na pista vazia
A noite inteira vira melodia
No retrovisor ficou o que passou
A nossa frequência nunca desligou`,
  },
  {
    id: 'showcase-2',
    title: 'Café & Sétima Maior',
    prompt:
      'Bossa nova acústica para fim de tarde no Rio, brisa do mar e acorde sofisticado.',
    genre: 'bossanova',
    mood: 'romantico',
    bpm: 94,
    key: 'Dm',
    mode: 'vocal',
    durationSeconds: 172,
    seed: 2088,
    unlocked: true,
    palette: ['#10B981', '#F59E0B', '#091E1A'],
    author: '@marina.mpb',
    plays: 9340,
    createdAt: '2026-11-30',
    lyrics: `[Verso 1]
Chove miúdo na janela do Leblon
Um violão desenha devagar o tom
Xícara quente, o tempo desacelerou
Cada acorde guarda o que você deixou

[Refrão]
Vem sem pressa, o mar já sabe o caminho
Nosso compasso bate sempre mansinho
Numa sétima maior cabe o mundo inteiro
E o teu sorriso é meu verso verdadeiro`,
  },
  {
    id: 'showcase-3',
    title: 'Ouro & Madrugada',
    prompt:
      'Trap melódico sombrio sobre superação e foco, com 808 profundo e arpejos espaciais.',
    genre: 'trap',
    mood: 'sombrio',
    bpm: 140,
    key: 'Cm',
    mode: 'vocal',
    durationSeconds: 185,
    seed: 3391,
    unlocked: true,
    palette: ['#FF3E6C', '#F5A623', '#190812'],
    author: '@kauan_011',
    plays: 22190,
    createdAt: '2026-12-01',
    lyrics: `[Verso 1]
Três da manhã, o estúdio aceso ainda
Quem duvidou não viu a volta que se aproxima
Cada derrota virou combustível puro
Construí meu nome no meio do escuro

[Refrão]
Ouro na mente, calma no olhar
O grave treme quando eu entro no lugar
Sem atalho fácil, tudo conquistado
O som da vitória já tá masterizado`,
  },
  {
    id: 'showcase-4',
    title: 'Horizonte Solar',
    prompt:
      'House melódico eufórico para festival de verão, synths abertos e energia positiva.',
    genre: 'house',
    mood: 'euforico',
    bpm: 124,
    key: 'F#m',
    mode: 'instrumental',
    durationSeconds: 210,
    seed: 4412,
    unlocked: true,
    palette: ['#00E5FF', '#3B82F6', '#051529'],
    author: '@dj_rafael',
    plays: 18540,
    createdAt: '2026-12-02',
    lyrics: `[Instrumental — Track para Pista & Sets]
Estrutura: Intro (16 compassos) • Build-up Analógico • Drop Principal • Breakdown Atmosférico • Drop Final`,
  },
];

export const FAQ_ITEMS = [
  {
    q: 'Como funciona o pagamento único de R$ 9,99 por música?',
    a: 'Você cria, ajusta o estilo, testa o BPM e ouve a prévia gratuita de 30 segundos quantas vezes quiser sem pagar nada. Só paga R$ 9,99 via Pix ou Cartão quando gostar da faixa e quiser liberar o download completo em WAV 24-bit, MP3 320kbps, stems separados e licença comercial.',
  },
  {
    q: 'Preciso assinar algum plano mensal?',
    a: 'Não! Diferente de plataformas gringas que cobram assinaturas caras em dólar todo mês, na Sonora você paga apenas R$ 9,99 pela música que decidir baixar. Zero mensalidade, zero fidelidade.',
  },
  {
    q: 'Os direitos comerciais são realmente 100% meus?',
    a: 'Sim. Ao desbloquear uma faixa por R$ 9,99, você recebe autorização de uso comercial livre de royalties para publicar no Spotify, Apple Music, YouTube (monetizado), TikTok, Reels, podcasts, jogos ou anúncios.',
  },
  {
    q: 'O que vem incluído quando eu desbloqueio uma música?',
    a: 'Você recebe o áudio masterizado em WAV (qualidade de estúdio 24-bit) e MP3 (320kbps), os 4 stems separados (Vocal/Lead, Bateria, Baixo e Harmonia), a letra completa sincronizada e a arte de capa em alta resolução.',
  },
  {
    q: 'Posso usar minhas próprias letras ou pedir para a IA escrever?',
    a: 'Os dois! Você pode colar sua própria letra (em português, inglês ou espanhol) ou clicar em "Escrever Letra com IA" para gerar estrofes e refrão automaticamente a partir do seu tema.',
  },
];

export function getGenreDefinition(id: GenreId): GenreDefinition {
  return GENRES.find((g) => g.id === id) ?? GENRES[0];
}

export function generateTrackTitle(prompt: string, genre: GenreId, mood: MoodId): string {
  const cleaned = prompt
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .trim()
    .split(/\s+/)
    .filter((w) => w.length > 3);

  const moodTitles: Record<MoodId, string[]> = {
    epico: ['Horizonte Infinito', 'Código de Ouro', 'Além do Som', 'Ascensão'],
    melancolico: ['Chuva de Vidro', 'Eco da Cidade', 'Último Trem', 'Saudade Azul'],
    euforico: ['Pulso Solar', 'Noite Elétrica', 'Frequência Alta', 'Sem Freio'],
    romantico: ['Sétima Maior', 'Lua de Março', 'Teu Compasso', 'Brisa Boa'],
    sombrio: ['Meia-Noite Zero', 'Sombra & Grave', 'Subsolo 808', 'Eclipse'],
    relaxante: ['Maré Mansa', 'Neblina Suave', 'Chá das Cinco', 'Deriva'],
  };

  if (cleaned.length >= 2) {
    const pickA = cleaned[0][0].toUpperCase() + cleaned[0].slice(1).toLowerCase();
    const pickB = cleaned[cleaned.length - 1][0].toUpperCase() + cleaned[cleaned.length - 1].slice(1).toLowerCase();
    if (pickA !== pickB) {
      return `${pickA} & ${pickB}`;
    }
  }

  const list = moodTitles[mood];
  const genreIdx = GENRES.findIndex((g) => g.id === genre);
  return list[Math.abs(genreIdx) % list.length];
}

export function generateLyricsForTrack(
  prompt: string,
  genre: GenreId,
  mood: MoodId,
  mode: 'vocal' | 'instrumental'
): string {
  if (mode === 'instrumental') {
    const genreDef = getGenreDefinition(genre);
    return `[Faixa Instrumental — ${genreDef.name}]
Estrutura gerada pela IA:
• 00:00 — Intro Atmosférica & Textura
• 00:24 — Entrada de Baixo e Percussão
• 00:52 — Tema Principal & Clímax (${mood.toUpperCase()})
• 01:45 — Bridge Dinâmico com Filtro
• 02:18 — Drop Final Masterizado`;
  }

  const snippet = prompt.trim() || 'uma nova história sob as luzes da cidade';
  const words = snippet
    .replace(/[^\p{L}\p{N}\s]/gu, '')
    .split(/\s+/)
    .filter((w) => w.length > 3);
  const keyword = words[0]?.toLowerCase() || 'sonho';
  const keyword2 = words[1]?.toLowerCase() || 'noite';

  const hooks: Record<MoodId, string> = {
    epico: `Aumenta o som que o mundo vai ouvir\nCada batida faz o peito expandir`,
    melancolico: `Guardo em silêncio o que ficou no ar\nCada acorde volta pra me lembrar`,
    euforico: `Sobe a energia, ninguém vai parar\nO grave bate e faz a pista girar`,
    romantico: `No teu abraço o tempo quer ficar\nCada segundo vira um novo cantar`,
    sombrio: `Na madrugada o brilho é mais real\nCortando a névoa num som visceral`,
    relaxante: `Respira fundo e deixa o som levar\nComo a maré que volta devagar`,
  };

  return `[Verso 1]
Tudo começou com ${keyword} no pensamento
Transformando a cena de ${keyword2} em movimento
No estúdio a batida ganha direção
Cada frequência encontra o coração

[Pré-Refrão]
Sobe o filtro, sente o pulso entrar
O horizonte inteiro pronto pra mudar

[Refrão]
${hooks[mood]}
Entre luz e sombra, o som não tem fim
Essa melodia nasceu dentro de mim

[Verso 2]
Sem medo do tempo, sem olhar pra trás
O nosso compasso vale muito mais
Da primeira nota até o acorde final
Ficou gravado em som original`;
}
