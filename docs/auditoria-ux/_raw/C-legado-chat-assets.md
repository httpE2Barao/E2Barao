# Auditoria C — UI legada, assistente Cógnis/áudio, assets e metadados

Escopo: somente leitura. Caminhos relativos a `projetos/E2Barao/`. "a verificar" = não confirmado em runtime ou sem evidência suficiente no código.

---

## Mapa de rotas

Geração: **v1/legacy** (Header + switchers, tema escuro), **v2.1**, **v2.2** (atual). Status: ativa / legada / teste / admin / órfã.

| Rota | Arquivo | Geração | Status | Linkada por |
|---|---|---|---|---|
| `/` | `src/app/page.tsx:4` (`redirect('/v2.2')`) | v2.2 (entrada) | ativa (redirect) | URL raiz; logo do header legado (`header/logo.tsx:191`, `changePage(0)`) |
| `/v2.2` | `src/app/v2.2/page.tsx` + `v2.2/layout.tsx` | v2.2 | **ativa (home real)** | redirect de `/`; `app/legacy/page.tsx:6` (import) |
| `/v2.1` | `src/app/v2.1/page.tsx` | v2.1 | legada (alternativa) | **nenhuma** (só import dinâmico em `legacy/page.tsx:5`) |
| `/legacy` | `src/app/legacy/page.tsx` | v1 (switch por largura) | legada | **nenhuma** |
| `/legacy/Projects` | `src/app/legacy/Projects/page.tsx` | v1 | legada/órfã | nenhuma (header usa `/projects`) |
| `/legacy/Experiences` | `src/app/legacy/Experiences/page.tsx` | v1 | legada/órfã | nenhuma |
| `/legacy/Tecs` | `src/app/legacy/Tecs/page.tsx` | v1 | legada/órfã | nenhuma |
| `/legacy/Contacts` | `src/app/legacy/Contacts/page.tsx` | v1 | legada/órfã | nenhuma |
| `/projects` | `src/app/projects/page.tsx` → `components/v2/projects/page` | v2 (+ header v1) | **ativa** | header `switchers/pages.tsx:132`; footer `v2/shared/footer.tsx:58`; `v2/home/projects-spiral.tsx:596`; `hero.tsx:449`; `hero-v2.tsx` |
| `/experiences` | `src/app/experiences/page.tsx` | v2 (+ header v1) | **ativa** | header `pages.tsx:135`; footer `footer.tsx:59` |
| `/tecs` | `src/app/tecs/page.tsx` | v2 (+ header v1) | **ativa** | header `pages.tsx:138`; footer `footer.tsx:60`; `v2/home/marquee.tsx:53` |
| `/contacts` | `src/app/contacts/page.tsx` | v2 (+ header v1) | **ativa** | header `pages.tsx:141`; footer `footer.tsx:61`; `hero.tsx:455`; `hero-v2.tsx:494` |
| `/projects-legacy` | `src/app/projects-legacy/page.tsx` | v2 duplicada (sem Footer) | teste/legada | nenhuma |
| `/tecs-test` | `src/app/tecs-test/page.tsx` → `components/v2/tecs/tecs-test.tsx` | teste | teste | nenhuma |
| `/cv` | `src/app/cv/page.tsx:11` (iframe `/api/cv/generate`) | utilitária | órfã (a verificar) | nenhuma (só `/api/cv/generate` é linkado em `v2/contacts/page.tsx:371`) |
| `/admin` | `src/app/admin/page.tsx:4` (redirect) | admin | admin | nenhuma; middleware intercepta antes (`middleware.ts:7`) |
| `/admin/v2/dashboard` | `src/app/admin/v2/dashboard/page.tsx` | admin | admin | `admin/sidebar.tsx`, `/admin/v2/projects|skills|cv-builder` linkados em `dashboard/page.tsx:119,126,133` |
| `/admin/v2/{projects,skills,cv-builder,contact,content,education,experience}` | `src/app/admin/v2/*/page.tsx` | admin | admin | sidebar/dashboard |
| `/api/redirect/[...path]` | `src/app/api/redirect/[...path]/route.ts` | API | **quebrada** (ver LEG-014) | nenhuma |

Observações de navegação entre gerações:
- O header **v1** (`components/header/*`) é renderizado por `client-layout.tsx:30` em todas as rotas que não começam com `/v2` nem `/admin`, e os layouts `v2.1/layout.tsx:9` e `v2.2/layout.tsx:9` importam o mesmo header. Resultado: **o header v1 é a única navegação** das páginas v2. `V2Nav` (`components/v2/shared/nav.tsx:16`) não é importado em lugar nenhum.
- O header v1 navega por `router.push` a partir de `switchers/pages.tsx:124-151` e não por `<a href>`, então os itens não são links reais.
- As rotas `/legacy/*` não são alcançáveis por navegação: o header aponta para `/projects`, `/experiences` etc. (v2), nunca para `/legacy/*`.
- `/v2.1` e `/legacy` são indexáveis sem `noindex` e sem `canonical` (LEG-060).

---

## Inventário de assets (`public/`, 167 arquivos, ~223 MB no total)

