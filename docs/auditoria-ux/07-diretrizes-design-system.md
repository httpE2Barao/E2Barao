# 07 · Diretrizes de design system (proposta)

Base: skills `design-guardrails` e `impeccable` do `ai-agent`, WCAG 2.2 AA e o que o código já usa. **É uma proposta para decisão do dono**: ela muda a identidade neon no tema claro, então mostre a paleta antes de aplicar.

## 1. Diagnóstico do sistema visual atual

| Item | Estado atual (verificado) | Guardrail / critério | Situação |
|---|---|---|---|
| Fontes | `Rubik` via `next/font` (layout); `--font-subtitle: 'adelphi-pe-variable, sans-serif;'` em `globals.css` (o valor inteiro está entre aspas, então vira o nome de uma fonte inexistente `"adelphi-pe-variable, sans-serif;"` e o fallback `sans-serif` nunca é aplicado) | ≤ 2 famílias | Rubik OK; a variável de subtítulo está quebrada |
| Cores da marca | `#00FFFF`, `#8FFFFF`, `#0094FF`, `#00FF1A`, `#FFC700`, `#FF8A00` + azuis do bloco "cores modernas" (`#2563eb`…) em `globals.css` | ≤ 3 cores (primária, acento, neutra) | 2 paletas concorrentes; 11 cores nomeadas |
| Tailwind | `'amarelo': 'FFC700'` (sem `#`) | cor válida | classe `bg-amarelo`/`text-amarelo` não funciona |
| Gradientes | `--gradient-primary` azul→azul claro em `.btn` | proibido azul→roxo e botão com gradiente | não é azul→roxo, mas `.btn` usa gradiente + `translateY(-2px)` no hover |
| Cartões | `.card` com `backdrop-filter: blur(10px)` e borda translúcida | evitar sombra pesada / cards aninhados 3+ níveis | aceitável; verificar aninhamento nas views 3D |
| Tamanho de texto | `:root{font-size:80%}` ≤ 640 px · `150%` ≥ 1440 px · `170%` ≥ 2560 px | texto redimensionável (1.4.4) | o escalonamento por `html` é frágil; textos de 10–12 px aparecem em vários achados |
| Largura | `html{width:calc(100vw - 17px)}` ≥ 768 px | — | hack de scrollbar; pode cortar conteúdo e causar overflow |
| Motion | animações infinitas (marquee, pulso, órbitas), `fadeIn .5s`; nenhum `prefers-reduced-motion` | transições ≤ 300 ms; reduzir movimento | falha |
| Duplicidade | `.animate-spin` redefinido para animar `fadeIn` + `spin` | uma definição por utilitário | sobrescreve o utilitário do Tailwind |

## 2. Contraste das cores da marca (calculado, WCAG)

Razão de contraste (limite AA: **4,5:1** texto normal · **3:1** texto grande e componentes de UI).

| Cor atual | Sobre branco | Sobre preto | Uso seguro hoje |
|---|---|---|---|
| `#00FFFF` azul-main | **1,25:1** ✗ | 16,75:1 ✓ | só sobre fundo escuro |
| `#8FFFFF` azul-fundo | **1,17:1** ✗ | 17,92:1 ✓ | só sobre fundo escuro |
| `#0094FF` azul-escuro | 3,14:1 (✓ só texto grande/ícone) | 6,68:1 ✓ | texto grande; não para corpo |
| `#00FF1A` verde | **1,37:1** ✗ | 15,32:1 ✓ | só sobre fundo escuro |
| `#FFC700` amarelo | **1,56:1** ✗ | 13,42:1 ✓ | só sobre fundo escuro |
| `#FF8A00` laranja | **2,36:1** ✗ | 8,89:1 ✓ | só sobre fundo escuro |
| `#2563eb` primary-blue | 5,17:1 ✓ | 4,06:1 ✗ | texto no claro |
| `#60a5fa` accent-blue | 2,54:1 ✗ | 8,26:1 ✓ | só no escuro |
| `#10b981` success | 2,54:1 ✗ | 8,28:1 ✓ | texto de sucesso no claro falha |
| `#f59e0b` warning | 2,15:1 ✗ | 9,78:1 ✓ | texto de aviso no claro falha |
| `#ef4444` error | 3,76:1 ✗ (texto normal) | 5,58:1 ✓ | erro em texto pequeno no claro falha |

