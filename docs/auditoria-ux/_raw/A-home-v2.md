# Auditoria UX/UI e Acessibilidade — Home v2 (fatia A)

Escopo: `src/app/v2.1/*`, `src/app/v2.2/*`, `src/app/client-layout.tsx`, `src/app/layout.tsx`, `src/app/globals.css`, `src/app/styles.css`, `src/components/v2/home/*`, `src/components/v2/shared/*`, `src/components/home/3d-model.tsx`, `tailwind.config.ts`. Todos os caminhos são relativos a `projetos/E2Barao/`.

Método: leitura estática (somente leitura). Não houve execução em navegador, Lighthouse nem medição de tela. Razões de contraste foram calculadas a partir do alfa das classes Tailwind sobre #fff e #000 (fundo puro; gradientes e imagens não foram considerados). Achados marcados "a verificar" dependem de runtime, de conteúdo (imagens/API) ou de confirmação visual.

Ativos x não montados (confirmado com grep em `src/`): `V2StickyPhrases`, `V2Approach`, `V2ProjectsScroll`, `V2Nav`, `V2SmoothScroll`, `V2ThemeProvider` e `Modelo3D` só aparecem na própria definição, sem import em nenhuma rota. Os achados nesses arquivos estão marcados "(não montado)" e têm severidade reduzida; se forem montados, a severidade sobe conforme indicado.

---

## Inventário

### Rotas
- `/` → `src/app/page.tsx:4` faz `redirect('/v2.2')`.
- `/v2.2` (home real) → `src/app/v2.2/page.tsx:9-15`: `<main>` com `V2HomeHeroV2`, `V2IntroText`, `V2ProjectsSpiral`, `V2Marquee`, `V2Footer`.
- `/v2.1` (variante legada, ainda roteável) → `src/app/v2.1/page.tsx:9-15`: mesma estrutura com `V2HomeHero` (`hero.tsx`).
- Layouts `v2.1` e `v2.2` adicionam `Header` (`components/header/header`, fora da fatia) — `src/app/v2.2/layout.tsx:9`.
- `V2Footer` também é usado em `/projects`, `/contacts`, `/experiences`, `/tecs`.
- Links internos: `#intro` (existe, `intro-text.tsx:80`), `#projects` (existe, `projects-spiral.tsx:512`), `#approach` (NÃO existe na v2.1, ver HOME-018), `/projects`, `/contacts`, `/tecs`, `/experiences` (páginas existem).
- APIs: `/api/chat` e `/api/projects` existem em `src/app/api/`.

### Componentes ativos na home
- Hero: `V2HomeHeroV2` (`hero-v2.tsx:134`, v2.2) e `V2HomeHero` (`hero.tsx:135`, v2.1).
- `V2IntroText` (`intro-text.tsx:6`), id `intro`, scroll-linked, 200vh.
- `V2ProjectsSpiral` (`projects-spiral.tsx:367`), carrossel 3D por scroll, id `projects`, abre `V2ProjectModal` (fora da fatia).
- `V2Marquee` (`marquee.tsx:46`), inteiro envolvido em link para `/tecs`.
- `V2Footer` (`footer.tsx:18`).

### Componentes não montados
`sticky-phrases.tsx`, `approach.tsx`, `projects-scroll.tsx`, `shared/nav.tsx`, `shared/smooth-scroll.tsx`, `shared/theme-provider.tsx`, `components/home/3d-model.tsx`.

### Estados
- Carregamento do 3D: spinner enquanto `isLoading` (`hero-v2.tsx:417-421`; `hero.tsx:490-494`). Só desliga em `onLoad`.
- Erro do 3D: ausente.
- Projetos: "Loading..." para loading e para lista vazia/erro (`projects-spiral.tsx:499-507`). Não há estado de erro nem de vazio próprios.
- Placeholder do card: `animate-pulse` (`projects-spiral.tsx:273`).
- Chat: loading com frases rotativas (`hero-v2.tsx:507-531`), resposta (`hero-v2.tsx:532-544`), saudação do dia (`hero-v2.tsx:545-565`), erro com mensagem localizada em 5 idiomas (`hero-v2.tsx:353-370`).
- Estado de tema claro/escuro: `client-layout.tsx:29` define `initialTheme` para v2 (`light`).

### Breakpoints e escala
- `html` 80% em ≤640px (`globals.css:42-45`); 150% em ≥1440px (`globals.css:89-93`); 170% em ≥2560px (`globals.css:95-99`); `html{width:calc(100vw - 17px)}` em ≥768px (`globals.css:101-105`).
- Breakpoints customizados `2k`/`4k`/`ultrawide` (`tailwind.config.ts:19-22`).