| Grupo | Arquivo | Tamanho | Observação |
|---|---|---|---|
| Vídeo | `public/video/webtour-webfolio-2025.mp4` | 56.791.088 B (54,2 MB) | maior asset; carregado em `project-opened.tsx:84` se referenciado |
| Vídeo | `public/video/webtour-thiagobattista.mp4` | 35.825.506 B (34,2 MB) | duplicado em `public/images/project_thiago-battista.mp4` (mesmo tamanho) |
| Vídeo | `public/video/webtour-mantadodigital-maicon.mp4` | 21.112.990 B (20,1 MB) | duplicado em `public/images/project_gabinete-digital.mp4` |
| Vídeo | `public/images/project_mmcc.mp4` | 15.651.169 B (14,9 MB) | sem duplicata |
| Vídeo | `public/video/webtour-platera.mp4` | 8.474.068 B (8,1 MB) | duplicado em `public/images/project_platera.mp4` |
| Vídeo | `public/images/project_fava-brasil.mp4` | 3.620.995 B (3,5 MB) | |
| Modelo 3D | `public/scene.splinecode` | 1.349.671 B (1,3 MB) | carregado com `inView` (`hero.tsx:495`) |
| PNG | `public/images/img-rj-city.png` | 2.546.069 B (2,4 MB) | uso a verificar |
| PNG | `public/images/project_janine-mathias-full.png` | 3.848.525 B (3,7 MB) | |
| PNG | `public/images/project_janine-mathias.png` | 3.084.023 B (2,9 MB) | |
| PNG | `public/images/project_thiago-battista.png` | 2.777.648 B (2,6 MB) | |
| PNG | `public/images/rain-nobg.png` | 1.271.191 B (1,2 MB) | pré-carregada em `switchers/switchers.tsx:57` a cada montagem |
| PNG | `public/images/project_generador-pdf.png` | 1.480.643 B (1,4 MB) | |
| PNG | `public/images/project_gabinete-digital.png` | 1.063.651 B (1,0 MB) | |
| PNG | `public/images/Foto-perfil_2024.png` | 425.825 B (416 KB) | LCP da home legada (`intro-img.tsx:15`, `priority`) |
| WebP | `public/images/Foto-perfil-2.webp` | 235.593 B (230 KB) | uso a verificar |
| JPEG | `public/images/img-futurist-city.jpeg` / `img-homelife.jpeg` / `rain.jpg` | 165 KB / 193 KB / 466 KB | rain.jpg uso a verificar |
| PDF | `public/CV-EliasBarao.pdf` | 19.921 B | usado em `legacy/Contacts/page.tsx:42` |
| PDF | `public/CV-EliasBarao-tipo2.pdf` | 21.023 B | uso a verificar |
| PDF | `public/CV-EliasBarao_legacy.pdf` | 132.506 B | uso a verificar |
| PDF | `public/Certidao-TJPR_7189308-EliasBarão.pdf` | 34.791 B | **documento pessoal/judicial servido publicamente** (LEG-039) |
| PDFs gerados | `public/cv/*.pdf` (49 arquivos) | 768 KB no total (7–23 KB cada) | artefatos com timestamp no nome (LEG-040) |
| JSON | `public/data/*.json` (5 arquivos) | 2,5–24 KB | `projects.json` 24 KB, `skills.json` 14 KB, `cv-config.json` 15 KB |
| SVG | `public/images/timeline-*.svg` | 130 KB cada | uso a verificar |

Fontes: `Rubik` via `next/font/google` (`src/app/layout.tsx:8-11`, `display: 'swap'`). `Poppins` referenciada sem carregamento (LEG-037).

Libs pesadas no bundle (verificadas por `import` em `src/`):
- `@splinetool/react-spline` + `@splinetool/runtime`: `hero.tsx:10`, `hero-v2.tsx`, `home/3d-model.tsx:6`.
- `three`, `@react-three/fiber`, `@react-three/drei`: `v2/tecs/orbital-3d.tsx:3-4`, `constellation-view.tsx:3-4`, `solar-system.tsx:3`, `tech-galaxy.tsx`.
- `recharts`: `tecnologies/tecs-chart.tsx:3`.
- `react-chrono`: `backgrounds/professional/professional.tsx:1`.
- `@mui/material`: `header/language.tsx:1-3`, `switchers/language-selector.tsx`.
- `framer-motion`, `react-markdown` (`hero.tsx:8`), `vanilla-tilt` (`home/box-small.tsx:3`), `lenis` (`v2/shared/smooth-scroll.tsx`).
- `@ffmpeg/ffmpeg` e `@ffmpeg/util`: **nenhum import em `src/`** (dependência morta, LEG-036).
- `next.config.mjs:4` põe em `transpilePackages`: `@splinetool/*`, `recharts`, `react-chrono`, `@mui/material`, `@emotion/react`, `react-is`, entre outros.

---

## Pontos fortes

