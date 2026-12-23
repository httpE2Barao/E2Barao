# 01 · Sumário executivo — Auditoria de UX/UI do portfólio E2Barao

**Data:** 2026-12-23 · **Escopo:** todo o repositório `projetos/E2Barao` (Next.js 16, React 19, Tailwind 3, Framer Motion, Spline/three.js) · **Método:** leitura integral do código por quatro auditores em paralelo + conferência dos achados mais graves pelo orquestrador + referências oficiais (ver `02`). **Não houve execução no navegador**; itens "a verificar" estão listados em `08`.

## 1. Veredito

O site tem identidade forte, boa base de i18n (5 idiomas), CV em PDF por template e um painel admin completo. Mas **hoje ele é difícil ou impossível de usar por teclado e leitor de tela, não respeita preferências de movimento, entrega HTML vazio no primeiro carregamento, toca voz sem consentimento e tem um painel administrativo cuja API não exige login.**

Para o público-alvo (recrutadores e clientes que chegam por LinkedIn/WhatsApp), os problemas que mais custam são: tela em branco até o JavaScript carregar, preview de link sem imagem/descrição, 223 MB de assets, contraste baixo no tema claro e um formulário de contato que **não mostra erro nenhum** quando o envio é inválido.

## 2. Números

| Severidade | Achados | Leitura |
|---|---|---|
| Crítico | **9** | Bloqueia uso, expõe dados ou permite alteração por terceiros |
| Alto | **102** | Barreira real para uma parte dos usuários ou do dono |
| Médio | **120** | Degrada a experiência, tem contorno |
| Baixo | **79** | Polimento e consistência (11 deles em componentes que nenhuma rota monta) |
| **Total** | **310** | Home 68 (11 em componentes não montados) · Páginas internas 93 · Legado/chat/assets 59 · Admin 68 · CV 22 |

> **Alguns achados se repetem entre frentes** (ex.: HOME-011 = LEG-003; LEG-002 = ADM-001; HOME-012 = PAG-022 = LEG-005). O número de causas-raiz distintas é bem menor que 310 — ver §3.
>
> **75 dos 111 achados Crítico+Alto têm esforço P (≤ 2 h).** A maior parte do ganho vem de correções pequenas e repetitivas.

Cobertura WCAG 2.2: 32 critérios distintos citados. Os que mais aparecem: **4.1.2** Nome/função/valor (29), **1.4.3** Contraste (21), **1.3.1** Relações (14), **2.1.1** Teclado (12), **3.1.2** Idioma das partes (11), **2.2.2** Pausar movimento (9), **4.1.3** Mensagens de status (8). Detalhe em `05`.

## 3. As 12 causas-raiz (o que corrigir uma vez e resolve dezenas)

