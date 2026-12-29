# 02 · Metodologia, referências e limites

## 1. Como a auditoria foi feita

1. **Contexto do ecossistema:** consulta ao grafo HippoRAG (`graph_query`) e leitura das skills internas do `ai-agent` relevantes a UI (ver §2). O grafo não tinha nenhuma auditoria anterior deste projeto; trouxe `design-guardrails` e a auditoria de UX do `analise-credito`, usada como modelo de formato.
2. **Divisão em 4 frentes**, cada uma com leitura integral dos arquivos (não amostragem) por um auditor independente, com a mesma régua:

| Frente | Arquivos | Achados |
|---|---|---|
| A · Home v2.2 + shared | `app/v2.1`, `app/v2.2`, layouts, CSS, `components/v2/home`, `components/v2/shared`, `tailwind.config.ts` | 68 |
| B · Páginas internas v2 | projetos, experiências, contatos, tecnologias (7 visualizações), CV público, traduções | 93 |
| C · Legado, chat/áudio, assets, SEO | header, switchers, backgrounds, hooks de áudio, APIs de chat/TTS, `public/`, middleware, `next.config` | 59 |
| D · Admin + CV | `admin/v2/*`, `components/admin`, 5 templates PDF e 5 prévias, rotas de CV e migração | 90 (68 ADM + 22 CV) |

3. **Régua comum:** 10 heurísticas de Nielsen · WCAG 2.2 AA (com número do critério) · alvos de toque (24 px WCAG 2.5.8; 44 px recomendado) · `prefers-reduced-motion` · responsivo 320–2560 px · Core Web Vitals · estados (loading/erro/vazio) · semântica HTML · i18n · regras anti-"AI slop".
4. **Formato do achado:** ID · severidade · categoria · arquivo:linha · evidência (trecho) · critério · impacto no usuário · recomendação concreta · esforço (P ≤ 2 h, M ≤ 1 dia, G > 1 dia).
5. **Conferência pelo orquestrador.** Os achados que sustentam as 12 causas-raiz foram reabertos no código por mim (leitura direta/grep/`git`/`gh`), e **não** apenas repetidos do relatório dos auditores:

| Afirmação | Como foi conferida | Resultado |
|---|---|---|
| `if (!mounted) return null` em `client-layout.tsx` | leitura do arquivo | confirmado (linha 26) |
| `<html lang="pt-br">` fixo | leitura de `layout.tsx` | confirmado (linha 26) |
| Handlers `/api/admin/*` sem autenticação; middleware ignora `/api` | grep de auth em 6 handlers + leitura do `middleware.ts` | confirmado (0 de 6 checam) |
| Nenhum `prefers-reduced-motion`/`useReducedMotion` | grep em `src/` | confirmado (0 arquivos) |
| Erros de validação do contato nunca aparecem | leitura de `v2/contacts/page.tsx:120-206` | confirmado |
| `<label>` sem `htmlFor` | grep | confirmado (3 rótulos) |
| Primeiro clique/tecla/toque liga o áudio | leitura de `hero-v2.tsx:226-263` | confirmado |
| Cards do carrossel são `div` com `onClick` | leitura de `projects-spiral.tsx:236-258` | confirmado |
| Repositório público com certidão e `AI-CONTEXT.md` | `gh repo view` + `git ls-files` | confirmado (conteúdo da certidão **não** foi aberto) |
| Vídeos no git; `.git` = 204 MB | `git ls-files`, `du` | confirmado |
| Sem `sitemap`/`robots`; sem skip link | `ls`/grep | confirmado |
| Contraste das cores da marca | cálculo WCAG (luminância relativa) | ver `07` |

   Os demais achados (≈ 290) vêm da leitura dos auditores, com arquivo:linha; a amostra conferida não encontrou invenção, mas **não foram todos reabertos**. Trate a linha citada como ponto de partida ao corrigir.

## 2. Referências internas (ecossistema `ai-agent`)

| Fonte | Uso na auditoria |
|---|---|
| `.claude/skills/design-guardrails` | 4 pilares (Aesthetic/Reference/Intent/Guardrails), tabela de proibições anti-slop, checklist (≤3 cores, ≤2 famílias, grid 4/8 px, WCAG AA, motion ≤ 300 ms) |
| `.claude/skills/impeccable` | vocabulário de 23 comandos (`/audit`, `/contrast`, `/focus`, `/touch`, `/semantic`…) e 46 padrões de slop, usados como lente de revisão |
| `.claude/skills/security-audit` | corte de segurança de entrada (APIs admin, PII no repo) |
| `projetos/analise-credito/docs/auditoria-ux-analise-credito.md` | modelo de formato: diagnóstico → proposta → melhorias transversais → riscos e invariantes |
| `projetos/enriquecimento-cadastral` issue 23 e `chamados-ti` issue 09 (design system) | precedentes de design system no ecossistema (referência para `07`) |