1. **Áudio começa mudo por padrão** no chat v2 (`hero.tsx:141-147`, `isMuted` default `true`), com botão explícito para ativar/silenciar (`hero.tsx:466-486`) e persistência em localStorage (`MUTE_KEY`).
2. **Fallback de TTS em camadas**: API `/api/tts` → `speechSynthesis` nativo (`use-welcome-audio.ts:176-184`, `241-243`, `115-131`). O usuário ouve algo mesmo se a API cair.
3. **TTS fatiado** em trechos de até 800 caracteres (`use-welcome-audio.ts:57`, `59-77`) com cortes em pontuação, e retry com backoff exponencial no servidor (`api/tts/route.ts:6-30`).
4. **Mensagens de erro do chat localizadas** em 5 idiomas (`hero.tsx:351-359`), com texto de fallback honesto.
5. **Spline com carregamento tardio**: `dynamic(..., { ssr: false })` (`hero.tsx:10-13`, `3d-model.tsx:6-9`) e só monta com `inView` (`hero.tsx:495`).
6. **Foco visível** definido em vários controles: `header/item.tsx:79`, `v2`/legado `buttons.tsx:25`, `contact-me.tsx:37`.
7. **Rótulos bem feitos em alguns pontos**: botão de tema (`header/utils.tsx:132`, `aria-label` que muda com o estado), "Voltar ao topo" (`to-top-btn.tsx:38`), foto de perfil com `alt` descritivo (`intro-img.tsx:16`).
8. **Vídeos de projeto** são `muted` com `controls` (`project-opened.tsx:84-92`), o que atende 2.2.2 para reprodução automática.
9. **Fonte com `display: swap`** via `next/font` (`layout.tsx:8-11`), sem requisição bloqueante de fonte externa.
10. **Lazy load de dados**: `legacy/Projects` busca `/api/projects?lang=` sob demanda (`legacy/Projects/page.tsx:13`).
11. **Prompt do assistente com regras de honestidade** ("se não souber algo, seja honesto", `api/chat/route.ts:52`) e dados reais do banco (`chat-data.ts`).
12. **Tooltips traduzidos** no botão de mute (`hero.tsx:472`) em 5 idiomas.

---

## Achados

Severidades: Crítico / Alto / Médio / Baixo. Esforço: P (horas), M (1–3 dias), G (semana+).

