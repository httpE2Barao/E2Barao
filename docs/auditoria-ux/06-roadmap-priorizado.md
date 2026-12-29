# 06 · Roadmap priorizado

Ordem: **risco ao dono → barreiras de acesso → confiança do visitante → qualidade e manutenção**. Esforço: P ≤ 2 h · M ≤ 1 dia · G > 1 dia. Os IDs remetem ao `04-catalogo-de-achados.md`. Cada onda termina com critérios de aceite verificáveis.

Das 111 ocorrências Crítico+Alto, **75 são esforço P**: as Ondas 0 e 1 resolvem a maior parte do risco com poucos dias de trabalho.

---

## Onda 0 · Segurança e privacidade (fazer antes de qualquer UX) — ~1 dia

| # | Ação | Achados | Esforço |
|---|---|---|---|
| 0.1 | Exigir credencial em **todos** os handlers de `/api/admin/*` (helper único `requireAdmin(req)`; comparação em tempo constante) e incluir `/api/admin` no matcher do middleware. Hoje o middleware exclui `/api` | LEG-002, ADM-001 | M |
| 0.2 | Transformar `migrate*` e `seed` de `GET` em `POST` protegido com confirmação, ou **removê-los** (são 12 rotas `migrate*` em `/api/admin`, mais `/api/migrate` e `/api/migrate-v1`, todas de uso único; o SQL fica em `src/lib/db/migrations`) | ADM-002, ADM-025 | M |
| 0.3 | Corrigir o delete de imagem que pode apagar imagens de outro projeto | ADM-026 | P |
| 0.4 | Tirar do repo público a **certidão do TJPR** (`public/Certidao-TJPR_…pdf`) e o **`AI-CONTEXT.md`** (telefone e dados pessoais sensíveis). Decisão do dono: apenas remover do `HEAD`, ou reescrever o histórico (`git filter-repo`). Atenção: reescrever histórico já publicado exige confirmação explícita e `push --force` | LEG-039, ADM-049 (dados pessoais embutidos no bundle do admin) | P (remover) / M (histórico) |
| 0.5 | Rate limit + limite de tamanho no `POST /api/chat` e `/api/tts` (custo e abuso das chaves NVIDIA/TTS); avisar o usuário quando atingir | LEG-010, LEG-011 | M |
| 0.6 | Sanitizar o HTML do e-mail do formulário de contato (conteúdo do visitante vai formatado para a caixa do dono) | PAG-089, PAG-091 (remetente de teste `onboarding@resend.dev`) | P |

**Aceite:** `curl -X POST /api/admin/seed` sem credencial → 401; `git ls-files | grep -i certidao` vazio; chat e TTS respondem 429 acima do limite.

---

## Onda 1 · Acesso e confiança (quick wins, maioria P) — ~3 dias

Corrigem as causas-raiz 3 a 10 do `01`.

