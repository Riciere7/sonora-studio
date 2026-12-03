# SONORA — Estúdio Musical com IA (R$ 9,99 / música)

Aplicação web interativa de estúdio musical com Inteligência Artificial, síntese em tempo real via Web Audio API, mixer de stems ao vivo, geração de letras e exportação em `.wav`.

## Funcionalidades
- **Estúdio Interativo**: Escolha entre 8 gêneros musicais, 6 climas, BPM customizável, tom musical e modo Voz IA ou Instrumental.
- **Motor Web Audio API Real**: Prévia sintetizada em tempo real com compressor, equalização por gênero e analisador espectral de 48 bandas em Canvas.
- **Mixer de Stems Ao Vivo**: Mute ou isole Bateria, Sub-Bass 808, Harmonia e Lead/Voz enquanto a faixa toca.
- **Modelo R$ 9,99 por Música**: Prévia gratuita ilimitada de 30s e checkout Pix/Cartão para liberar download real em WAV (PCM) + letra + licença comercial.
- **Minha Biblioteca**: Histórico salvo no navegador (`localStorage`).

## Deploy no Cloudflare Pages
1. Conecte este repositório no painel do **Cloudflare Pages**.
2. Configure:
   - **Framework preset**: `Vite`
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
3. O arquivo `public/_redirects` já está configurado para roteamento SPA.
