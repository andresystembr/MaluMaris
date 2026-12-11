# Seu Voto — Identidade Visual e Guia de Geração de Imagens

## Marca
- **Nome**: SEU VOTO.
- **Tagline principal**: "Doe para votar. O dinheiro fala."
- **Taglines secundárias**: "Escolha seu lado.", "Qual lado vai dominar?", "Faça seu espectro dominar."
- **Site**: seuvoto.digital

---

## Paleta de Cores

### Cores dos espectros políticos
| Espectro  | Cor principal | Cor clara (hover) | RGB principal       |
|-----------|--------------|-------------------|---------------------|
| Esquerda  | `#e53935`    | `#ff5252`         | rgb(229, 57, 53)    |
| Centro    | `#fdd835`    | `#ffee58`         | rgb(253, 216, 53)   |
| Direita   | `#1e88e5`    | `#42a5f5`         | rgb(30, 136, 229)   |
| Nulo      | `#757575`    | `#9e9e9e`         | rgb(117, 117, 117)  |

### Cores de fundo e texto
| Elemento            | Cor         | Uso                              |
|---------------------|-------------|----------------------------------|
| Fundo principal     | `#0b0e1a`   | Background do site e imagens     |
| Texto principal     | `#ffffff`   | Títulos e texto importante       |
| Texto secundário    | `#6b7094`   | Subtítulos, descrições           |
| Texto terciário     | `#505578`   | Notas, URLs, labels              |
| Cards background    | `rgba(255,255,255,0.04)` | Fundo dos cards        |
| Cards borda         | `rgba(255,255,255,0.1)`  | Bordas dos cards       |
| Botão CTA (fundo)   | `linear-gradient(135deg, #ffd700, #ffaa00)` | Botão "VOTE AGORA" |
| Botão CTA (texto)   | `#0b0e1a` ou `#1a1a2e` | Texto escuro no botão  |
| Destaque/ponto      | `#fdd835`   | Ponto final do logo, destaques   |

### Efeito de brilho (glow)
Usado como radial-gradient nos cantos para dar profundidade:
- Vermelho: `rgba(229,57,53,0.06)` — canto superior esquerdo
- Azul: `rgba(30,136,229,0.06)` — canto inferior direito
- Amarelo: `rgba(253,216,53,0.03)` — centro (sutil)
- Opacidade dos glows em imagens: 0.15 a 0.20
- Filter: `blur(120px)` a `blur(160px)`

---

## Tipografia

- **Fonte**: Inter (Google Fonts)
- **Pesos usados**: 400 (regular), 600 (semibold), 700 (bold), 800 (extrabold), 900 (black)
- **Fallback**: 'Segoe UI', Arial, sans-serif
- **Título "SEU VOTO"**: sempre em caixa alta, weight 900
- **O ponto "." após "SEU VOTO"**: sempre na cor amarela `#fdd835`

---

## Elementos Visuais Recorrentes

### 1. Barras verticais (logo/ícone)
Quatro barras arredondadas representando os espectros:
- Vermelho | Amarelo | Azul | Cinza
- Border-radius: 50% da largura (totalmente arredondado)
- Cada barra tem gradiente vertical: cor principal para cor clara

### 2. Barra horizontal de espectro
Linha fina (4-8px) com as 4 cores em sequência:
- Usada como separador decorativo no topo/base das imagens

### 3. Cards com borda sutil
- Background: `rgba(255,255,255,0.03)` a `rgba(255,255,255,0.04)`
- Borda: `2px solid rgba(255,255,255,0.1)`
- Border-radius: 16px a 24px

### 4. Botão CTA
- Background: `linear-gradient(135deg, #ffd700, #ffaa00)`
- Texto: escuro (`#0b0e1a`)
- Border-radius: 50px (pill shape)
- Font-weight: 800
- Letter-spacing: 2px

---

## Formatos de Imagem

| Tipo    | Tamanho (px)  | Proporção | Uso                        |
|---------|--------------|-----------|----------------------------|
| Perfil  | 1080 x 1080  | 1:1       | Foto de perfil Instagram   |
| Post    | 1080 x 1080  | 1:1       | Post no feed               |
| Story   | 1080 x 1920  | 9:16      | Stories do Instagram       |
| Reel    | 1080 x 1920  | 9:16      | Capa de Reels              |