**Regra proposta:** o neon continua como **cor de destaque em fundos escuros**, preenchimentos e decoração. Em fundo claro, texto, links e ícones informativos usam a variante "no claro":

| Papel | Escuro (fundo `#0A0A0A`) | Claro (fundo `#FFFFFF`/`#F8FAFC`) | Contraste no claro |
|---|---|---|---|
| Acento principal (ciano) | `#00FFFF` | `#006B73` | 6,27:1 |
| Acento secundário (azul) | `#60A5FA` | `#0B5FC7` | 6,04:1 |
| Destaque quente (âmbar) | `#FFC700` | `#7A5200` | 6,92:1 |
| Sucesso | `#4ADE80` (verificar) | `#15803D` | 5,02:1 |
| Erro | `#F87171` (verificar) | `#B91C1C` | 6,47:1 |
| Aviso | `#FBBF24` (verificar) | `#7A5200` | 6,92:1 |
| Texto principal | `#F4F4F5` | `#0F172A` | > 15:1 |
| Texto de apoio | `#A1A1AA` (7,72:1) | `#52606D` | 6,46:1 |
| Texto desabilitado/legenda | — | `#64748B` | 4,76:1 (mínimo; não usar abaixo de 12 px) |

Os valores marcados "(verificar)" para o tema escuro não foram calculados; só os do tema claro e `#A1A1AA` foram.

## 3. Tokens recomendados

```css
:root {
  /* cor (tema claro) */
  --c-bg: #ffffff;        --c-surface: #f8fafc;
  --c-text: #0f172a;      --c-text-muted: #52606d;
  --c-accent: #006b73;    --c-accent-2: #0b5fc7;
  --c-success: #15803d;   --c-error: #b91c1c;   --c-warning: #7a5200;
  --c-focus: #0b5fc7;     /* anel de foco ≥ 3:1 contra fundo e contra o elemento */
  /* neon só como decoração/realce sobre escuro */
  --neon-cyan: #00ffff;   --neon-green: #00ff1a;  --neon-amber: #ffc700;

  /* tipografia: base 16 px real; escala 1.25 */
  --fs-xs: .8125rem;  /* 13 px = mínimo para texto informativo */
  --fs-sm: .875rem;   --fs-md: 1rem;   --fs-lg: 1.25rem;
  --fs-xl: 1.563rem;  --fs-2xl: 1.953rem; --fs-3xl: clamp(2.4rem, 4vw + 1rem, 3.8rem);
  --lh-body: 1.6;     --lh-tight: 1.15;

  /* espaço 4/8 px */
  --s-1: .25rem; --s-2: .5rem; --s-3: .75rem; --s-4: 1rem; --s-6: 1.5rem; --s-8: 2rem; --s-12: 3rem;

  /* alvo e raio */
  --hit-min: 44px;  --radius: 12px;

  /* motion */
  --dur-1: 150ms; --dur-2: 250ms; --ease: cubic-bezier(.2,.8,.2,1);
}
[data-theme="dark"] {
  --c-bg: #0a0a0a;      --c-surface: #111113;
  --c-text: #f4f4f5;    --c-text-muted: #a1a1aa;
  --c-accent: #00ffff;  --c-accent-2: #60a5fa;
  --c-focus: #ffffff;
}
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation-duration: .01ms !important; animation-iteration-count: 1 !important; transition-duration: .01ms !important; scroll-behavior: auto !important; }
}
:focus-visible { outline: 3px solid var(--c-focus); outline-offset: 3px; border-radius: 4px; }
```

Ajustes de base que vêm junto:
- Tirar o escalonamento `font-size` 80% / 150% / 170% do `html`; deixar o `html` em 100% e usar a escala `clamp()` acima. Isso respeita a preferência de tamanho do navegador (1.4.4) e elimina os textos de 10–12 px.
- Remover `html{width:calc(100vw - 17px)}`; usar `scrollbar-gutter: stable` se precisar reservar a barra.
- Corrigir `--font-subtitle` (tirar as aspas e o `;` do valor) ou eliminar a variável se não for usada.
- Tailwind: `'amarelo': '#FFC700'` ou migrar as cores para `var(--…)`.