### Tipografia e cores
- Fontes carregadas: Rubik (`layout.tsx:8-11`, `display: 'swap'`). Poppins aparece em `styles.css:10` mas nunca é carregada. `font-mono` é usada em rótulos.
- Idiomas: pt, en, es, fr, zh (`switchers/language.tsx:4`). `intro-text.tsx:74` cai para en quando o idioma não é suportado.
- Cores de acento: cyan-400 (tema escuro) e blue-600 (tema claro).

### Peso dos assets (medidos)
- `public/scene.splinecode`: 1318 KB (carregado pela hero).
- `public/images/rain-nobg.png`: 1241 KB (usado só em `legacy/Experiences/page.tsx:34`).
- Imagens de approach: 103–189 KB (não montado).

---

## Pontos fortes

1. Spline carregado com `dynamic(..., { ssr: false })` e só quando a hero entra na viewport (`hero-v2.tsx:10-13` e `:159`, `:422`; `hero.tsx:10-13`, `:160`, `:495`). Evita o 3D no primeiro carregamento.
2. Fonte com `display: 'swap'` via `next/font` (`layout.tsx:8-10`).
3. Há um `<main>` e um único `<h1>` na home (`v2.2/page.tsx:9`; `hero-v2.tsx:396`).
4. Idioma com fallback em inglês em vários pontos (`intro-text.tsx:74`, `projects-spiral.tsx:605-614`, `hero-v2.tsx:242`).
5. CTA da intro com alvo de ~44px (`intro-text.tsx:115`, `px-6 py-3` + linha de texto `text-sm`) e texto em cor plena (`text-black` / `text-white`, `intro-text.tsx:115`), com contraste adequado.
6. Erro do chat é mostrado ao usuário com mensagem em 5 idiomas e registrado no console (`hero-v2.tsx:353-370`).
7. Enter envia e Shift+Enter quebra linha (`hero-v2.tsx:589-593`); textarea com altura automática limitada (`hero-v2.tsx:172-177`).
8. O som começa desligado por padrão (`hero-v2.tsx:141-147`), o que respeita a política de autoplay.
9. Vídeos de cards fora de foco são pausados e o tempo é guardado (`projects-spiral.tsx:202-205`).
10. Imagens do carrossel usam `next/image` com `sizes` (`projects-spiral.tsx:290-297`).
11. Links externos com `rel="noopener noreferrer"` (`footer.tsx:75`).
12. Respeito a safe-area e `dvh` no mobile (`styles.css:47-73`).
13. `text-balance` disponível (`globals.css:113-115`).

---

## Achados

Severidades: Crítico = bloqueia uma tarefa para um grupo de usuários; Alto = barreira ou falha clara com impacto real; Médio = problema que degrada a experiência; Baixo = polimento, manutenção ou código não montado.