---

## Como Gerar Imagens com IA (Prompt de Referência)

Use este prompt como base ao pedir imagens para qualquer IA generativa:

### Prompt para Perfil (1080x1080)
```
Crie uma imagem 1080x1080 para foto de perfil do Instagram.
Fundo escuro (#0b0e1a) com brilhos sutis vermelho no canto superior esquerdo e azul no canto inferior direito (blur grande, opacidade baixa ~15%).
No centro: 4 barras verticais arredondadas lado a lado nas cores vermelho (#e53935), amarelo (#fdd835), azul (#1e88e5) e cinza (#757575).
Abaixo das barras: texto "SEU VOTO." em fonte bold/black branca, com o ponto final em amarelo (#fdd835).
Estilo: clean, moderno, dark mode. Fonte: Inter ou similar sans-serif.
```

### Prompt para Post (1080x1080)
```
Crie uma imagem 1080x1080 para post do Instagram.
Fundo escuro (#0b0e1a) com glows sutis vermelho e azul nos cantos.
No topo: linha fina horizontal com 4 cores (vermelho, amarelo, azul, cinza) representando o espectro político.
Centro: "SEU VOTO." em texto grande bold branco (ponto em amarelo).
Subtítulo: "Escolha seu lado. Doe para votar." em cinza (#6b7094).
Frase destaque: "O dinheiro fala. Qual lado vai dominar?" com "dinheiro" e "dominar" em amarelo (#fdd835).
Abaixo: 4 cards pequenos com ícones coloridos e nomes: Esquerda (vermelho), Centro (amarelo), Direita (azul), Nulo (cinza).
Rodapé: "seuvoto.digital" em texto pequeno cinza.
Estilo: dark mode, clean, moderno.
```

### Prompt para Story/Reel (1080x1920)
```
Crie uma imagem 1080x1920 vertical para Story/Reel do Instagram.
Fundo escuro (#0b0e1a) com brilhos grandes e sutis: vermelho no topo esquerdo, azul no canto inferior direito.
Barra lateral esquerda fina com 4 cores empilhadas (vermelho, amarelo, azul, cinza).
Centro: 4 barras verticais arredondadas (logo), texto "SEU VOTO." bold branco com ponto amarelo.
Subtítulo: "Doe para votar. O dinheiro fala."
Frase principal: "Escolha seu lado. Doe via Pix. Faça seu espectro dominar." — palavras "lado", "Pix" e "dominar" em amarelo.
Botão: "VOTE AGORA" com fundo dourado/amarelo e texto escuro, formato pill.
Rodapé: "seuvoto.digital" em cinza.
Estilo: vertical, dark mode, impactante, clean.
```

---

## Regras Gerais

1. **Nunca** usar fundo branco ou claro — sempre dark mode (#0b0e1a)
2. **Sempre** incluir o ponto amarelo após "SEU VOTO"
3. **Sempre** incluir "seuvoto.digital" como URL
4. As 4 cores dos espectros são fixas e não devem ser alteradas
5. Os glows de fundo devem ser sutis (opacidade 5-20%) — não devem competir com o conteúdo
6. Manter hierarquia: título grande > frase destaque > subtítulo > URL
7. Palavras-chave em amarelo (#fdd835) para destaque
8. O botão CTA sempre em formato pill com gradiente dourado

---

## Arquivos Gerados

Os HTMLs na pasta `assets/` podem ser editados e re-renderizados:
- `img-profile.html` → `profile.png` (1080x1080)
- `img-post.html` → `post.png` (1080x1080)
- `img-story.html` → `story.png` (1080x1920)
- `img-reel.html` → `reel.png` (1080x1920)
- `generate.js` — script Node.js para gerar todos os PNGs via Playwright

### Como re-gerar
```bash
cd /caminho/do/projeto
node assets/generate.js
```
Requisito: `playwright` instalado (`npm install playwright`).
