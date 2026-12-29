# 15 · Achados novos da rodada de 2026-12-29

Achados que **não estavam** no catálogo (`04`), vindos de: medição real (`MED-*`, ver `10`), verificação do código (`VER-*`, ver `14`), CV e i18n executados (`I18N-*`, `CVX-*`, ver `13`) e produto/conteúdo (`PRD-*`, ver `11`). Segurança está em `16` (resumo) e fica detalhada em arquivo local até a correção.

Convenção igual à do catálogo: severidade · evidência · **recomendação** · esforço (P ≤ 2 h · M ≤ 1 dia · G > 1 dia). Nenhuma correção foi aplicada.

## A · Medições reais (MED)

| ID | Sev. | Onde | Evidência medida | Impacto | Correção proposta | Esf. |
|---|---|---|---|---|---|---|
| MED-001 | **Crítico** | home `/v2.2` (hero 3D) | com WebGL desativado o `THREE.WebGLRenderer` lança erro e o Next.js mostra "This page couldn't load" no lugar de toda a página | quem abre o site em navegador corporativo, celular fraco ou com aceleração desligada não vê o portfólio | `error.tsx` por segmento + *Error Boundary* no hero; detecção prévia de WebGL; poster estático + nome + CTAs como *fallback*; não montar 3D com `prefers-reduced-motion` | M |
| MED-002 | Alto | `client-layout.tsx:26` | LCP = 2.457 ms; 2.020 ms é espera até a logo ser pedida (aos 2.187 ms); `fetchpriority` ausente | LCP no limite do "bom" e pior em rede real | remover `return null`, SSR do layout, `priority` na logo | M |
| MED-003 | Alto | global | com `prefers-reduced-motion: reduce` continuam **5 animações infinitas** | WCAG 2.2.2 / 2.3.3 | bloco CSS global + `useReducedMotion()` nos componentes Framer | P |
| MED-004 | Alto | home e `/projects` | o carregamento puxa de ~86 MB a ~250 MB de vídeo (`project_thiago-battista.mp4` 35 MB, `project_gabinete-digital.mp4` 21 MB…) | estoura franquia móvel, atrasa tudo, risco de "spinner eterno" | `preload="none"` + `poster`, carregar só o card ativo, re-exportar para ≤ 3 MB, servir por CDN/Blob | M |
| MED-005 | Alto | dados de projetos e `/tecs` | **404** em 8 vídeos `project_*.mp4` e em 8 ícones `img-*.png` | mídia quebrada, console com erros (Lighthouse "errors-in-console") | corrigir caminhos ou subir os arquivos; teste de CI que varre os caminhos de mídia | P |
| MED-006 | Alto | todas as rotas | `<title>` = "Elias - Dev. Web" em **todas**; nenhuma tag `og:*`; `sitemap.xml` e `robots.txt` retornam 404 | resultados de busca e prévias de link iguais para tudo; WCAG 2.4.2 | `generateMetadata` por rota/idioma, `opengraph-image`, `sitemap.ts`, `robots.ts` | M |
| MED-007 | Alto | `/cv` | página **vazia** (só o menu), sem `<h1>`, sem links, indexável | rota morta em produção; o botão da home chama "Contato & CV" | remover ou implementar (visualizador + download); `noindex` até lá | P |
| MED-008 | Alto | seletor de idioma | `role=combobox` do MUI **sem nome acessível** em todas as rotas públicas (axe `aria-input-field-name`) | leitor de tela não sabe o que é o controle | `aria-label`/`labelId` no `Select`; ou trocar por `<select>` nativo (e rever se o MUI só serve a esse controle, ver LEG-035) | P |
| MED-009 | Alto | botão de enviar do chat | `button-name` crítico: botão sem texto nem `aria-label` | idem | `aria-label="Enviar"` | P |
| MED-010 | Médio | rotas públicas | axe `listitem` (4 nós) no desktop: `<li>` sem lista pai | semântica quebrada | envolver em `<ul>` ou trocar por `<div>` | P |
| MED-011 | Alto | home (mobile) | fonte mínima **8,96 px**, 11 alvos < 24 px; raiz em 12,8 px | texto ilegível e alvos não tocáveis (WCAG 1.4.4, 2.5.8) | remover o `font-size: 80%` do `html`; mínimo 13 px; alvos ≥ 44 px | M |
| MED-012 | Médio | `/cv`, `/projects` mobile | `<h1>` ausente no momento da captura | estrutura de títulos | garantir `<h1>` no SSR | P |
| MED-013 | Médio | teclado | sem *skip link*; o primeiro foco é o menu; 2–3 elementos por rota sem indicador de foco visível | WCAG 2.4.1, 2.4.7 | skip link + `:focus-visible` global | P |
| MED-014 | **Alto** | admin / CV builder | **abrir a página dispara `POST /api/admin/cv/save` duas vezes** (barrado no teste) | gravação sem ação do usuário; altera o "CV padrão" e o histórico | salvar só por clique; GET sem efeito colateral | M |
| MED-015 | Alto | admin / Projetos | spinner permanente na seção de imagens (confirma ADM-003) | funcionalidade inacessível | tratar erro/vazio; encerrar o loading no `finally` | P |
| MED-016 | **Alto** | admin / CV builder e Conteúdo | **36 de 67 campos sem rótulo**, 5 selects sem nome, 3 campos de Conteúdo sem rótulo (axe `label` e `select-name` críticos) | operação por leitor de tela impossível | `<label htmlFor>`/`aria-label` em todos | M |
| MED-017 | Médio | admin (todas as telas) | duas `<h1>` por tela (três no CV builder) | estrutura de títulos | uma `<h1>` por tela | P |
| MED-018 | Médio | admin | contraste: Skills **280** nós, CV builder **111**, Projetos **43** | leitura | usar tokens com contraste (`07`) | M |
| MED-019 | Médio | admin (mobile) | 1 botão sem nome em toda tela (menu); 19 alvos pequenos no CV builder | operação em celular | `aria-label` no menu; alvos ≥ 44 px | P |
| MED-020 | Médio | cabeçalhos HTTP | sem CSP, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy` | segurança em profundidade | `headers()` no `next.config.mjs` | P |
| MED-021 | Médio | home, hero | o cartão do chat cobre o robô; o placeholder "Interaja comigo" está **cortado**; texto de apoio quase invisível | primeira impressão | rever layout/altura do campo; contraste ≥ 4,5:1 | M |
| MED-022 | Médio | home | H1 e "Vamos criar algo incrível." são lidos sem espaço entre as palavras ("EliasEdsonBarão.", "criaralgo") | leitor de tela e extração de texto | espaços reais entre as palavras ou `aria-label` | P |
| MED-023 | Médio | menu | os mesmos 4 itens aparecem duas vezes na árvore (desktop + móvel) | leitor de tela repete a navegação | uma só navegação, a outra com `hidden` | P |
| MED-024 | Baixo | contraste decorativo | numeral "01" do carrossel 1,24:1 | decorativo, mas o axe reprova | `aria-hidden` se for decorativo | P |

## B · Verificação do código (VER)

| ID | Sev. | Onde | Achado | Correção proposta | Esf. |
|---|---|---|---|---|---|
| VER-001 | **Alto** | `hero-v2.tsx:375, 378-379, 552-559` | o corpo do balão do chat usa `text-white/50`/`text-black/50` sobre balão invertido: contraste ≈ **1,1:1** nos dois temas (visto na captura) | usar a cor `bubbleText` com opacidade ≥ 70% | P |
| VER-002 | Alto | `api/contact/route.ts` | sem rate limit, sem limite de tamanho, `CREATE TABLE IF NOT EXISTS` a cada chamada; nome > 255 caracteres gera 500 | rate limit por IP, `maxLength` no cliente e no servidor, honeypot, migração fora da rota | M |
| VER-003 | Médio (a verificar) | `header/language.tsx:12-14` | `text-white bg-white` no tema escuro; a captura em tema escuro mostra o "EN" legível, então **provável falso positivo** (o MUI aplica sua própria cor) | confirmar com contraste computado; padronizar via token | P |
| VER-004 | Alto (a verificar no deploy) | `api/admin/cv/save/route.ts:112-121` | grava PDF com `fs.writeFileSync` em `public/cv`: em hospedagem serverless falha ou não persiste; a UI diz "sucesso" | gravar em Vercel Blob (como as imagens) e checar o resultado antes de avisar | M |
| VER-005 | Alto | `api/translate` | público, sem limite, consome a cota do DeepL e devolve a mensagem de erro | exigir credencial do admin; limite de tamanho | P |

## C · Idioma e CV executados (I18N, CVX)

Detalhes e provas em `13`. Resumo:

| ID | Sev. | Achado | Correção proposta | Esf. |
|---|---|---|---|---|
| I18N-001 | **Alto** | `projects-spiral.tsx:467-468` compara com `'pt-BR'`; o idioma nunca vale isso: em português a seção de projetos mostra "Projects / Click to explore" (**executado**) | usar `'pt'` ou dicionário | P |
| I18N-002 | Médio | sentinela `pt-BR`/`en-US` em 7 arquivos (legado e órfãos) | corrigir/apagar | P |
| I18N-003 | Médio | `projects-data.ts`: 42 folhas só com `ptBR`/`enUS` | migrar para 5 idiomas | M |
| I18N-004 | Médio | `v2-tecs.ts:720` (es = pt) e `:799` (pt em inglês) | traduzir | P |
| I18N-005 | Médio | `v2/experiences/page.tsx:127` sem es/fr/zh | dicionário | P |
| I18N-006 | Médio | fr/zh baixam o CV em inglês (`contacts/page.tsx:295`) | gerar CV nesses idiomas ou avisar | M |
| I18N-007/008/009 | Baixo/Info | admin com ternários; "Código Limpo" no es; paridade de chaves OK (0 faltantes em 262 folhas) | dicionário; corrigir; manter teste | M/P |
| CVX-001 | Médio | títulos do CV saem espaçados na extração ("C O N TAT O") por `uppercase` + `letterSpacing` | remover o espaçamento ou escrever em maiúsculas | P |
| CVX-002 | Médio | PDFs novos sem Title/Author/Lang (`<Document>` sem props) | passar `title`, `author`, `language` | P |
| CVX-003 | Médio | sem tags de estrutura (o legado tem) | avaliar suporte no react-pdf 4.x ou outro caminho | G |
| CVX-004…007 | Baixo/Info | ordem em duas colunas; fontes não embutidas; **49** PDFs gerados versionados; o PDF legado não tem links | ver `13` | M/P |

## D · Produto e conteúdo (PRD)

Análise em `11`. Itens para o backlog:

| ID | Sev. | Achado | Proposta | Esf. |
|---|---|---|---|---|
| PRD-001 | Alto | a primeira dobra não diz o que ele entrega, para quem, nem dá prova | linha de valor + 3 provas curtas | M |
| PRD-002 | Alto | não há CTA de contato direto nem "Baixar CV" na home | dois CTAs primários (projetos + WhatsApp/CV) | P |
| PRD-003 | Alto | lista de projetos sem curadoria (nomes crus de repositório, `old-portfolio`, vaidade "+79k linhas") | 6–8 projetos com problema/solução/resultado; resto no GitHub | M |
| PRD-004 | Médio | sem seção "Sobre", foto, depoimentos ou resultados | bloco curto + prova social | M |
| PRD-005 | Médio | rótulos diferentes por idioma ("Tecnologias" × "Hard-skills") e botão "Contato & CV" misturado | um nome por destino; separar "Baixar CV" e "Contato" | P |
| PRD-006 | Médio | home clara × internas escuras; três gerações | escolher uma e redirecionar as outras | G |
| PRD-007 | Médio | chat sem perguntas sugeridas; respostas por palavra-chave | 5 botões de pergunta + citar a fonte | M |
| PRD-008 | Médio | CV gerado a cada clique, só em `/contacts`, sem cache | PDF estático por idioma, link no menu e no rodapé | P |
| PRD-009 | Médio | telefone divergente entre o site e outra fonte do repositório | confirmar o correto e apagar o outro | P |
| PRD-010 | Baixo | sem analytics/eventos para medir conversão | eventos (CV, WhatsApp, formulário, chat) com aviso LGPD | M |