| ID | Severidade | Categoria | Arquivo:linha | Evidência | Critério | Impacto no usuário | Recomendação | Esforço |
|---|---|---|---|---|---|---|---|---|
| HOME-001 | Crítico | Acessibilidade / teclado | src/components/v2/home/projects-spiral.tsx:239-256 e :253 | `<div className="absolute cursor-pointer group" ... onClick={onClick}>` sem role, tabIndex ou onKeyDown; cards não atuais com `pointerEvents: "none"` | WCAG 2.1.1 (A); 4.1.2 (A) | Quem usa teclado ou leitor de tela não abre nenhum projeto. O único atalho é o link "Ver todos", que fica oculto (HOME-026) | Trocar o card por `<button>` (ou link para a página do projeto) com aria-label = nome; tratar Enter e Espaço; girar o carrossel com setas; tirar pointerEvents none dos cards focáveis | M |
| HOME-002 | Alto | Movimento | src/components/v2/home/marquee.tsx:29-31; src/app/globals.css:144-150 | `animate-marquee-right linear infinite`, 25–35 s, sem pausa | WCAG 2.2.2 (A) | Três faixas de texto em loop contínuo sem como parar | Pausar em hover/focus e ter botão de pausa; `prefers-reduced-motion` para parar a animação | P |
| HOME-003 | Alto | Semântica / link | src/components/v2/home/marquee.tsx:53-66 | `<Link href="/tecs" className="block ...">` envolve `<section>` com h2 e 42 termos | WCAG 2.4.4 (A); 4.1.2 (A) | O nome acessível do link vira a lista inteira de tecnologias; qualquer clique na faixa navega, inclusive ao rolar no toque | Manter só o título (ou um "Ver todas as tecnologias") como link; não envolver a section | P |
| HOME-004 | Alto | Feedback de status | src/components/v2/home/hero-v2.tsx:507-546 (também hero.tsx:509-546) | Estados "Pensando..." e resposta do chat sem role ou aria-live | WCAG 4.1.3 (AA) | Quem usa leitor de tela não fica sabendo que o robô está processando nem que respondeu | Envolver a bolha em `role="status" aria-live="polite"`; erro com aria-live assertive | P |
| HOME-005 | Alto | Nome acessível | src/components/v2/home/hero-v2.tsx:599-611; hero.tsx:600-612 | `<button ...><svg .../></button>` sem texto, aria-label ou title | WCAG 4.1.2 (A) | Botão de enviar sem nome: o leitor anuncia só "botão" | aria-label localizado ("Enviar", "Send", "Enviar", "Envoyer", "发送") | P |
| HOME-006 | Alto | Rótulo de campo | src/components/v2/home/hero-v2.tsx:585-598; hero.tsx:586-599 | `<textarea placeholder="Interaja comigo...">` sem label | WCAG 3.3.2 (A); 1.3.1 (A) | Placeholder some ao digitar e não serve de rótulo | `<label className="sr-only">` ou aria-label com a mesma frase | P |
| HOME-007 | Alto | Foco visível | src/components/v2/home/hero-v2.tsx:596 e :583; hero.tsx:597 e :584 | `outline-none` no textarea; foco indicado só pela troca de cor da borda do wrapper (`focus-within:border-cyan-400`) | WCAG 2.4.7 (AA); 1.4.11 (AA) a verificar | Foco do campo de chat quase invisível, sobretudo no tema claro | Tirar `outline-none` do textarea e aplicar `focus-visible:ring-2` no wrapper, com contraste ≥3:1 | P |
| HOME-008 | Alto | Áudio / controle do usuário | src/components/v2/home/hero-v2.tsx:261-263 (listeners globais), :226-236 (liga som e toca), :288-297 (autoplay se não mudo), :346 e :352 (fala cada resposta); mesmo padrão em hero.tsx:255-263, :283-291 | Qualquer clique, tecla ou toque em qualquer ponto da página desmuta e toca a voz; cada resposta é falada sem pedido | WCAG 1.4.2 (A): áudio que toca sozinho por mais de 3 s precisa de controle claro; Nielsen #3 | Quem apertou Tab ou clicou em outro lugar ouve a voz de repente; o TTS pode competir com o leitor de tela | Tocar só após clique explícito no botão de som; remover listeners globais; não falar respostas sem ação do usuário | M |
| HOME-009 | Alto | Estado de erro | src/components/v2/home/hero-v2.tsx:417-429; hero.tsx:490-502 | `isLoading` só vira false em `onLoad`; não há onError nem timeout no Spline | Nielsen #9 (diagnóstico de erro) | Se o `scene.splinecode` falhar, o usuário fica com spinner eterno sobre espaço vazio na primeira dobra | Timeout (ex.: 15 s) que troque o spinner por mensagem e fallback estático; tratar erro do Spline | P |
| HOME-010 | Alto | Performance (LCP) | src/components/v2/home/hero-v2.tsx:422-429; hero.tsx:495-502; public/scene.splinecode (1318 KB) | Cena 3D de 1,3 MB + runtime Spline/three carregados ao entrar na viewport, sem poster | Core Web Vitals (LCP, TBT) | A primeira dobra demora a ficar pronta no celular; o hero é provavelmente o LCP | Poster estático (WebP/AVIF) até o Spline; compactar a cena; carregar o runtime após idle | M |
| HOME-011 | Alto | SSR / CWV / SEO | src/app/client-layout.tsx:26 (com src/app/layout.tsx:28-30) | `if (!mounted) return null;` | Core Web Vitals (FCP, LCP); indexação a verificar | O HTML inicial de todas as rotas fica sem conteúdo: tela em branco até a hidratação; crawlers e leitores não veem nada no HTML | Remover o gate e renderizar children; resolver o tema com initialTheme/script; deixar só o que depende de window dentro de efeitos | M |
| HOME-012 | Alto | Idioma da página | src/app/layout.tsx:26; nenhuma atribuição de `documentElement.lang` em src/ | `<html lang="pt-br" className={rubik.className}>` fixo, mesmo com 5 idiomas no seletor | WCAG 3.1.1 (A); 3.1.2 (AA) | Com EN, ES, FR ou ZH selecionado, o leitor de tela pronuncia o conteúdo com voz em português | Atualizar `document.documentElement.lang` em `changeLanguage` (`switchers/language.tsx:39`) | P |
| HOME-013 | Alto | Navegação por teclado | src/app/layout.tsx:27-31; src/app/client-layout.tsx:28-33; src/app/v2.2/page.tsx:9 | Não há link "pular para o conteúdo"; `<main>` sem id | WCAG 2.4.1 (A) | Quem usa teclado precisa passar pelo cabeçalho e pelo chat a cada página | `<a href="#main" className="sr-only focus:not-sr-only">` e `<main id="main">` | P |
| HOME-014 | Alto | Movimento / reduced motion | src/app/globals.css (sem `prefers-reduced-motion`; grep em src/ = 0 ocorrências); src/app/styles.css:444; hero-v2.tsx:627-636; projects-spiral.tsx:573; intro-text.tsx:22-36 | Animações infinitas (indicador de scroll, bounce, marquee, pulse) e scroll-linked sem regra de redução | WCAG 2.2.2 (A) para infinitas; 2.3.3 (AAA) para scroll-linked | Pessoas com sensibilidade a movimento recebem animação contínua | Bloco global `@media (prefers-reduced-motion: reduce)` e `useReducedMotion()` do framer-motion na hero, intro e spiral | M |
| HOME-015 | Alto | Performance (INP / CPU) | src/components/v2/home/projects-spiral.tsx:116, :119, :124 | `rafId = requestAnimationFrame(calculateProgress)` dentro de calculateProgress, que também roda a cada evento de scroll; o cleanup cancela só o último id; setState a cada frame (:113, :128) | Performance (INP, CPU, bateria) | Cada scroll inicia uma nova cadeia de rAF que nunca para; CPU sobe e a rolagem engasga | Um único loop controlado por scroll com throttle; cancelar a cadeia no unmount; não fazer setState por frame | M |
| HOME-016 | Alto | Estado de erro / vazio | src/components/v2/home/projects-spiral.tsx:147-162 (erro retorna []); :499-507 | `if (loading \|\| projects.length === 0)` mostra "Loading..." sem fim | Nielsen #9 | Se a API falhar ou não houver projetos, o usuário vê "Loading..." para sempre | Estado de erro com "Tentar novamente" e estado vazio próprio; "Loading..." só durante o carregamento | P |
| HOME-017 | Alto | i18n | src/components/v2/home/projects-spiral.tsx:378, :467-468 (também projects-scroll.tsx:300, :330-331) | `language === "pt-BR" ? "Projetos" : ... : "Projects"`; language só recebe pt, en, es, fr, zh (`switchers/language.tsx:4`, `:17-19`) | Nielsen #4; WCAG 3.1.2 (AA) | Visitante de português vê "Projects" e "Click to explore" no título da seção | Trocar por `language === "pt"` / `"en"` | P |
| HOME-018 | Alto | Fluxo / CTA quebrado | src/components/v2/home/hero.tsx:434-447 (href="#approach", onClick com getElementById("approach")); src/app/v2.1/page.tsx (não monta V2Approach; approach.tsx:139 tem id="approach") | "Descubra mais" não rola para lugar nenhum em /v2.1 | Nielsen #3 (controle) e #4 (consistência) | Botão principal da hero não faz nada na rota v2.1 | Apontar para `#intro` (como hero-v2.tsx:459) ou montar a seção | P |
| HOME-019 | Alto | Contraste | src/components/v2/shared/footer.tsx:21, :47-48, :92-96 | `textMuted = text-black/30` (≈2,1:1) na descrição `text-lg` e no copyright | WCAG 1.4.3 (AA) | Texto de apresentação e direitos quase ilegível no tema claro, em todas as páginas que usam o footer | `text-black/70` no claro e `text-white/70` no escuro (≥4,5:1) | P |
| HOME-020 | Alto | Contraste | src/components/v2/home/marquee.tsx:49, :56 | label `text-xs` com `text-black/30` (≈2,1:1) e `text-white/30` (≈2,4:1) | WCAG 1.4.3 (AA) | Rótulo "Tech Stack" (identifica a seção) difícil de ler | Subir para /60 ou /70 | P |
| HOME-021 | Alto | Contraste | src/components/v2/home/hero.tsx:369, :421, :557; hero-v2.tsx:375, :558 | `textMuted = text-black/50` (≈4,0:1, abaixo de 4,5) em subtítulos e no corpo do balão | WCAG 1.4.3 (AA) | "Designer & Desenvolvedor" e o texto do balão abaixo do mínimo no tema claro | `text-black/70` | P |
| HOME-022 | Alto | Contraste | src/components/v2/home/projects-spiral.tsx:525 (text-black/30, text-xs); :570 e :576 (text-black/20, text-[10px]) | "Clique para explorar" e "SCROLL" | WCAG 1.4.3 (AA) | Instrução essencial do carrossel quase invisível (≈2,1:1 e ≈1,6:1) | Subir para /60 e tamanho ≥12px | P |
| HOME-023 | Alto | Teclado / região rolável | src/components/v2/home/hero-v2.tsx:541 (`max-h-16 overflow-y-auto`); hero.tsx:543 (`max-h-40 overflow-y-auto`) | Região com rolagem sem tabIndex | WCAG 2.1.1 (A) | Resposta longa do robô fica cortada e não rola por teclado | Tirar o limite de altura ou pôr tabIndex=0 com role="region" e aria-label | P |
| HOME-024 | Alto | Contraste sobre imagem | src/components/v2/home/projects-spiral.tsx:326-331 (h3 branco com textShadow), :358 (text-white/70 text-xs), :299 (overlay só nos cards não atuais) | Título e legenda brancos sobre foto sem overlay no card atual | WCAG 1.4.3 (AA), a verificar (depende das imagens) | Nome do projeto pode ficar ilegível em fotos claras | Gradiente escuro fixo no rodapé do card, não só nos não atuais | M |
| HOME-025 | Alto | Movimento / mídia | src/components/v2/home/projects-spiral.tsx:192-216 (play no atual), :275-282 (video muted loop) | Vídeo em loop tocando sozinho no card atual, sem controle | WCAG 2.2.2 (A), a verificar (só se houver mp4 nas imagens do projeto) | Vídeo em movimento sem pausa ao lado de outros conteúdos | Botão de pausa no card ou não tocar automaticamente | P |
| HOME-026 | Médio | Foco oculto | src/components/v2/home/projects-spiral.tsx:584-595 | `initial opacity 0`, `animate opacity progress > 0.94 ? 1 : 0`, com o Link sempre no DOM | WCAG 2.4.7 (AA) | Tab cai em link invisível antes do rodapé | `visibility: hidden` ou `inert` enquanto oculto | P |
| HOME-027 | Médio | Estrutura de títulos | src/components/v2/home/projects-spiral.tsx:522-524 | "Projetos" é `<p>`; a seção não tem h2 | WCAG 1.3.1 (A); 2.4.6 (AA) | Leitor de tela pula a seção de projetos na lista de títulos | Trocar por h2 com a mesma classe | P |
| HOME-028 | Médio | Alvo de toque | src/components/v2/home/hero-v2.tsx:605 (w-6 h-6 = 24px); hero.tsx:606 (w-7 = 28px); hero-v2.tsx:433-439 (p-2 + ícone 16px ≈ 32px); hero.tsx:466-472 (≈38px); hero-v2.tsx:483, :489, :495 (text-[10px] px-3 py-2 ≈ 28–30px) | WCAG 2.5.8 (AA) passa só com ≥24px; a recomendação é 44px | Dedos erram o botão de enviar e os CTAs laterais | min-h-11 e min-w-11 (44px) em enviar, som e CTAs | P |
| HOME-029 | Médio | Nome / estado | src/components/v2/home/hero-v2.tsx:433-439; hero.tsx:466-472 | Botão de som só com `title`, sem aria-label nem aria-pressed; estado só pelo ícone | WCAG 4.1.2 (A) | Leitor de tela não informa se o som está ligado | aria-label fixo e `aria-pressed={!isMuted}` | P |
| HOME-030 | Médio | Legibilidade | src/components/v2/home/hero.tsx:391 (text-[10px]); hero.tsx:627 e hero-v2.tsx:625 (text-[8px] "Scroll"); hero-v2.tsx:483, :489, :495 (text-[10px]); projects-spiral.tsx:522, :576 | Textos de 8 a 10px | WCAG 1.4.4 (AA); Nielsen #8 | Rótulos quase ilegíveis em telas de 320–390px | Mínimo text-xs (12px) | P |
| HOME-031 | Médio | Tipografia responsiva | src/app/globals.css:42-45 (`:root{font-size:80%}` em ≤640px) | Tailwind usa rem: text-xs vira ≈9,6px e text-sm ≈11,2px no mobile | WCAG 1.4.4 (AA); Nielsen #8 | O corpo do chat (text-xs, hero-v2.tsx:541) fica ≈9,6px em 320–640px | Remover a redução global e usar clamp() por viewport | M |
| HOME-032 | Médio | Responsivo (2560px) | src/app/globals.css:89-99 (150% em ≥1440; 170% em ≥2560); tailwind.config.ts:19-22 (screens 2k/4k); hero.tsx:400 (2xl:text-8xl) | rem escala em 1440 e 2560, e os breakpoints customizados não batem com o 2xl padrão | WCAG 1.4.10 (a verificar); consistência | Em 1440px o texto e os espaçamentos ficam ~1,5x; blocos com largura fixa (ex.: cards de 560px) não acompanham | Padronizar a escala e os breakpoints; testar 1280, 1440, 1920 e 2560 | M |
| HOME-033 | Médio | Reflow / scroll horizontal | src/app/globals.css:101-105 (`html{width:calc(100vw - 17px)}` em ≥768px) e :19 (`overflow-x: hidden`) | Largura fixa que desconta a scrollbar, com corte horizontal | WCAG 1.4.10 (AA), a verificar em zoom 400% e 320px | Com zoom ou scrollbar overlay, conteúdo cortado sem barra para alcançá-lo | Remover a largura fixa e usar 100% | P |
| HOME-034 | Médio | Sobreposição | src/components/v2/home/hero-v2.tsx:389 (h1 z-0, pointer-events-none) e :416 (canvas z-10) | Nome grande sob o canvas 3D | WCAG 1.4.3 a verificar | O nome é parcialmente coberto pelo modelo; o contraste depende do fundo | Tirar o nome da área do canvas ou dar fundo sólido | M |
| HOME-035 | Médio | Contraste (texto grande) | src/components/v2/home/hero.tsx:404 (`textSubtle = text-white/20` em "Edson") | ≈1,7:1 no tema escuro | WCAG 1.4.3 (texto grande exige 3:1) | Parte do nome quase invisível | `text-white/50` | P |
| HOME-036 | Médio | Contraste (número) | src/components/v2/home/projects-spiral.tsx:530 (text-black/10; white/40) | Contador "01" com ≈1,25:1 no tema claro | WCAG 1.4.3 (AA), se for informação | Posição no carrossel quase invisível | `text-black/40` | P |
| HOME-037 | Médio | Controle / navegação | src/components/v2/home/projects-spiral.tsx:486-497 (200–350vh sticky); intro-text.tsx:81 (h-[200vh]) | Rolagem vertical controla rotação e fades; não há alternativa com botões | Nielsen #3 (controle) e #7 (flexibilidade) | Quem não usa roda de mouse precisa de muito scroll | Botões anterior e próximo que disparam a mesma animação; reduzir a altura | M |
| HOME-038 | Médio | Movimento / scroll | src/components/v2/home/hero-v2.tsx:459-480 (rAF de 800ms, easeOutCubic, headerHeight 80 fixo) vs src/app/globals.css:6 (`scroll-behavior: smooth`) | Animação manual de scroll sem reduced motion e com altura de header fixa | WCAG 2.3.3 (AAA); Nielsen #7 | Duas animações de scroll competindo; header de 80px quebra em outros tamanhos | `scrollIntoView` com `behavior` que respeite reduced motion; `scroll-margin-top` | P |
| HOME-039 | Médio | i18n | src/components/v2/home/hero-v2.tsx:438 (title do botão de som) | es, fr e zh recebem "Enable audio" / "Mute" | Nielsen #4; WCAG 3.1.2 (AA) | Tooltip em inglês para quem usa francês ou espanhol | Mapear os 5 idiomas como em hero.tsx:472 | P |
| HOME-040 | Médio | i18n | src/components/v2/home/hero.tsx:458; hero-v2.tsx:497 ("Contato & CV" fixo) | Texto em português em EN, ES, FR e ZH | Nielsen #4 | Mistura de idiomas no CTA | Chave de tradução | P |
| HOME-041 | Médio | i18n / copy | src/components/v2/home/hero-v2.tsx:595 ("Interactúa comigo"); hero.tsx:596 (correto: "conmigo") | Pronome português no placeholder em espanhol | Nielsen #4; qualidade de copy | Erro visível para quem usa espanhol | Corrigir para "conmigo" | P |
| HOME-042 | Médio | Lógica do chat | src/components/v2/home/hero-v2.tsx:305 e :313; listas hero-v2.tsx:106 e :112-113 (inclui "no") | Matching por substring: "no" casa com "nome", "nosso" | Nielsen #5 (prevenção de erros) | "Qual o nome do projeto?" recebe "Sem problemas!" como resposta de recusa | Comparar por palavra inteira (regex com \b) | P |
| HOME-043 | Médio | Performance (rede) | src/components/v2/home/projects-spiral.tsx:26-37 | Para cada card, até 6 requisições HEAD sequenciais (.mp4, .png, .webm, .mov, .gif, .jpg) antes de mostrar a imagem | Core Web Vitals (LCP da seção) | Até 36 requisições para 6 projetos; cards demoram a aparecer | Usar `imageUrls` que a API já devolve; não sondar extensões | P |
| HOME-044 | Médio | Estilo (anti-slop) | src/app/layout.tsx:8-11 (Rubik); src/app/styles.css:9-10 (Poppins declarada, nunca carregada); font-mono em hero.tsx:391, intro-text.tsx:89, projects-spiral.tsx:522 | Três famílias (Rubik, Poppins que cai para fallback, mono) e rótulos uppercase com tracking .3em em toda seção | Anti-slop #10 (mais de 2 famílias); Nielsen #4 | Hierarquia inconsistente; Poppins cai no padrão do sistema | Carregar só Rubik; remover Poppins; usar mono num único padrão | P |
| HOME-045 | Baixo | Estilo (anti-slop) | src/components/v2/home/projects-spiral.tsx:270 (shadow-2xl shadow-black/70) | Sombra pesada nos cards | Anti-slop #10 | Visual genérico | `shadow-md` ou `shadow-lg` | P |
| HOME-046 | Baixo | Tailwind | tailwind.config.ts:17 (`'amarelo': 'FFC700'`, sem #) | Cor inválida; a classe é ignorada (sem uso hoje em src/) | Anti-slop #10 (regra do tailwind) | Nenhum hoje; quem usar `text-amarelo` não vê cor | Adicionar `#` | P |
| HOME-047 | Baixo | CSS | src/app/globals.css:11 (`--font-subtitle: 'adelphi-pe-variable, sans-serif;';`) | Aspas erradas e variável não usada | — | Nenhum (código morto) | Remover | P |
| HOME-048 | Baixo | SEO / i18n | src/app/layout.tsx:14-15 | Metadata em inglês ("Portfolio of a Web Developer") com título em português e `lang="pt-br"` | a verificar | Prévias de compartilhamento em inglês | Metadata localizada (generateMetadata) | P |
| HOME-049 | Baixo | Copy | src/components/v2/home/hero-v2.tsx:59 e hero.tsx:60 ("只需要输入想。") | Frase em chinês incompleta (verificar com falante nativo) | — | Copy estranho em ZH | Revisar copy | P |
| HOME-050 | Baixo | Copy | src/components/v2/home/hero.tsx:53 e :91; hero-v2.tsx:52 e :90 ("comment il lead") | Anglicismo em francês | — | Pouco natural para quem lê francês | "comment il dirige" | P |
| HOME-051 | Baixo | Links externos | src/components/v2/shared/footer.tsx:71-80 (target _blank sem aviso); :81-86 ("Email") | Link que abre nova aba sem indicação; texto genérico | WCAG 2.4.4 (boa prática) | Surpresa ao abrir nova aba | "(abre em nova aba)" no texto ou ícone com aria-label | P |
| HOME-052 | Baixo | Performance | src/app/globals.css:107-109 (`body { transition: all .4s }`) | Transição em todas as propriedades do body | — | Repaints desnecessários | Remover ou limitar a propriedades específicas | P |
| HOME-053 | Baixo | Responsivo | src/components/v2/home/hero.tsx:377 (`h-[calc(100vh-4.5rem)]`); hero-v2.tsx:382 (`h-[calc(100vh-6rem)]`) | 100vh fora das classes hero-mobile (que usam dvh) | a verificar (iOS) | Cortes perto do chat em barras de navegador móvel | Usar dvh | P |
| HOME-054 | Baixo | Peso morto | src/app/styles.css:429-446 + public/images/rain-nobg.png (1241 KB) | Fundo usado só em src/app/legacy/Experiences/page.tsx:34 | — | Nenhum na home; peso morto no repositório | Mover para legacy ou remover | P |
| HOME-055 | Baixo | Performance (render) | src/components/v2/home/hero.tsx:379-382; hero-v2.tsx:383-386 | Filtro feTurbulence em SVG inline cobrindo a seção inteira | — | Custo de GPU em telas grandes | Imagem de ruído pré-renderizada | P |
| HOME-056 | Baixo | Manutenibilidade | src/components/v2/home/hero.tsx:25-105 e hero-v2.tsx:25-103 (welcomePhrases, affirmations, negations duplicados) | Copy duplicado em dois arquivos | — | Divergência de texto entre v2.1 e v2.2 | Mover para src/data | M |
| HOME-057 | Baixo | Responsivo (não reativo) | src/components/v2/home/projects-spiral.tsx:484 e :486-487 | `window.innerWidth` lido no render e no useMemo | — | headerOffset e sectionHeight não atualizam ao girar o celular | Estado com listener de resize | P |
| HOME-058 | Baixo (não montado; Alto se montado) | Dialog / foco | src/components/v2/home/projects-scroll.tsx:157-165 e :174-181 | Overlay sem role="dialog" nem aria-modal nem foco; botão fechar sem aria-label | WCAG 4.1.2 (A); 2.4.3 (A) | — | role="dialog", aria-modal, foco no botão de fechar, aria-label | M |
| HOME-059 | Baixo (não montado) | i18n / rótulos | src/components/v2/home/projects-scroll.tsx:210 (`String(6)`), :265 ("Visitar"), :281 ("Source"), :399 ("GH") | Total fixo em 6; textos fixos em PT e EN; "GH" como nome do link | WCAG 2.4.4; Nielsen #4 | — | `projects.length` e chaves de tradução | P |
| HOME-060 | Baixo (não montado; Alto se montado) | Nome acessível | src/components/v2/shared/nav.tsx:81-95 e :98-104 | Botão de tema e hambúrguer sem aria-label; hambúrguer sem aria-expanded nem aria-controls; `<nav>` sem nome | WCAG 4.1.2 (A) | — | aria-label e aria-expanded | P |
| HOME-061 | Baixo (não montado) | Visual / tema | src/components/v2/shared/nav.tsx:36 (`menuBg = "bg-white/95"` fixo) | Menu mobile branco também no tema escuro | Nielsen #4 | — | Usar bgClass do tema | P |
| HOME-062 | Baixo (não montado) | Semântica | src/components/v2/home/sticky-phrases.tsx:160-165 | Glow repete o texto da palavra sem aria-hidden | WCAG 1.3.1 (A) | — | aria-hidden="true" no glow | P |
| HOME-063 | Baixo (não montado) | Estilo (anti-slop) | src/components/v2/home/sticky-phrases.tsx:177-180 (#22d3ee→#a78bfa; #2563eb→#7c3aed) e :180 (`gradientShift 3s ease infinite`) | Gradiente azul→violeta no texto e animação infinita | Anti-slop #1 e #2; WCAG 2.2.2 (A) | — | Cor sólida com contraste; sem loop | P |
| HOME-064 | Baixo (não montado) | Performance / alt | src/components/v2/home/sticky-phrases.tsx:223 e :284-296 (3×280vh + espaçadores); src/components/v2/home/approach.tsx:84-89 (alt={section.title}, sem sizes) | Scroll de ~1000vh; alt genérico ("Front-End"); imagens sem sizes | Core Web Vitals; WCAG 1.1.1 (A) | — | Reduzir altura; alt descritivo; sizes | M |
| HOME-065 | Baixo (não montado) | Contraste | src/components/v2/home/approach.tsx:116 (text-lg, text-black/50 ≈4,0:1), :129-130 (text-black/20, text-black/30) | Corpo e rótulos abaixo do mínimo no tema claro | WCAG 1.4.3 (AA) | — | Subir para /70 | P |
| HOME-066 | Baixo (não montado) | Scroll | src/components/v2/shared/smooth-scroll.tsx:12-19 (Lenis) + src/app/globals.css:6 (`scroll-behavior: smooth`) + smooth-scroll.tsx:30-40 (efeito duplicado) | Dois motores de smooth scroll; sem reduced motion | Nielsen #7 | — | Escolher um e respeitar reduced motion | P |
| HOME-067 | Baixo (não montado) | Tema / hidratação | src/components/v2/shared/theme-provider.tsx:17-23 (localStorage no initializer) e :14 (useV2Theme); tema real em src/app/client-layout.tsx:29 | Segundo sistema de tema (chave "v2-theme"); risco de hidratação divergente | Nielsen #4 | — | Remover ou unificar com switchers | P |
| HOME-068 | Baixo (não montado; Alto se montado) | Áudio / semântica | src/components/home/3d-model.tsx:13 e :17 (playWelcome ao carregar), :21 (`<main>` duplicado), :22 (`w-[100vw] h-[100vh]`), :29-34 (canvas sem nome) | Voz automática sem controle; segundo `<main>`; 3D sem role nem label | WCAG 1.4.2 (A); 1.1.1 (A); 1.3.1 (A) | — | Remover o autoplay; trocar `<main>` por `<section>`; role e label no 3D | P |

---

## Observações finais

- Os 5 pontos de maior impacto são HOME-001, HOME-008, HOME-011, HOME-010 e HOME-002.
- Achados marcados "a verificar" dependem de runtime (HOME-024, HOME-025, HOME-032, HOME-033, HOME-034, HOME-048, HOME-053) ou de confirmação com falante nativo (HOME-049, HOME-050).
- Esta auditoria não cobre `Header` (`components/header/header`), `switchers/*`, `use-welcome-audio`, `v2/projects/project-modal.tsx` (usado pelo spiral, mesmo padrão de diálogo de HOME-058) nem `api/*`. Esses arquivos estão fora da fatia.