| ID | Severidade | Categoria | Arquivo:linha | Evidência | Critério | Impacto no usuário | Recomendação | Esforço |
|---|---|---|---|---|---|---|---|---|
| LEG-001 | Crítico | Áudio / consentimento | `src/components/v2/home/hero.tsx:302,311,346,362`; `hero-v2.tsx:308,317,352,368`; `src/hooks/use-welcome-audio.ts:270-288` | `handleSend` chama `speak(reply, language)` sem checar `isMuted`; `useSpeech.speak` não tem checagem de mute | WCAG 1.4.2 (controle de áudio); Nielsen 3 (controle e liberdade) | Com o áudio "mudo" por padrão, a resposta do Cógnis é falada assim que o visitante digita uma pergunta. Quebra a expectativa criada pelo botão | Passar `isMuted` a `speak` e ignorar a fala quando mudo; mostrar o botão de mute como estado visível antes de qualquer fala | P |
| LEG-002 | Crítico | Segurança (entrada) | `src/app/api/admin/seed/route.ts:613`; `api/admin/content/route.ts:24`; `api/admin/projects/route.ts:45,90,147`; `api/migrate/route.ts:9-12`; `middleware.ts` (matcher exclui `/api`) | Handlers POST/PUT/DELETE sem checagem de sessão ou credencial; `/api/migrate` só valida `?secret=` | OWASP A01 (controle de acesso) | Qualquer pessoa pode alterar conteúdo, excluir projetos ou rodar seed no banco de produção. Confirmar se existe proteção em outra camada (a verificar) | Aplicar `requireAdmin()` em todos os handlers `/api/admin/*` e `/api/migrate*`; remover ou proteger rotas de seed/migração; secret nunca em query string | M |
| LEG-003 | Alto | Renderização / SEO | `src/app/client-layout.tsx:26` | `if (!mounted) return null;` envolve todas as páginas | Core Web Vitals (LCP); indexação; WCAG (conteúdo sem JS) | HTML inicial sem conteúdo. Bots e leitores sem JS não veem nada; LCP só após hidratação | Remover o `return null` e aplicar tema/idioma por script inline antes do paint; manter só o que depende de `window` no `useEffect` | M |
| LEG-004 | Alto | i18n / conteúdo | `src/components/home/box-small-layout.tsx:23`; `home/button-link.tsx:12`; `backgrounds/professional/professional.tsx:7,19,23,27`; `tecnologies/tecs-chart.tsx:52`; `home/box-phrase.tsx:9` | Compara `language === 'pt-BR'`, mas o contexto guarda `'pt'` (`switchers/language.tsx:176`) | 3.1.2 (idioma das partes); Nielsen 4 (consistência) | Visitantes em português veem textos em inglês ("View all", cards em inglês, legenda do gráfico em inglês) | Padronizar em `'pt'` ou mapear `'pt-BR'`; teste com `language='pt'` | P |
| LEG-005 | Alto | Idioma da página | `src/app/layout.tsx:26` | `<html lang="pt-br" ...>` fixo | WCAG 3.1.1 (idioma da página) e 3.1.2 | Com EN/ES/FR/ZH selecionado, leitores de tela usam pronúncia portuguesa e o navegador oferece tradução errada | Atualizar `document.documentElement.lang` ao mudar o idioma (com `'en'`, `'es'`, `'fr'`, `'zh-CN'`) e setar no servidor o padrão | P |
| LEG-006 | Alto | Chat / lógica | `src/components/v2/home/hero.tsx:113-117`, `299-313` | Intercepta a mensagem por `userInput.includes(c)`; listas contêm `"no"`, `"ok"`, `"pode"`, `"isso"` | Nielsen 1 (correspondência com o mundo real) e 9 (ajuda a reconhecer erros) | "Qual é o nome dele?" contém `"no"` (em "nome") e recebe "Sem problema! Se mudar de ideia…" em vez de resposta. "O que você pode fazer?" vira confirmação do follow-up | Classificar sim/não por palavra inteira (regex com `\b` ou tokens) e só dentro de um turno de follow-up; ou apenas enviar tudo ao modelo | M |
| LEG-007 | Alto | Leitor de tela / status | `hero.tsx:509-546` (resposta, loading); `hero-v2.tsx` equivalente | `grep aria-` em `hero.tsx` retorna zero; sem `role="status"` ou `aria-live` | WCAG 4.1.3 (mensagens de status) | Usuário de leitor de tela não ouve "Pensando…" nem a resposta chegando | Envolver a bolha em `<div role="status" aria-live="polite">` (apenas o texto final; o loading em `aria-live` separado) | P |
| LEG-008 | Alto | Formulário / nome acessível | `hero.tsx:586-599` (textarea); `hero.tsx:466-473` (botão mute) | Textarea só tem `placeholder`; botão mute só tem `title` e SVG sem texto, sem `aria-pressed` | WCAG 4.1.2 (nome, função, valor); 3.3.2 (rótulos) | Campo de chat sem rótulo; botão de áudio sem estado anunciado ("ativado/desativado") | `aria-label` no textarea; no mute, `aria-label` + `aria-pressed={!isMuted}`; `title` não basta | P |
| LEG-009 | Alto | Privacidade | `hero.tsx:323-327`; `use-welcome-audio.ts:84,101`; `api/tts/route.ts:3` | Texto do usuário vai a `/api/chat` → NVIDIA; texto do bot vai a `freetts.org` via `/api/tts`. Nenhum aviso na UI | LGPD art. 9 (transparência); boas práticas de aviso | Visitante não sabe que suas mensagens são processadas por terceiros nem que o áudio é gerado externamente | Aviso curto junto ao campo ("mensagens são processadas por serviço de IA de terceiros") e link de privacidade; não gravar mensagens | P |
| LEG-010 | Alto | Segurança / custo | `src/app/api/tts/route.ts:34-36`; `:45-50` | `text` vai direto ao upstream sem tamanho máximo, sem validação e sem rate limit | OWASP API4 (consumo irrestrito de recursos) | Endpoint aberto para gerar áudio ilimitado via serviço de terceiros; risco de abuso e bloqueio | Limitar tamanho (ex.: 800 chars), validar `voice` contra lista, aplicar rate limit por IP | P |
| LEG-011 | Alto | Segurança / custo | `src/app/api/chat/route.ts:180-186`, `191` | Sem limite de tamanho da mensagem nem rate limit; timeout de 30 s (`:191`) mas log diz "25s" (`:228`) | OWASP API4; Nielsen 9 (feedback de erro) | Mensagens longas e flood consomem a chave NVIDIA. Usuário não recebe aviso de limite | Limitar `message` (ex.: 500 chars), rate limit por IP/sessão, retornar 429 com mensagem traduzida. Corrigir o texto do log | M |
| LEG-012 | Médio | Chat / concorrência | `hero.tsx:293-296`, `590-594`, `605` | `Enter` chama `handleSend` sem checar `isTyping`; `disabled` só está no botão | Nielsen 5 (prevenção de erro) | Envios repetidos geram respostas fora de ordem; a última a chegar sobrescreve a anterior | Retornar cedo se `isTyping`; usar `AbortController` para cancelar a requisição anterior | P |
| LEG-013 | Médio | Segurança (entrada admin) | `middleware.ts:11,14,26,29` | `atob()` sem `try`; comparação com `===` em `ADMIN_USER`/`ADMIN_PASS` | OWASP A07 (falhas de autenticação); timing attack | Header Basic malformado gera exceção no middleware (500). Comparação não constante. Sem sessão, cada request reenvia a senha | Envolver `atob` em `try`; comparar com `timingSafeEqual` (hash dos dois lados); usar cookie httpOnly de sessão | M |
| LEG-014 | Baixo | Bug funcional | `src/app/api/redirect/[...path]/route.ts:11` | `pathname.slice(1)` gera `api/redirect/github`, então `SOCIAL_REDIRECTS[path]` nunca casa | — | Rota sempre retorna 404; nenhum link a usa hoje | Usar `params.path` do segmento dinâmico ou remover a rota | P |
| LEG-015 | Médio | Fragmentação | `src/app/legacy/page.tsx:9,22-30` | `useState(true)` (small por padrão); troca `V22Home`/`V21Home` após montar, por largura `< 1280` | Consistência de navegação; CLS | Em desktop, a página troca de layout após o primeiro paint; estado de componentes se perde ao redimensionar | Decidir a geração por CSS ou por `matchMedia` antes da hidratação; remover a rota se não for usada | M |
| LEG-016 | Médio | Navegação / semântica | `src/components/switchers/pages.tsx:124-151`; `header/item.tsx:58-66`; `header/options.tsx:112` | Itens do menu são `<button>` que chamam `router.push`; `<li>` fica dentro de `<div>` (não de `<ul>`) | WCAG 4.1.1 (HTML válido); 4.1.2; Nielsen 7 (flexibilidade) | Sem `href`, não há "abrir em nova aba", "copiar link" nem middle-click; HTML inválido | Trocar por `<Link href>` com `aria-current="page"`; envolver itens em `<ul>` | M |
| LEG-017 | Alto | Teclado / 2.1.1 | `src/components/header/logo.tsx:186-192`; `header/menu.tsx:205-208`; `home/box-small.tsx:46`; `home/down-arrow.tsx:22-24`; `src/components/phrase-section.tsx:27-31`; `home/social-btn.tsx:9,20`; `projects/project-opened.tsx:97-104` | Ações em `<Image onClick>` e `<div onClick>` sem `role`, `tabIndex` ou handler de teclado | WCAG 2.1.1 (teclado), 4.1.2 | Logo, seta de rolagem, menu hambúrguer e ícones sociais não são alcançáveis por Tab nem acionáveis por Enter | Usar `<button>` ou `<a>` nesses pontos; o menu deve ter `aria-expanded` e `aria-controls` | P |
| LEG-018 | Médio | Leitor de tela / estado | `src/components/header/menu.tsx:205-208` | Botão do menu é `<nav onClick>` com `<img>`, sem `aria-expanded` | WCAG 4.1.2 | Usuário de leitor de tela não sabe se o menu está aberto | Trocar por `<button aria-expanded aria-controls>` | P |
| LEG-019 | Médio | Nome acessível | `src/components/header/language.tsx:157-175`; `switchers/language-selector.tsx:31` | `<Select variant="standard">` do MUI sem `aria-label` nem `<InputLabel>`; código duplicado em dois arquivos | WCAG 4.1.2 e 1.3.1 | Seletor de idioma anunciado sem nome ("PT, combobox") | Adicionar `inputProps={{ 'aria-label': 'Idioma' }}`; remover a duplicata | P |
| LEG-020 | Médio | Flash de tema (FOUC) | `src/app/layout.tsx` (sem `<script>`); `src/components/switchers/colors.tsx:250-263` | Tema lido do localStorage em `useState` e aplicado ao `body` em `useEffect`; sem script no `<head>` | Boa prática de tema; Nielsen 1 | Visitante do modo escuro pode ver flash branco antes da troca (a verificar com captura) | Script inline no `<head>` que aplica `data-theme`/classe antes do paint | M |
| LEG-021 | Médio | Tema conflitante | `tailwind.config.ts` (sem `darkMode`); `tecnologies/tecs-container.tsx:44`; `tecnologies/tecs-chart.tsx:32`; `app/legacy/Tecs/page.tsx:28` | Tailwind 3 usa `darkMode: 'media'` por padrão; classes `dark:` seguem o SO, não o toggle do site | Nielsen 4 (consistência) | Com SO em escuro e site em claro, cartões ficam escuros no meio de página clara (e vice-versa) | Definir `darkMode: 'class'` e usar a mesma classe no `<html>` controlada pelo toggle | P |
| LEG-022 | Médio | Conteúdo fixo | `src/components/home/intro-main.tsx:11-12`; `src/components/v2/home/hero.tsx:458` ("Contato & CV") | Texto em português para todos os idiomas; `intro-main` diz "front-end freelancer", contrário ao título full-stack | WCAG 3.1.2; Nielsen 4 | Visitantes em EN/ES/FR/ZH veem um parágrafo em português; mensagem de posicionamento inconsistente | Mover para `data/translations/*`; revisar o texto com o autor | P |
| LEG-023 | Alto | Teclado / hover / 1.4.13 | `src/components/projects/project-layout.tsx:27`; `projects/project-layout-info.tsx:16-17,24` | Título e tags ficam em `opacity-0 group-hover:opacity-100`; `onClick` num `<div>` sem tecla | WCAG 2.1.1, 1.4.13 (conteúdo em hover), 2.5.8 | No toque e para teclado, o nome do projeto não aparece e o card não abre | Mostrar título sempre (ou no `:focus-within`) e transformar o card em `<button>`/`<a>` | M |
| LEG-024 | Médio | Movimento automático | `src/components/backgrounds/professional/professional.tsx:78` | `slideShow` do `react-chrono` (auto-avanço, `slideItemDuration={1000}`, linha 76) — a verificar em runtime | WCAG 2.2.2 (pausar, parar, ocultar) | Conteúdo avança sem controle de pausa | Desligar `slideShow` ou expor botão de pausa | P |
| LEG-025 | Médio | Estado de erro | `src/components/v2/home/hero.tsx:490-498`; `src/components/home/3d-model.tsx:23-32` | Spinner só some em `onLoad`; sem `onError` nem timeout | Nielsen 9 (status e erro) | Se o `.splinecode` falhar, o spinner gira para sempre | Adicionar timeout (ex.: 15 s) com mensagem e botão "tentar de novo" | P |
| LEG-026 | Médio | Autoplay / gesto | `src/hooks/use-welcome-audio.ts:153-155` | `scroll` conta como gesto de ativação (`handleInteraction`) | Política de autoplay dos navegadores; WCAG 1.4.2 | Rolagem dispara preload e tentativa de `play()` sem gesto real; falha silenciosa (a verificar) | Considerar só `click`/`keydown`/`touchend` como gesto | P |
| LEG-027 | Médio | Velocidade de fala | `use-welcome-audio.ts:87,104` (`rate: "+30%"`); `:121` (`utterance.rate = 1.3`) | Velocidade fixa e alta, sem controle | WCAG 1.4.2; usuários com dificuldade de processamento | Fala rápida demais para muitos usuários; não há como ajustar | Expor controle de velocidade (0,8×, 1×, 1,2×) e usar 1× por padrão | M |
| LEG-028 | Médio | Áudio após navegação | `src/hooks/use-welcome-audio.ts:249-291` (sem cleanup); `hero.tsx:155` | `useSpeech` não para áudio no unmount | WCAG 1.4.2 (controle) | Resposta continua tocando ao ir para `/projects` (a verificar) | `useEffect(() => () => stopAudio(), [])` | P |
| LEG-029 | Médio | Recursos / memória | `src/hooks/use-audio-trimmer.ts:4`, `66` | Cria `AudioContext` a cada decodificação e nunca chama `close()` | Desempenho; limite de contextos do navegador | Após várias respostas, o navegador pode recusar novos áudios | Reutilizar um `AudioContext` singleton ou fechar após uso | P |
| LEG-030 | Baixo | Feedback de erro | `use-welcome-audio.ts:89,107` | Erro do `/api/tts` vira fallback silencioso (`ok: false`) | Nielsen 1 (visibilidade) | Usuário não sabe por que a voz mudou de tom (ponto positivo: o fallback existe) | Log discreto e, se for o caso, aviso de "voz alternativa" | P |
| LEG-031 | Alto | Performance / dados móveis | `public/video/webtour-webfolio-2025.mp4` (54 MB); `public/video/webtour-thiagobattista.mp4` (34 MB); `project-opened.tsx:84-92` | Vídeo grande em `<video autoPlay>` sem `preload="none"` (a verificar a referência real no v2) | Core Web Vitals (LCP/INP); bom senso de dados móveis | Projeto abre com dezenas de MB de download no celular | `preload="none"`, poster, versões WebM/H.264 reduzidas (720p), `loading` sob demanda | M |
| LEG-032 | Médio | Redundância | `public/images/project_platera.mp4` = `public/video/webtour-platera.mp4` (8.474.068 B); `project_gabinete-digital.mp4` = `webtour-mantadodigital-maicon.mp4` (21.112.990 B); `project_thiago-battista.mp4` = `webtour-thiagobattista.mp4` (35.825.506 B) | Arquivos de mesmo tamanho em duas pastas (≈65 MB duplicados) | Peso do repositório e do deploy | Confirmar com hash e remover uma cópia | P |
| LEG-033 | Médio | Imagem / next/image | `src/components/header/utils.tsx:136-141`; `switchers/theme-toggle.tsx:163-170`; `project-opened.tsx:94` (`<img>`); PNGs em `public/images/` acima de 1 MB | `unoptimized` em ícones; `<img>` cru; PNGs de 1–4 MB sem conversão | Core Web Vitals (LCP) | Imagens grandes sem WebP/AVIF; `next/image` não reduz o que é `unoptimized` | Converter PNG>500 KB para WebP; tirar `unoptimized` dos projetos | M |
| LEG-034 | Médio | Rede / CLS | `src/components/projects/project-opened.tsx:29`, `37-50`, `42` | 10 `fetch` sequenciais para descobrir extensão da mídia; `mediaPath` começa como `.png` e troca depois | CLS; desempenho | Imagem é trocada por vídeo após o primeiro paint; várias requisições 404 | Manifesto de mídia por projeto (dados) em vez de sondar | M |
| LEG-035 | Alto | Bundle / performance | `package.json` (`three`, `@react-three/*`, `@splinetool/*`, `@mui/material`, `recharts`, `react-chrono`, `lenis`); `next.config.mjs:4` | Quatro bibliotecas 3D/gráficas e MUI carregadas no cliente; `transpilePackages` inclui `@mui` e `recharts` | Core Web Vitals (INP, TBT) | Páginas leves ficam pesadas; MUI só serve para um `<Select>` | Dynamic import por rota (`next/dynamic`), remover MUI do header, medir com `next build` + analyzer | G |
| LEG-036 | Baixo | Dependência morta | `package.json` (`@ffmpeg/ffmpeg`, `@ffmpeg/util`) | Nenhum import em `src/` | — | Peso de instalação e risco de supply chain sem uso | Remover se não for usado em outro lugar (a verificar) | P |
| LEG-037 | Baixo | Tipografia | `src/app/styles.css:10` (`Poppins` sem carregamento); `src/app/globals.css:11` (`--font-subtitle: 'adelphi-pe-variable, sans-serif;'`) | Família citada não é carregada; aspas quebradas na variável | WCAG 1.4.8 (estilo visual) — consistência | Fallback silencioso; não há fonte de subtítulo real | Remover `Poppins` e corrigir a variável; usar um único par de fontes | P |
| LEG-038 | Alto | SEO / metadados | `src/app/layout.tsx:13-17`; `src/app/layout-server.tsx:3-7`; `src/app/metadata.ts:3-7` | Só `title`, `description` e `icons`; sem `openGraph`, `twitter`, `canonical`, `robots`, `sitemap` (busca em `src/app` vazia); metadados duplicados em 3 arquivos | SEO técnico; compartilhamento social | Link no WhatsApp/LinkedIn sem imagem nem descrição útil; título genérico "Elias - Dev. Web" | Criar `app/sitemap.ts`, `app/robots.ts`, `openGraph` e `alternates.canonical` por rota; remover `layout-server.tsx` e `metadata.ts` | M |
| LEG-039 | Alto | Privacidade / dado pessoal | `public/Certidao-TJPR_7189308-EliasBarão.pdf` (34.791 B); referência em `src/components/backgrounds/professional/lista.tsx:133` | Certidão judicial servida estaticamente e linkada no GitHub | LGPD (minimização); dado de terceiros em documento judicial | Documento com nome completo e número de processo/certidão acessível a qualquer um. Conteúdo não lido nesta auditoria | Confirmar intenção; se não for pública, remover do `public/` e do repositório (com aviso ao autor) | P |
| LEG-040 | Médio | Artefatos públicos | `public/cv/*.pdf` (49 arquivos, 768 KB, nomes `cv-pt-<timestamp>.pdf`) | Versões antigas de CV servidas publicamente | Privacidade (dados desatualizados); higiene do repositório | Qualquer versão antiga do CV fica acessível por URL | Gerar em `/api/cv/generate` sob demanda, sem gravar em `public/` | M |
| LEG-041 | Médio | Semântica / links | `src/components/contact-me.tsx:16,33-35` | Links de contato são `<button onClick={() => window.open(url)}>`; `mailto:` abre aba em branco | WCAG 4.1.2; Nielsen 7 | Não há `href` (não dá para copiar link), e e-mail abre aba vazia | Usar `<a href>` (com `target="_blank" rel="noopener"` só para http) | P |
| LEG-042 | Médio | Disclosure / ARIA | `src/app/legacy/Contacts/page.tsx:35-43` | Botão "ver currículo" sem `aria-expanded` ou `aria-controls`; `<iframe>` do PDF sempre montado (só escondido com `hidden`) | WCAG 4.1.2; desempenho | Estado de abrir/fechar não é anunciado; PDF carrega mesmo fechado | `aria-expanded` + `aria-controls`; montar o iframe só quando aberto | P |
| LEG-043 | Médio | Gráfico acessível | `src/components/tecnologies/tecs-chart.tsx:58-86` | `ResponsiveContainer` + `AreaChart` sem `role="img"`, `aria-label` ou tabela alternativa | WCAG 1.1.1 (conteúdo não textual) | Leitor de tela não lê a evolução de habilidades | Adicionar `role="img"` com resumo e tabela visualmente oculta com os mesmos dados | M |
| LEG-044 | Médio | Movimento (AAA) | `grep prefers-reduced-motion` em `src/` → zero resultados; animações em `hero.tsx:386-638`, `to-top-btn.tsx:31-36`, `tecnologies/tecs-grid.tsx:29-36`, `tecs-container.tsx:10-12` | framer-motion e `animate-spin`/`repeat: Infinity` sem checagem de preferência | WCAG 2.3.3 (AAA, boa prática) | Usuários com sensibilidade a movimento (vestibular) recebem animações contínuas | `useReducedMotion()` do framer-motion; `motion-reduce:` do Tailwind | P |
| LEG-045 | Médio | Transparência de IA | `src/components/v2/home/hero.tsx:28-41` (saudações "Sou o Cógnis") | Nenhuma menção a "assistente de IA" na interface (o termo só aparece no prompt do servidor, `api/chat/route.ts:24`) | Nielsen 1; boas práticas de transparência | Visitante pode achar que é uma pessoa | Rótulo visível "Assistente de IA" ao lado do nome | P |
| LEG-046 | Médio | Navegação por teclado / 2.4.1 | `src/app/client-layout.tsx:29-33`; `src/app/layout.tsx:27-31` | Sem link "pular para o conteúdo" (grep de `skip` vazio) | WCAG 2.4.1 (contornar blocos) | Usuário de teclado passa por todo o header a cada página | Link "Ir para o conteúdo" como primeiro foco, visível ao receber foco | P |
| LEG-047 | Baixo | Estrutura de títulos | `src/components/phrase-section.tsx:20-24`; `home/box-phrase.tsx:7`; `app/legacy/Tecs/page.tsx:25` | Mais de um `<h1>` por página (frase + título) | WCAG 1.3.1 | Leitor de tela vê vários "nível 1" | Um `h1` por página; demais `h2` | P |
| LEG-048 | Baixo | Texto alternativo | `src/components/backgrounds/personal.tsx:40` (alt = título); `projects/project-layout-info.tsx:32,70` (`alt={tag}`, ex.: "react", sem tradução) | Alt repetindo título ou termo técnico cru | WCAG 1.1.1 | Redundância ou termo sem contexto | Alt descritivo; `alt=""` quando o texto já aparece | P |
| LEG-049 | Baixo | Affordance enganosa | `src/components/tecnologies/tecs-container.tsx:9`; `tecnologies/tecs-grid.tsx:32` | `cursor-pointer` e `hover:scale-110` em itens que não fazem nada | Nielsen 4 | Usuário clica sem resultado | Remover `cursor-pointer`/hover ou tornar os itens links para a fonte | P |
| LEG-050 | Baixo | Código / estilo | `src/components/buttons.tsx:25` | Linha começa com `+ focus:outline-none...` dentro do template string | — | Caractere `+` vira classe inválida; foco pode ficar sem estilo | Remover o `+` | P |
| LEG-051 | Baixo | Código morto / fragmentação | `src/components/portal/Portal.tsx:9-16` (sem importador; retorna `null` no 1º render); `home/infinite-scroll.tsx`, `home/box-phrase.tsx` (`BoxMainPhrase`), `home/3d-model.tsx` (`Modelo3D`), `home/down-arrow.tsx`, `home/social-btn.tsx`, `home/intro-main.tsx`, `home/button-link.tsx`, `home/box-small-layout.tsx`, `home/apresentacao.tsx`, `switchers/theme-toggle.tsx`, `app/layout-server.tsx`, `components/v2/shared/nav.tsx` (`V2Nav`) | Sem importação encontrada por busca em `src/` (a verificar em build) | — | Manutenção; confusão sobre qual componente é o atual | Remover os arquivos sem uso após confirmar | P |
| LEG-052 | Baixo | Duplicação de rota | `src/app/projects-legacy/page.tsx:4-9` vs `src/app/projects/page.tsx:6-9` | Mesma página v2 sem Footer; `/tecs-test` idem | — | Duas URLs para o mesmo conteúdo | Remover ou `noindex` | P |
| LEG-053 | Baixo | Rota órfã | `src/app/cv/page.tsx:9-14` | Iframe 100vw×100vh para `/api/cv/generate`; nenhum link para `/cv` | — | Página inacessível por navegação | Remover ou linkar | P |
| LEG-054 | Baixo | Entrada do usuário | `src/components/v2/home/hero.tsx:295` | `aiInput.trim().toLowerCase()` altera a mensagem antes de enviar ao modelo | Nielsen 7 (correspondência) | Nomes próprios chegam em minúsculas ("elias") | Usar `trim()` e normalizar só na comparação de sim/não | P |
| LEG-055 | Baixo | Sobreposição visual | `src/components/v2/home/hero.tsx:471` | Antes da primeira ativação, o botão de mute fica centralizado sobre o robô 3D (`top: 50%, left: 50%`) | Nielsen 8 (estética e design minimalista) | Botão encobre o modelo logo na primeira visita | Posicionar fora do modelo ou como convite no canto | P |
| LEG-056 | Médio | Duplicação de UI v2 | `src/components/v2/home/hero.tsx` (642 linhas) e `hero-v2.tsx` (640 linhas) | Dois heróis com ~90% de código idêntico, usados por v2.1 e v2.2 | Manutenção; consistência | Correções de áudio/chat precisam ser feitas duas vezes (já há divergências: `hero-v2.tsx:436-438` usa só `pt`/`en`) | Extrair um hook/componente comum | M |
| LEG-057 | Médio | Admin via link GET | `src/app/admin/v2/dashboard/page.tsx:140` (`href="/api/admin/seed"`); `api/admin/seed/route.ts:661` (GET) | Link de dashboard para endpoint de seed, sem proteção | OWASP A01 | Clique acidental ou link compartilhado executa a rotina (a verificar o efeito do GET) | Botão com confirmação; endpoint protegido | P |
| LEG-058 | Médio | Fragmentação de rotas indexáveis | `src/app/v2.1/page.tsx`, `src/app/legacy/*`, `src/app/projects-legacy/page.tsx`, `src/app/tecs-test/page.tsx` | Rotas acessíveis e sem `noindex` | SEO (conteúdo duplicado) | Mecanismos de busca indexam versões antigas | `robots: { index: false }` nas rotas legadas ou remoção | P |
| LEG-059 | Médio | Chat / exposição de config | `src/app/api/chat/route.ts:31,61,91,121,151` | E-mail e WhatsApp embutidos no prompt do servidor | LGPD (minimização) — dado já público no site | Contato em texto puro pode ser extraído do modelo; já está no site, impacto baixo | Usar só os canais já públicos e revisar se o modelo precisa do número | P |

---

## Resumo de contagem

Ver linha de resumo ao final da resposta ao orquestrador. Achados totais: 59 (LEG-001 a LEG-059).

---

## Notas e limites

- Não foi feito teste em navegador (sem execução de `next dev`). Itens marcados "a verificar" dependem de runtime: flash de tema (LEG-020), autoplay do `react-chrono` (LEG-024), áudio após navegação (LEG-028), pré-carregamento de vídeo (LEG-031).
- Não foi lido o conteúdo do PDF da certidão (LEG-039). Só foi verificado que está em `public/` e linkado.
- Middleware (LEG-002, LEG-013) é tratado como nota de entrada, conforme o pedido; a auditoria de segurança completa cabe a outro documento.
- Chat e áudio foram lidos em `components/v2/home/hero.tsx` e `hero-v2.tsx` por instrução, mesmo estando fora da fatia legada.