| # | Causa-raiz | Verificado no código? | Exemplos de achados |
|---|---|---|---|
| 1 | **API administrativa sem autenticação.** O `middleware.ts` exclui `/api` do matcher e nenhum handler de `/api/admin/*` checa credencial (seed, migrate, DELETE de projetos/skills, upload). Rotas de migração são `GET`. | ✅ 6 de 6 handlers conferidos sem checagem | LEG-002, ADM-001, ADM-002, ADM-025, ADM-026 |
| 2 | **Repositório público com dados pessoais.** Repo `httpE2Barao/E2Barao` é `PUBLIC`; contém a certidão do TJPR em `public/`, o `AI-CONTEXT.md` (telefone, dados pessoais sensíveis) e 4 vídeos (117 MB, `.git` = 204 MB). | ✅ visibilidade e arquivos rastreados | LEG-039, LEG-031 |
| 3 | **`client-layout.tsx:26` → `if (!mounted) return null`.** O HTML de toda rota nasce vazio; some SSR, SEO e LCP; flash de tema. | ✅ lido | HOME-011, LEG-003 |
| 4 | **`<html lang="pt-br">` fixo** com 5 idiomas, e contexto guarda `'pt'` enquanto partes do código comparam com `'pt-BR'`. | ✅ `layout.tsx:26` | HOME-012, PAG-022, LEG-004, LEG-005 |
| 5 | **Nenhum `prefers-reduced-motion`** em todo o `src/` e nenhuma pausa para faixas/vídeos em loop. | ✅ grep = 0 arquivos | HOME-002, HOME-014, HOME-025, PAG-021 |
| 6 | **Áudio sem consentimento.** O primeiro clique/tecla/toque em qualquer ponto da página liga o som e toca a voz; o chat fala as respostas mesmo com áudio "mudo". | ✅ `hero-v2.tsx:226-263` | HOME-008, LEG-001, LEG-009 |
| 7 | **`<div onClick>` no lugar de `<button>`/`<a>`.** Cards de projeto, carrossel, logo, menu e ícones sociais não são alcançáveis por Tab. | ✅ `projects-spiral.tsx:239-256` | HOME-001, PAG-005, LEG-017, LEG-023, ADM-008, ADM-017 |
| 8 | **Formulários sem associação rótulo-campo e sem status anunciado.** Os `<label>` não têm `htmlFor`; o foco do campo é quase invisível; não há `aria-live`. | ✅ `v2/contacts/page.tsx:223-246` | PAG-002, PAG-014, PAG-015, HOME-005/006, ADM-009, ADM-012 |
| 9 | **Erro de validação do contato nunca aparece.** A validação chama `setErrorMessage` e retorna, mas o banner só renderiza com `status === "error"`, e o status continua `idle`. | ✅ `contacts/page.tsx:127-144` vs `:202` | PAG-001, PAG-016, PAG-017 |
| 10 | **Paleta neon sem escala de contraste.** Ciano `#00FFFF`, verde `#00FF1A`, amarelo `#FFC700` têm 1,25–1,56:1 sobre branco (mínimo 4,5:1); o tema padrão das páginas v2 é o claro. Em `tailwind.config.ts`, `'amarelo': 'FFC700'` está sem `#` (classe inválida). | ✅ calculado | HOME-019…022, PAG-011…013, ADM-015/016 |
| 11 | **Visualizações 3D/canvas sem alternativa** (teclado, texto, WebGL ausente) e 7 formas de ver as mesmas tecnologias. | ✅ lido por agente; confirmado `constellation-view.tsx:367` | PAG-003, PAG-004, PAG-033, PAG-034 |
| 12 | **Quatro gerações de UI convivendo** (v1/legacy, v2.1, v2.2, páginas de teste), rotas sem link de entrada e componentes mortos. | ✅ mapa em `03` | PAG-035, LEG-015, LEG-051…053 |

## 4. O que fazer primeiro (resumo; plano completo em `06`)

1. **Hoje (segurança e privacidade, antes de qualquer UX):** exigir autenticação em `/api/admin/*`; transformar rotas `migrate*` em `POST` protegido ou removê-las; tirar do repo público a certidão do TJPR e o `AI-CONTEXT.md` e decidir sobre limpar o histórico; colocar rate limit no chat e no TTS.
2. **Semana 1 (≈ 3 dias, maioria esforço P):** remover `return null`, `lang` dinâmico, skip link, `prefers-reduced-motion` global, botões reais, labels/`aria-live`, erro visível no contato, foco visível global, áudio só por ação do usuário, tokens de cor com contraste.
3. **Semanas 2–3:** modal acessível, estados de erro/vazio, i18n central, SEO (sitemap, robots, OG por rota), mídia fora do git, performance do hero.
4. **Mês 2:** consolidar gerações, simplificar as visualizações de tecnologias, endurecer o admin (confirmação/desfazer/erros), CV compatível com ATS, testes automatizados (axe + Playwright + Lighthouse CI).

## 5. Pontos fortes a preservar
Ver `09-pontos-fortes.md`. Em resumo: i18n em 5 idiomas, `lang`/tema persistidos, CV com 5 templates, só `Text/View/Link` nos PDFs (sem imagem sem alt), ótimo uso de `next/font`, `dvh` e `safe-area` no mobile, marquee via CSS puro (sem custo de JS).

## 6. Índice dos documentos

| Arquivo | Conteúdo |
|---|---|
| `01-sumario-executivo.md` | este documento |
| `02-metodologia-e-referencias.md` | método, fontes, limites, o que foi verificado |
| `03-mapa-do-produto.md` | rotas, gerações, assets, inventários por área |
| `04-catalogo-de-achados.md` | os 310 achados completos |
| `05-matriz-wcag-nielsen.md` | cobertura por critério |
| `06-roadmap-priorizado.md` | ondas, esforço, critérios de aceite |
| `07-diretrizes-design-system.md` | tokens, contraste corrigido, padrões de componente |
| `08-checklist-validacao.md` | testes em navegador e ferramentas para confirmar e para regressão |
| `09-pontos-fortes.md` | o que já está bom |
| `_raw/` | relatórios brutos dos auditores |
