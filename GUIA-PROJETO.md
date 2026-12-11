# Seu Voto — Guia do Projeto

## Estrutura de Arquivos

```
/
├── seu-voto.html          ← Site principal (edite ESTE arquivo)
├── index.html             ← Cópia do seu-voto.html (nunca editar direto)
├── api/
│   ├── get-votes.js       ← API que retorna votos (valores base ficam aqui)
│   ├── create-vote-payment.js  ← API que gera Pix via Stripe
│   └── check-payment.js   ← API que verifica pagamento
├── assets/
│   ├── IDENTIDADE-VISUAL.md    ← Cores, fontes, padrão da marca
│   ├── generate.js             ← Gera todos os PNGs dos posts originais
│   ├── generate-ads.js         ← Gera PNGs dos criativos de anúncio
│   ├── generate-narration.js   ← Gera narração MP3 (Edge TTS)
│   │
│   │── IMAGENS DE PERFIL/POSTS (1080x1080)
│   ├── img-profile.html   → profile.png    (foto de perfil - barrinhas + SEU VOTO)
│   ├── img-post.html      → post.png       (post original - barra espectro)
│   ├── img-post2.html     → post2.png      (Qual lado vai dominar?)
│   ├── img-post3.html     → post3.png      (Como funciona? 3 passos)
│   ├── ad-feed.html       → ad-feed.png    (anúncio feed - Qual é o seu lado?)
│   ├── ad-feed-boost.html → ad-feed-boost.png (anúncio 1080x1080 pra turbinar)
│   │
│   │── STORIES / REELS (1080x1920)
│   ├── img-story.html     → story.png      (story com CTA)
│   ├── img-reel.html      → reel.png       (capa do reel)
│   ├── ad-stories.html    → ad-stories.png (anúncio stories)
│   ├── story-whatsapp.html → story-whatsapp.png (anúncio canal WhatsApp)
│   │
│   │── VÍDEO / ÁUDIO
│   ├── reel-video.mp4     ← Reel sem áudio (12s)
│   ├── reel-com-audio.mp4 ← Reel com narração (16s)
│   └── narration.mp3      ← Narração separada
```

---

## Como Alterar os Valores Base (Votos Iniciais)

**Arquivo:** `api/get-votes.js` (linhas 49-54)

```javascript
const BASE = {
  esquerda: { votes: 147, amount: 147 },
  centro:   { votes: 89,  amount: 89 },
  direita:  { votes: 203, amount: 203 },
  nulo:     { votes: 34,  amount: 34 }
};
```

- `votes` = quantidade de votos exibidos
- `amount` = valor em R$ exibido (geralmente igual a votes, pois R$1 = 1 voto)
- Esses valores são SOMADOS aos dados reais do Stripe
- Altere os números, faça commit e push — o Vercel atualiza automaticamente

---

## Como Editar o Site

1. Edite **`seu-voto.html`** (nunca o `index.html` direto)
2. Após editar, sempre rodar:
   ```bash
   rm -f index.html && cp seu-voto.html index.html
   ```
3. Commit e push:
   ```bash
   git add seu-voto.html index.html
   git commit -m "Descrição da mudança"
   git push
   ```
4. O Vercel faz deploy automático em ~30 segundos

---

## Como Criar/Editar Posts e Stories

Todos os criativos são feitos em HTML e convertidos para PNG. Para editar:

1. Abra o arquivo `.html` correspondente na pasta `assets/`
2. Edite o texto, cores ou layout no HTML/CSS
3. Gere o PNG com um desses comandos:

**Gerar posts originais (profile, post, post2, post3, story, reel):**
```bash
cd ~/Desktop/Influencer && node assets/generate.js
```

**Gerar criativos de anúncio (ad-feed, ad-stories):**
```bash
cd ~/Desktop/Influencer && node assets/generate-ads.js
```

**Gerar uma imagem específica:**
```bash
cd ~/Desktop/Influencer && node -e "
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const browser = await chromium.launch();
  // Para 1080x1080 (post/feed):
  const page = await browser.newPage({ viewport: { width: 1080, height: 1080 } });
  // Para 1080x1920 (stories/reels):
  // const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
  await page.goto('file://' + path.resolve('assets/NOME-DO-ARQUIVO.html'));
  await page.waitForTimeout(500);
  await page.screenshot({ path: 'assets/NOME-DA-SAIDA.png', type: 'png' });
  await browser.close();
})();
"
```

---

## Formatos e Tamanhos

| Tipo | Tamanho | Arquivos |
|------|---------|----------|
| Foto de perfil | 1080x1080 | profile.png |
| Post do feed | 1080x1080 | post.png, post2.png, post3.png |
| Anúncio feed (turbinar) | 1080x1080 | ad-feed-boost.png |
| Stories | 1080x1920 | story.png, story-whatsapp.png |
| Anúncio stories | 1080x1920 | ad-stories.png |
| Capa do Reel | 1080x1920 | reel.png |

---

## Cores da Marca

| Espectro | Cor Principal | Hex |
|----------|--------------|-----|
| Esquerda | Vermelho | #e53935 |
| Centro | Amarelo | #fdd835 |
| Direita | Azul | #1e88e5 |
| Nulo | Cinza | #757575 / #9e9e9e |
| Fundo | Azul escuro | #0b0e1a |

**Destaques neutros** (sem favorecer nenhum lado): usar gradiente com todas as cores:
```css
background: linear-gradient(90deg, #e53935, #fdd835, #1e88e5, #9e9e9e);
-webkit-background-clip: text;
-webkit-text-fill-color: transparent;
```

---

## Contas e Links

- **Site:** https://seuvoto.digital
- **Vercel:** https://seu-voto-one.vercel.app
- **GitHub:** https://github.com/andresystembr/MaluMaris
- **Instagram:** @seuvoto.digital (ID: 17841460891152893)

---

## Posts Publicados no Instagram

| Post | Media ID |
|------|----------|
| Barrinhas SEU VOTO | 18105176213645140 |
| Qual lado vai dominar? | 18354479368286120 |
| Como funciona? | 17919755415552543 |
| A batalha começou (1080x1080) | 17893144974479718 |
| Story | 18106669811648058 |

---

## Variáveis de Ambiente (Vercel)

- `STRIPE_SECRET_KEY` — Chave secreta do Stripe (já configurada no Vercel)

---

## CORS — Domínios Permitidos

Configurado em **3 arquivos** (`api/get-votes.js`, `api/create-vote-payment.js`, `api/check-payment.js`):

```javascript
const ALLOWED_ORIGINS = [
  'https://seu-voto-one.vercel.app',
  'https://seuvoto.digital',
  'https://www.seuvoto.digital'
];
```

Para adicionar um novo domínio, editar o array nos 3 arquivos.