## 4. Padrões de componente

| Componente | Contrato mínimo |
|---|---|
| **Button** | elemento `<button>`/`<a>`; altura ≥ 44 px; rótulo visível ou `aria-label`; estados hover, `:focus-visible`, `:disabled`, loading (`aria-busy`); sem gradiente |
| **Field** | `<label for>` visível (não só placeholder), `id`, `aria-describedby` (ajuda + erro), `aria-invalid`, `autocomplete`, erro com texto e ícone (nunca só cor) |
| **Toast / status** | `role="status"` (informativo) ou `role="alert"` (erro); não some em < 5 s; tem fechar; não rouba foco |
| **Modal** | `<dialog>` ou `role="dialog" aria-modal="true" aria-labelledby`; foco entra no título/primeiro controle, Tab preso, Esc fecha, foco volta ao gatilho; `inert` no fundo; scroll bloqueado |
| **Tabs** | `role="tablist/tab/tabpanel"`, `aria-selected`, setas esquerda/direita, `Home`/`End` |
| **Card clicável** | um único `<a>` ou `<button>` cobrindo o card (pseudo-elemento), nome acessível = título do projeto |
| **Carrossel / spiral** | botões Anterior/Próximo reais, setas do teclado, `aria-roledescription="carousel"`, pausa para qualquer auto-rotação |
| **Marquee** | pausa em hover/foco, botão "Pausar", parado com `prefers-reduced-motion` |
| **Mídia em loop** | `muted`, `playsinline`, botão de pausa, `poster`, `preload="none"`, parada com reduced motion |
| **Áudio / voz** | só por ação do usuário; botão com estado (`aria-pressed`); transcrição sempre visível (o texto já aparece no chat) |
| **Visualização 3D** | botão para entrar/sair do modo exploração; alternativa textual equivalente (lista/tabela filtrável); detecção de WebGL; limite de partículas em mobile |
| **Seletor de idioma/tema** | `aria-label`, `aria-pressed`/`aria-current`, persistência, aplica `lang` no `<html>` |

## 5. Regras anti-"AI slop" aplicadas ao projeto

Checagem com a tabela do `design-guardrails`:

| Proibido | Presente? | Observação |
|---|---|---|
| Gradiente azul→roxo | não encontrado | `.btn` usa azul→azul claro; remover mesmo assim (botão com gradiente) |
| Inter como única fonte | não | Rubik; ok |
| Blobs 3D / formas abstratas | **sim, por escolha** | hero Spline e galáxias são o conceito do site; manter, mas com fallback estático e controle de movimento |
| Cards com sombra pesada | parcial | `--shadow-lg` definido; auditar uso |
| Layout 3 colunas simétrico | a verificar | a maior parte da home é editorial; ok |
| Texto sobre imagem sem overlay | **sim** | HOME-024: título do projeto sobre foto; adicionar overlay/gradiente escuro |
| Animação > 400 ms / loops infinitos | **sim** | marquee, pulsos, órbitas; ver Onda 1 |
| Alvos de toque < 44 px | **sim** | botões de ícone das visualizações |

Decisão de estética recomendada para documentar no repo (pilar 1 do guardrail): **"Print Tech + Neon Grid contido"** — grid editorial, neon apenas em escuro, como acento. Isso é uma sugestão: confirme com o dono.

## 6. Hierarquia e conteúdo

- Um `<h1>` por página, sem pular níveis (h1 → h2 → h3). Verificar a home e as views de tecnologias.
- Títulos de seção e rótulos de botão em linguagem do visitante ("Ver projeto", "Enviar mensagem"), nunca "Click to explore" fixo em inglês.
- Rótulos de seção do CV em um dicionário único; "Idiomas" (e não "Linguagens", que lê como linguagens de programação).
- Mensagens de erro: o que houve + o que fazer ("Não foi possível enviar. Tente de novo ou escreva para …").