| # | Ação | Achados | Esforço |
|---|---|---|---|
| 1.1 | Remover `if (!mounted) return null`; resolver o tema com cookie/`<script>` inline no `<head>` (sem flash) e deixar o servidor renderizar o conteúdo | HOME-011, LEG-003 | M |
| 1.2 | `lang` dinâmico no `<html>` (e `lang` nos trechos em outro idioma); unificar `'pt'` vs `'pt-BR'` em um único tipo `Locale` | HOME-012, PAG-022, LEG-004, LEG-005 | M |
| 1.3 | **Skip link** "Ir para o conteúdo" + `<main id>` + landmarks | HOME-013 | P |
| 1.4 | Bloco global `@media (prefers-reduced-motion: reduce)` (desliga marquee, parallax, spiral, hero 3D) e `useReducedMotion` do Framer Motion nos componentes animados | HOME-014, PAG-021, PAG-046 | P |
| 1.5 | Marquee com pausa em hover/foco e botão "Pausar"; vídeos do carrossel com pausa; tirar o `<Link>` que envolve a `<section>` inteira | HOME-002, HOME-003, HOME-025 | P |
| 1.6 | **Áudio só por ação explícita** (botão "Ouvir"), nunca no primeiro clique genérico; respeitar o estado "mudo" também para respostas do chat; botão de áudio com `aria-pressed` e rótulo | HOME-008, LEG-001, LEG-008, LEG-009 | P |
| 1.7 | Trocar `<div onClick>` por `<button>`/`<a>` nos cards de projeto, carrossel, logo, menu, ícones sociais e uploads; Enter/Espaço/setas | HOME-001, PAG-005, LEG-017, LEG-023, ADM-008, ADM-017, ADM-019 | M |
| 1.8 | Formulários: `htmlFor`/`id`, `aria-invalid`, `aria-describedby`, `autoComplete`, `inputMode`; **mostrar o erro de validação** (renderizar `errorMessage` independentemente de `status`); `role="alert"`/`aria-live="polite"` para erro, sucesso e "copiado" | PAG-001, PAG-002, PAG-015, PAG-016, PAG-017, HOME-005, HOME-006, ADM-009, ADM-012 | M |
| 1.9 | `aria-label` em todo botão de ícone (enviar, fechar, tema, idioma, menu, voltar) e `aria-pressed`/`aria-current` nos seletores | HOME-005, PAG-008, PAG-023, PAG-024, PAG-027, ADM-010 | P |
| 1.10 | Foco visível global (`:focus-visible` com anel ≥ 3:1 e deslocamento) — nada de `outline-none` sem substituto | HOME-007, PAG-014, ADM-018 | P |
| 1.11 | **Tokens de cor com contraste** (ver `07` §2): neon só como destaque sobre fundo escuro; texto e ícones em tom escuro no tema claro; corrigir `'amarelo': 'FFC700'` (faltava `#`) | HOME-019…022, HOME-024, PAG-011…013, PAG-026, PAG-028, PAG-030, PAG-031, ADM-015, ADM-016 | M |
| 1.12 | CTA quebrado do hero (`href="#approach"` sem alvo) e links de entrada para `/cv` | HOME-018 | P |

**Aceite:** axe-core sem violações `serious/critical` nas 6 rotas públicas; navegação completa só com teclado (Tab/Shift+Tab/Enter/Esc/setas); com `prefers-reduced-motion` nada se move sozinho; formulário de contato anuncia erro e sucesso; HTML inicial (`curl`) contém o `<h1>` e os textos principais; todos os textos ≥ 4,5:1 (≥ 3:1 para texto grande e ícones).

---

## Onda 2 · Qualidade percebida — ~1 a 2 semanas

| # | Ação | Achados | Esforço |
|---|---|---|---|
| 2.1 | **Modal de projeto acessível:** `<dialog>`/`role="dialog" aria-modal`, `aria-labelledby`, focus trap, Esc, retorno de foco ao card, bloqueio de scroll, `inert` no fundo; imagem ampliável por teclado | PAG-006…PAG-010 | M |
| 2.2 | **Estados completos** (loading/erro/vazio/offline) para projetos, experiências, GitHub e spiral; nada de "Loading…" eterno nem erro disfarçado de vazio; botão "Tentar de novo" | HOME-009, HOME-016, PAG-018, PAG-019 | M |
| 2.3 | **i18n central:** um dicionário tipado `t(key)` com fallback e teste que falha se faltar chave; remover ternários `language === "pt" ? … : …` espalhados; textos de erro da API traduzíveis | HOME-017, PAG-010, PAG-016, PAG-025, PAG-029, LEG-004 | G |
| 2.4 | **Visualizações de tecnologias:** manter 1 visão principal acessível (lista/cards com filtro, teclado e texto) e deixar 1 ou 2 visões 3D como "modo exploração" com botão de alternância, alternativa textual, detecção de WebGL, redução de partículas em mobile e respeito a `prefers-reduced-motion` | PAG-003, PAG-004, PAG-026…PAG-034, PAG-042…PAG-045 | G |
| 2.5 | **SEO e compartilhamento:** `metadata` por rota e por idioma, `openGraph`/`twitter` com imagem 1200×630, `sitemap.ts`, `robots.ts`, dados estruturados `Person`, `noindex` em `/tecs-test` e rotas legadas | HOME-048, LEG-038, PAG-035 | M |
| 2.6 | **Mídia fora do git:** mover os 4 vídeos (117 MB) para Vercel Blob/CDN com `preload="none"` e `poster`; PDFs de CV gerados saem de `public/cv` (30 arquivos versionados); imagens com `next/image` e `width/height` | LEG-031, ADM-023 | M |
| 2.7 | **Peso e LCP do hero:** `poster` estático do Spline, `dynamic(import)` com `ssr:false` só em viewport e em conexão boa, `loading` e erro com fallback; avaliar remover `@mui/material` (usado para um `<Select>`) e `@ffmpeg/*` se sem uso | HOME-010, HOME-015, LEG-035 | M |
| 2.8 | **Painel admin:** confirmação com nome do item + desfazer/lixeira, toasts de sucesso/erro com `aria-live`, erro de API nunca silencioso, "alterações não salvas" ao trocar de aba, upload com progresso e motivo da falha | ADM-003…ADM-007, ADM-013, ADM-014, ADM-020, ADM-027 | G |
| 2.9 | **CV compatível com ATS:** `title/author/subject/keywords` no `<Document>`; coluna única como padrão (Combination e Creative quebram a ordem de leitura); respeitar `includeX` em todos os templates e prévias; "Informações adicionais" em todos; idioma e rótulos via um dicionário único; URL visível ao lado dos links | CV-001…CV-006, ADM-022 | G |
| 2.10 | Alvos de toque ≥ 44 px (mín. 24 px AA) nos botões de ícone, seletor de idioma e controles de visualização | PAG-027 e correlatos | M |