## 3. Referências externas (verificadas em 2026-12-23)

| Fonte | Fato usado |
|---|---|
| W3C · WCAG 2.2 — https://www.w3.org/TR/WCAG22/ | 9 critérios novos (2.4.11 AA, 2.4.12 AAA, 2.4.13 AAA, 2.5.7 AA, 2.5.8 AA, 3.2.6 A, 3.3.7 A, 3.3.8 AA, 3.3.9 AAA); 4.1.1 Parsing removido; alvo mínimo 24×24 px CSS |
| W3C · Understanding 2.2.2 Pause, Stop, Hide | movimento que começa sozinho, dura > 5 s e aparece com outro conteúdo precisa de pausa/parada |
| W3C · Understanding 1.4.2 Audio Control | áudio automático > 3 s exige pausa/parada ou volume próprio; recomenda iniciar por ação do usuário |
| Nielsen Norman Group · 10 Usability Heuristics — https://www.nngroup.com/articles/ten-usability-heuristics/ | N1 status do sistema · N2 mundo real · N3 controle e liberdade · N4 consistência · N5 prevenção de erros · N6 reconhecimento · N7 flexibilidade · N8 minimalismo · N9 recuperação de erros · N10 ajuda |
| web.dev · Core Web Vitals — https://web.dev/articles/vitals | "bom" no p75: LCP ≤ 2,5 s · INP ≤ 200 ms · CLS ≤ 0,1 |

A leitura das páginas W3C/NN/web.dev foi feita por um agente de busca; os textos de 2.5.8 e 2.4.11 vieram de resumo do modelo (a página W3C não foi lida até essas seções), embora coerentes com a especificação.

## 4. Limites (o que esta auditoria NÃO fez)

- **Nenhuma execução no navegador.** Sem axe, Lighthouse, leitor de tela real, teclado real, medição de CWV ou teste em dispositivo. Itens "a verificar" e o plano de teste estão em `08`.
- **Contraste calculado só onde a cor é explícita** (hex/rgba no código). Cores vindas de classes Tailwind com opacidade sobre imagem exigem medição visual.
- **Conteúdo dos PDFs não foi lido** (certidão, CVs). Tamanho e nome foram inventariados; para ATS, ver `08` (extração com `pdftotext`).
- **Segurança é só do corte "entrada"** (auth, PII, abuso de API). Não é um pentest; para isso use a skill `security-audit`.
- **Context7** (docs de bibliotecas) recusou a chave de API durante a execução; APIs do `@react-pdf/renderer` foram conferidas nos tipos instalados em `node_modules`.
- Conteúdo textual (copy), identidade visual e escolhas estéticas foram avaliados só quanto a legibilidade e consistência, não quanto a gosto.
- Alguns achados se repetem entre frentes (ver `01`); a classificação de severidade segue o impacto sobre o usuário, não a dificuldade de corrigir.

## 5. Escala de severidade

| Nível | Critério |
|---|---|
| **Crítico** | impede o uso para um grupo (teclado/leitor de tela), expõe dados pessoais, permite alteração por terceiros, ou perde/oculta informação essencial sem aviso |
| **Alto** | barreira real e frequente; falha de WCAG nível A/AA em fluxo principal; feedback ausente em ação importante |
| **Médio** | atrito ou inconsistência com contorno; falha AA em fluxo secundário |
| **Baixo** | polimento, consistência, código morto, achados em componentes que nenhuma rota monta |

## 6. Rodada 2 (2026-12-29): o que foi acrescentado

| Fase | Como | Documento |
|---|---|---|
| A · Medição real | Chrome DevTools (Lighthouse e trace), Playwright + axe-core, `curl`; 6 rotas × 5 larguras; teclado; reduced motion; WebGL desligado; admin em **somente leitura** (script bloqueia tudo que não é GET e as rotas `migrate*`/`seed`) | `10` |
| B · Verificação | agente Sonnet (motivo: leitura precisa do código; a 1ª passada usou Haiku) reabriu os 111 Crítico/Alto | `14` |
| C · Produto e conteúdo | extração real de títulos, links e botões; capturas desktop/mobile; teste dos 5 segundos | `11` |
| D · Benchmark | pesquisa web (portfólios de referência e fontes oficiais) | `12` |
| F · Segurança | agente Sonnet (revisão de segurança crítica) + `npm audit` + varredura do histórico git; detalhes em arquivo local | `16` |
| G · CV e i18n | scripts executados: paridade de chaves, ternários por idioma, extração dos PDFs gerados | `13` |

Acesso ao admin: as credenciais foram lidas **por script**, de um backup local do dono, sem imprimir os valores e sem enviá-los a nenhum serviço. Evidências com dados do admin (capturas, relatórios) ficam fora do git.

**Limites que permanecem:** INP e CWV de campo; leitor de tela real; dispositivos físicos; testes de escrita (deliberadamente não executados em produção); SEC-002 e SEC-005 não foram reproduzidos.
