# Auditoria de UX/UI — E2Barao (2026-12-23)

Auditoria completa do portfólio: 310 achados mapeados em 5 frentes (+83 na rodada de 2026-12-29: medição real, verificação, segurança, CV/i18n e produto), com arquivo:linha, critério WCAG 2.2/Nielsen, recomendação e esforço. **Comece por `01-sumario-executivo.md`.**

| Doc | Para que serve |
|---|---|
| [01-sumario-executivo.md](01-sumario-executivo.md) | veredito, números, 12 causas-raiz, o que fazer primeiro |
| [02-metodologia-e-referencias.md](02-metodologia-e-referencias.md) | método, fontes internas e externas, o que foi conferido, limites |
| [03-mapa-do-produto.md](03-mapa-do-produto.md) | rotas e gerações de UI, assets, inventários por área |
| [04-catalogo-de-achados.md](04-catalogo-de-achados.md) | **os 310 achados**, por área e severidade |
| [05-matriz-wcag-nielsen.md](05-matriz-wcag-nielsen.md) | cobertura por critério WCAG 2.2 e heurística de Nielsen |
| [06-roadmap-priorizado.md](06-roadmap-priorizado.md) | ondas 0–3 com esforço, achados e critérios de aceite |
| [07-diretrizes-design-system.md](07-diretrizes-design-system.md) | contraste calculado, tokens, contratos de componente, anti-slop |
| [08-checklist-validacao.md](08-checklist-validacao.md) | testes em navegador/leitor de tela/PDF e regressão automatizada |
| [09-pontos-fortes.md](09-pontos-fortes.md) | o que já está bom e deve ser preservado |
| [10-medicoes-reais.md](10-medicoes-reais.md) | Lighthouse, trace, axe, teclado, movimento, WebGL, admin em produção |
| [11-produto-e-conteudo.md](11-produto-e-conteudo.md) | jornada, proposta de valor, hierarquia, texto |
| [12-benchmark-referencias.md](12-benchmark-referencias.md) | portfólios de referência e fontes oficiais |
| [13-cv-i18n-executados.md](13-cv-i18n-executados.md) | PDFs e idiomas, com evidência executada |
| [14-verificacao-dos-achados.md](14-verificacao-dos-achados.md) | status de cada Crítico/Alto contra o código |
| [15-achados-novos.md](15-achados-novos.md) | MED, VER, I18N, CVX, PRD, com correção proposta |
| [16-seguranca-resumo.md](16-seguranca-resumo.md) | resumo de segurança (detalhe técnico só local) |
| `_raw/` | relatórios brutos dos 4 auditores (fonte do catálogo) |

**Rodada 2 (2026-12-29):** o site foi executado em produção (Lighthouse, axe, Playwright) e os Crítico/Alto foram reverificados no código. **Nenhuma correção foi aplicada**: tudo é mapeamento e proposta. Restam como limite INP/CWV de campo, leitor de tela real e dispositivos físicos (ver `08`).

Prefixos de ID: `HOME` home v2.2 · `PAG` páginas internas · `LEG` legado/chat/assets/SEO · `ADM` painel admin · `CV` PDFs de currículo.