**Aceite:** Lighthouse mobile (4G lento) ≥ 90 em Performance e ≥ 95 em Acessibilidade e SEO; LCP ≤ 2,5 s, INP ≤ 200 ms, CLS ≤ 0,1; `pdftotext` do CV na ordem Resumo → Experiência → Formação → Habilidades; compartilhar o link no WhatsApp/LinkedIn exibe imagem, título e descrição no idioma.

---

## Onda 3 · Estrutura e prevenção de regressão — contínuo

| # | Ação | Achados |
|---|---|---|
| 3.1 | **Consolidar as gerações:** manter v2.2 como única UI pública; `301` de `/v2.1`, `/legacy/*`, `/projects-legacy`, `/tecs-test` e remover o código morto (v1: header, switchers, backgrounds; componentes não montados). Mapa em `03` | PAG-035, LEG-015, LEG-051…053, LEG-058 |
| 3.2 | **Design system mínimo** (`07`): tokens em variáveis CSS, escala tipográfica, espaçamento 4/8, componentes `Button`, `Field`, `Modal`, `Toast`, `Tabs` | transversal |
| 3.3 | **Testes automatizados:** `@axe-core/playwright` nas rotas principais; Playwright para teclado (Tab até o card → Enter abre → Esc fecha); Lighthouse CI com orçamento; teste de paridade de chaves i18n; teste de extração do PDF | `08` |
| 3.4 | Reduzir o histórico do repo (vídeos e PDFs grandes) com `git filter-repo`, **somente com decisão do dono**, ou migrar para Git LFS daqui para frente | LEG-031 |
| 3.5 | Documentar no `README` (hoje é a saudação de duas linhas) a arquitetura, rotas, como rodar, como publicar e a política de acessibilidade | — |

---

## Dependências e riscos

- **1.1 antes de 2.5 e 2.7:** SSR real é pré-requisito de SEO e de LCP.
- **1.2 e 2.3 andam juntos:** o tipo `Locale` unificado evita nova divergência `'pt'`/`'pt-BR'`.
- **0.4 (histórico):** apagar do `HEAD` não remove do histórico nem de forks/caches; se o conteúdo é sensível, trate o histórico e considere o dado como já exposto.
- **Autenticação do admin (0.1):** o painel hoje usa Basic Auth no middleware com as variáveis `ADMIN_USER`/`ADMIN_PASS`; manter o mesmo mecanismo nas APIs evita retrabalho, mas avalie sessão com cookie `HttpOnly` se o painel crescer.
- **Reduced motion (1.4):** valide visualmente o hero e as visualizações 3D; a alternativa estática precisa transmitir a mesma informação.
- **Fase de teste visual:** várias correções de contraste mudam a identidade neon. Mostrar a paleta proposta (`07`) ao dono antes de aplicar.

## Resumo de esforço (estimativa)

| Onda | Itens | Esforço aproximado |
|---|---|---|
| 0 | 6 | 1 dia |
| 1 | 12 | 3 dias |
| 2 | 10 | 8–10 dias |
| 3 | 5 | contínuo |

