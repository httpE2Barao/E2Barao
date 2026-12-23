# 03 · Mapa do produto (rotas, gerações, assets, inventário)

## 3.1 Mapa de rotas e gerações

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

## 3.2 Inventário de assets (`public/`)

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

## 3.3 Inventário da home v2.2 e componentes compartilhados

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

## 3.4 Inventário das páginas internas v2

### Rotas (`src/app`)
| Rota | Arquivo | Conteúdo |
|---|---|---|
| `/projects` | `src/app/projects/page.tsx:4-11` | `V2ProjectsPage` + `V2Footer` |
| `/experiences` | `src/app/experiences/page.tsx:4-11` | `V2ExperiencesPage` + `V2Footer` |
| `/contacts` | `src/app/contacts/page.tsx:4-11` | `V2ContactsPage` + `V2Footer` |
| `/tecs` | `src/app/tecs/page.tsx:4-11` | `V2TecsPage` (grade estática, sem 3D) |
| `/tecs-test` | `src/app/tecs-test/page.tsx:3-5` | `TecsTestPage` (comparador de 4 visualizações) |
| `/cv` | `src/app/cv/page.tsx:4-17` | `<iframe src="/api/cv/generate?language=...">` em `100vw × 100vh` |

### Componentes e APIs
- **Projetos:** `components/v2/projects/page.tsx` (grade destaque, showcase, GitHub-only; hover de vídeo; 503 linhas), `project-modal.tsx` (modal com mídia, fullscreen, skills, links). Dados: `/api/projects`, `/api/github/stats`.
- **Experiências:** `components/v2/experiences/page.tsx` (abas Experiência/Educação, timeline com scroll, stats por repo). Dados: `/api/admin/experience`, `/api/admin/education`, `/api/github/experience-stats`.
- **Contatos:** `components/v2/contacts/page.tsx` (4 cards de contato, copiar e-mail, formulário, download de CV). Dados: `/api/admin/contact` (número do WhatsApp), `POST /api/contact`.
- **Tecnologias (produção):** `components/v2/tecs/page.tsx` (grade por categoria).
- **Visualizações (só em `/tecs-test`):** `solar-system.tsx` (R3F, órbitas), `constellation-view.tsx` (R3F, estrelas), `circuit-view.tsx` (DOM, placa), `timeline-view.tsx` (DOM, árvore).
- **Órfãos (sem importador no repo):** `tech-galaxy.tsx` (R3F), `orbital-3d.tsx` (R3F), `tech-cards.tsx`. Verificado por grep.

### Visualizações de tecnologias: total
- Implementações do mesmo dado (lista de techs): **8** (1 grade em produção + 4 ativas em `/tecs-test` + 3 órfãs).
- Ativas em produção: **1** (`/tecs`). As 4 visualizações alternativas só existem em `/tecs-test`, que não tem link de navegação (grep de `tecs-test` retorna só o próprio arquivo).

### Estados observados
- **Loading:** spinner sem texto em projetos (`projects/page.tsx:198-204`), experiências (`experiences/page.tsx:334-337`), spinners de `dynamic()` em `tecs-test.tsx:11-41`; skeleton de mídia em `projects/page.tsx:311`, `project-modal.tsx:187-188`.
- **Erro:** só `console.error` em projetos (`projects/page.tsx:157`) e experiências (`experiences/page.tsx:273`). Erro de formulário em `contacts/page.tsx:202-210`, sucesso em `:212-220`.
- **Vazio:** textos fixos em inglês em `experiences/page.tsx:349` e `:366`. Projetos não têm estado vazio.
- **Filtros e ordenação:** nenhum em projetos ou experiências (ordenação por `display_order` em `experiences/page.tsx:246-247`). Filtro por categoria só em `/tecs-test` (`tecs-test.tsx:130-172`).

### Interações
Clique em card abre modal (`projects/page.tsx:241-243`); fullscreen de mídia (`project-modal.tsx:186`, `:305-341`); Esc fecha (`project-modal.tsx:137-141`); preview de vídeo no hover (`projects/page.tsx:352-362`); abas com scroll (`experiences/page.tsx:226-229`); copiar e-mail (`contacts/page.tsx:55-61`); envio de formulário (`contacts/page.tsx:123-177`); download de CV (`contacts/page.tsx:370-391`); troca de visualização e categoria (`tecs-test.tsx:105-172`); arrastar, zoom e clique 3D (`solar-system.tsx:429-438`).

### Idiomas
Cinco idiomas (`src/components/switchers/language.tsx:4`: pt, en, es, fr, zh). O seletor é um MUI `Select` no cabeçalho (`src/components/switchers/language-selector.tsx:12-29`).

