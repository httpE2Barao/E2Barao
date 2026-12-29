# 16 · Segurança e privacidade — resumo (corte "entrada")

> **Resumo intencionalmente genérico.** Este repositório é público. Os detalhes técnicos de cada item (arquivo:linha, parâmetros, caminhos de exploração, resultado da varredura de histórico) ficam em relatório **local** do dono, fora do git, até as correções serem feitas. Aqui estão a classificação, o motivo e a ação proposta, em nível de planejamento.
>
> Revisão feita por leitura de código, `npm audit` e varredura do histórico git local. Não houve teste de exploração nem requisições de escrita ao site em produção. Nenhum valor de segredo foi lido.

## 1. Resultado

| Severidade | Itens |
|---|---|
| Crítico | 2 |
| Alto | 6 |
| Médio | 11 |
| Baixo | 9 |
| **Total** | **28** |

`npm audit --omit=dev`: **18** vulnerabilidades (2 críticas, 8 altas, 8 moderadas), incluindo o próprio Next.js instalado (16.2.2), com versão corrigida disponível.

**Causa dominante:** a proteção por senha cobre só as *páginas* `/admin`; as **rotas de API não verificam credencial**. A "área administrativa" é, na prática, uma API pública de escrita.

## 2. Lista de itens (planejamento)

| ID | Sev. | Tema | Ação proposta (alto nível) | Esf. |
|---|---|---|---|---|
| SEC-001 | **Crítico** | API administrativa sem autenticação | guarda central `requireAdmin()` em todos os handlers de `/api/admin/**` + matcher do middleware cobrindo a API; criar rota pública própria para o que o site público consome | M |
| SEC-002 | **Crítico** | montagem dinâmica de SQL em atualizações do admin | lista de colunas permitidas (como já existe em uma das rotas), consultas parametrizadas | M |
| SEC-003 | Alto | migrações, seed e sincronização acessíveis sem credencial (algumas por GET) | remover as rotas de uso único; o restante só por POST protegido com confirmação | M |
| SEC-004 | Alto | upload/listagem/exclusão de arquivos sem credencial e sem validação de conteúdo | exigir credencial; tipo/tamanho/nome validados | M |
| SEC-005 | Alto | parâmetro externo repassado a uma API de terceiros que usa token do dono | validar com lista permitida / padrão estrito | P |
| SEC-006 | Alto | Next.js instalado com avisos de segurança | atualizar para a versão corrigida e rodar `npm audit fix` | P |
| SEC-007 | Alto | **dados pessoais sensíveis em PDFs públicos de repositório público** (documentos em `public/`) | retirar do repositório e do site; decidir sobre o histórico; tratar o dado como já exposto | P/M |
| SEC-008 | Alto | segredos em objetos git **locais** (não estão no GitHub) e `.gitignore` insuficiente para `.env` | ignorar `.env*`; limpar os objetos locais; **rotacionar** os segredos como precaução | M |
| SEC-009 | Médio | Basic Auth do admin com implementação frágil | comparar em tempo constante, tratar erros de decodificação, considerar sessão com cookie HttpOnly | M |
| SEC-010 | Médio | sem cabeçalhos de segurança (CSP, X-Frame-Options, nosniff, Referrer-Policy, Permissions-Policy) | `headers()` no `next.config` | P |
| SEC-011 | Médio | formulário de contato: HTML no e-mail, sem rate limit/honeypot/limite de tamanho | escapar o HTML; limites; honeypot | M |
| SEC-012 | Médio | chat: sem rate limit nem limite de entrada; logs com dados de visitantes | limites; reduzir logs | M |
| SEC-013 | Médio | tradução pública consome cota paga e devolve mensagens de erro internas | exigir credencial; mensagens genéricas | P |
| SEC-014 | Médio | TTS é um proxy aberto para serviço de terceiros | limites e/ou cache; avaliar voz do navegador | M |
| SEC-015 | Médio | geração de PDF pública, sem cache nem limite | PDF estático por idioma | P |
| SEC-016 | Médio | endpoint público de estatísticas aceita opção que amplia o alcance do token | ignorar a opção em requisições públicas | P |
| SEC-017 | Médio | salvamento de CV: validação insuficiente de nome/conteúdo do arquivo | nome gerado pelo servidor, tipo e tamanho validados | P |
| SEC-018 | Médio | **LGPD técnica:** dados de visitantes seguem para terceiros (IA, tradução, e-mail, voz) sem aviso | aviso de privacidade, consentimento para voz/IA, política e contato do titular | M |
| SEC-019 | Médio | outras dependências com avisos | `npm audit fix` | P |
| SEC-020…028 | Baixo | segredo de migração em query string; mensagens de erro internas ao cliente; rota morta; saída de LLM renderizada em Markdown; dados duplicados em `public/data`; higiene do repositório público; superfície de terceiros no front; privilégios do papel do banco; validação residual | ver relatório local | P/M |

## 3. Ordem sugerida (1 dia cobre os 2 críticos e quase todos os altos)

1. SEC-001 e SEC-003 (guarda central, remover rotas de uso único).
2. SEC-002 (lista de colunas).
3. SEC-007 e SEC-008 (PII nos PDFs; `.gitignore`; **rotacionar segredos** por precaução).
4. SEC-004, SEC-005, SEC-006.
5. Médios.

## 4. Itens que afetam a UX diretamente

- SEC-001/003/004 permitem alterar ou apagar o conteúdo que o visitante vê: um risco de reputação, além de técnico.
- SEC-011/012/014/015 podem esgotar cotas pagas, o que vira falha de serviço (o chat e o formulário param de funcionar) para o visitante real.
- SEC-018 deve virar um texto de privacidade visível ao lado do chat e do formulário (`11`, `06`).

## 5. Limites

Sem teste de exploração; SEC-002 e SEC-005 foram deduzidos pela leitura e devem ser reproduzidos em um preview **sem dados reais** antes de serem dados como fechados. Não foi possível confirmar o alvo de deploy usado para as gravações em disco (VER-004).