---

## Atualização de 2026-12-29 — ajustes ao plano após medição e verificação

Nada abaixo foi executado; é o plano revisado.

**Onda 0 (acrescentar):**

| # | Ação | Achados | Esf. |
|---|---|---|---|
| 0.7 | Retirar do repositório e do site os PDFs com dados pessoais sensíveis (certidão e CV legado) e **tratar o dado como já exposto** | SEC-007, LEG-039 | P |
| 0.8 | `.gitignore` para `.env*` (hoje só ignora `.env*.local`); limpar os objetos git locais que contêm `.env`; **rotacionar** as chaves e senhas por precaução | SEC-008 | M |
| 0.9 | Atualizar o Next.js para a versão corrigida; `npm audit fix` | SEC-006, SEC-019 | P |
| 0.10 | Lista de colunas permitidas nas atualizações de skills/experiência (SQL dinâmico) | SEC-002 | M |
| 0.11 | `/api/translate`, `/api/tts`, `/api/cv/generate`, `/api/contact`, `/api/chat`: credencial ou limite de taxa e de tamanho | VER-002, VER-005, SEC-011…015 | M |

**Onda 1 (acrescentar, quick wins medidos):**

| # | Ação | Achados | Esf. |
|---|---|---|---|
| 1.13 | **Error Boundary + fallback estático do hero** e detecção de WebGL (hoje a home cai em tela de erro) | MED-001 | M |
| 1.14 | Corrigir os **404** (8 vídeos de projeto, 8 ícones) e adicionar teste de CI para caminhos de mídia | MED-005 | P |
| 1.15 | `aria-label` no seletor de idioma MUI e no botão de enviar do chat; envolver `<li>` em `<ul>` | MED-008…010 | P |
| 1.16 | `title`/`description`/`og:*` por rota e idioma; `sitemap.ts`, `robots.ts`; remover ou implementar `/cv`; `noindex` em rotas de teste/legadas | MED-006, MED-007, PAG-035 | M |
| 1.17 | `I18N-001`: trocar `'pt-BR'` por `'pt'` em `projects-spiral.tsx` (a seção de projetos aparece em inglês para quem usa português) | I18N-001 | P |
| 1.18 | Contraste do balão do chat (≈ 1,1:1) | VER-001, MED-021 | P |
| 1.19 | CV builder: **nada de `POST` ao abrir a página**; salvar só por clique | MED-014, ADM-007 | M |
| 1.20 | Cabeçalhos de segurança no `next.config.mjs` | MED-020, SEC-010 | P |

**Onda 2 (acrescentar):**

| # | Ação | Achados | Esf. |
|---|---|---|---|
| 2.11 | **Peso de mídia:** `preload="none"` + `poster`; só o card ativo carrega; re-exportar vídeos ≤ 3 MB; hospedar fora do git | MED-004, LEG-031 | M |
| 2.12 | **Home como cartão de visita:** linha de valor, 3 provas, CTAs "Ver projetos" e "WhatsApp/CV"; chat com perguntas sugeridas | PRD-001, PRD-002, PRD-007 | M |
| 2.13 | **Curadoria de projetos** (6–8 com problema/solução/resultado); resto no GitHub | PRD-003 | M |
| 2.14 | **CV:** `title/author/language` no `<Document>`; sem `letterSpacing` em títulos em caixa alta; PDF estático por idioma; decidir fr/zh | CVX-001…003, I18N-006, PRD-008 | M |
| 2.15 | Aviso de privacidade ao lado do chat, do formulário e da voz | SEC-018 | M |

**Rebaixamentos de severidade (por verificação de código):** as visualizações 3D (`/tecs-test`) viram Médio até a rota ser promovida; LEG-001 → Alto; LEG-004, LEG-023, PAG-089 → Médio. **Falsos positivos a ignorar:** CV-002, PAG-024.

**Critério de aceite adicional (reexecutar `10`):** Lighthouse mobile ≥ 95 em Acessibilidade; axe sem `serious/critical`; 0 erros 404 no console; LCP ≤ 1,5 s no mesmo perfil de teste; com WebGL desativado a home mostra o *fallback*; com `reduce` nenhuma animação infinita ativa.