---

## 3.5 Inventário do painel admin e do CV

**Rotas de página (admin)**

| Rota | Arquivo | Ações principais | Campos principais |
|---|---|---|---|
| `/admin` | `src/app/admin/page.tsx:3-5` | redireciona para dashboard | — |
| `/admin/v2/dashboard` | `dashboard/page.tsx` | 6 cards de contagem; 4 atalhos (novo projeto, nova skill, gerar CV, **executar seed**) | contagens somente |
| `/admin/v2/projects` | `projects/page.tsx` (739 linhas) | criar/editar/excluir projeto; importar repo do GitHub; traduzir nome/subtítulo/descrição; upload de imagem/vídeo; galeria de imagens com exclusão | src, site_url, repo_url, nome/subtítulo/descrição PT-EN-ES-FR-ZH, tags, skills vinculadas, flags página/spiral/outros/destaque, ordem |
| `/admin/v2/skills` | `skills/page.tsx` | criar/editar/excluir; filtro por categoria (chips); tabela | nome, categoria, nível 0–100, icon_src, ordem, ativo |
| `/admin/v2/experience` | `experience/page.tsx` | criar/editar/excluir; alternância PT/EN na lista | período início/fim (texto livre), cargo e empresa em PT-EN-ES-FR-ZH, descrição PT-EN-ES-FR-ZH, destaque, ordem |
| `/admin/v2/education` | `education/page.tsx` | criar/editar/excluir; alternância PT/EN | período, curso e escola PT/EN, descrição PT/EN, tipo (graduação/curso/ensino médio), ordem |
| `/admin/v2/content` | `content/page.tsx` | edição inline por seção (hero, about, approach, phrases, footer), salvar por item | value_pt, value_en |
| `/admin/v2/contact` | `contact/page.tsx` | editar (sem criar/excluir) | label, valor, ícone, descrição PT/EN, visível, ordem |
| `/admin/v2/cv-builder` | `cv-builder/page.tsx` (1468 linhas) | escolher 1 de 5 templates; idioma (PT-BR/EN-US/ES); dados pessoais; dados complementares; seções (checkboxes); skills (busca, ordenação, máximo); experiências/educação/projetos; preview; salvar padrão; gerar PDF (pt/en/es); histórico em modal | nome, título, resumo, objetivo, localização, email, telefone, WhatsApp, LinkedIn, GitHub, informações adicionais, idiomas (lista), cnh, veículo, viagem, mudança |

**Layout e tema:** `src/app/admin/v2/layout.tsx` (sidebar + header + toggle de tema); `src/components/admin/sidebar.tsx` (8 itens de navegação); `src/components/admin/admin-theme-context.tsx` (**não importado por nenhum arquivo**, ver ADM-058).

**CV: PDF e prévia:** 5 templates de PDF (`src/components/cv/templates/*.tsx` + `project-title.tsx`), 5 prévias HTML (`src/components/cv/preview/*.tsx`). A análise dos templates e prévias está em "Achados de templates/prévias" ao final.

**APIs no escopo:**
- `src/app/api/auth/route.ts` (401 com `WWW-Authenticate: Basic`)
- `src/app/api/admin/projects/upload/route.ts` (POST upload 5 MB imagem / 50 MB vídeo via Vercel Blob; GET lista; DELETE por url ou prefixo)
- `src/app/api/cv/generate/route.tsx` (GET: gera PDF no servidor com o último config; **público**)
- `src/app/api/cv/download/route.ts` (GET: último PDF; `?download=true` força anexo)
- `src/app/api/admin/cv/save/route.ts` (GET config/histórico; POST config ou PDF gravado em `public/cv/`)
- `src/app/api/admin/cv-templates/route.ts` (contagem no dashboard)

**Rotas de manutenção expostas (listadas, não lidas a fundo):** `api/admin/seed/route.ts` (POST e GET, 665 linhas, executa schema + seeds), `api/admin/migrate/route.ts` (GET e POST), e 10 rotas `migrate-*` (`add-visible`, `cv-config`, `cv`, `github-cache`, `lang-data`, `projects-columns`, `show-on-page`, `skills-categories`, `skills-category`, `skills-lang`, `subtitle`). Todas ficam sob `/api/admin/*`, que o middleware não protege (ver ADM-001).

**Arquivos PDF versionados:** `public/cv/` tem 49 arquivos `cv-pt-<timestamp>.pdf`, `cv-en-…` e `cv-es-…`, todos rastreados pelo git (748 KB, 5 commits tocando a pasta).

**Tema:** claro e escuro, persistidos em `localStorage` (`admin-theme`), aplicados por cópia de classes de cor em cada tela.
