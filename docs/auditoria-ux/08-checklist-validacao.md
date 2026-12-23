# 08 · Checklist de validação (o que a leitura de código não prova)

A auditoria foi feita **só por leitura de código**. Este documento lista o que precisa ser confirmado no navegador e como transformar isso em teste de regressão. Rode antes de começar a Onda 1 (linha de base) e depois de cada onda.

## 1. Linha de base automática (30 min)

| Ferramenta | Comando / como | Rotas | Meta |
|---|---|---|---|
| **axe-core** (`@axe-core/playwright`) | `npx playwright test a11y.spec.ts` | `/v2.2`, `/projects`, `/experiences`, `/contacts`, `/tecs`, `/cv`, `/admin/v2/dashboard` (logado), nos temas claro e escuro, em `pt` e `en` | 0 violações `serious`/`critical` |
| **Lighthouse** (mobile, 4G lento) | `npx lighthouse <url> --preset=perf --form-factor=mobile` ou Lighthouse CI | mesmas rotas | Perf ≥ 90 · A11y ≥ 95 · Best Practices ≥ 95 · SEO ≥ 95 |
| **Core Web Vitals** (campo, quando houver tráfego) | Vercel Speed Insights / CrUX | home | LCP ≤ 2,5 s · INP ≤ 200 ms · CLS ≤ 0,1 (p75) |
| **HTML sem JS** | `curl -s https://E2-Barao.vercel.app/v2.2 \| grep -c "<h1"` | home e páginas | ≥ 1 (hoje deve dar 0 por causa do `return null`) |
| **Cabeçalhos de segurança** | `curl -I` | todas | CSP, `X-Content-Type-Options`, `Referrer-Policy` |
| **Auth do admin** | `curl -i -X POST .../api/admin/seed` sem credencial | APIs admin | 401 |
| **Peso** | DevTools → Network (Disable cache) ou `next build` (First Load JS) | home | JS inicial < 200 kB gz; nenhuma mídia > 1 MB antes da interação |

## 2. Teste manual de teclado (20 min por rota)

Sem mouse. Marque ✅/❌.

- [ ] Primeiro `Tab` mostra um **skip link** visível.
- [ ] Todos os controles aparecem na ordem visual (logo, menu, idioma, tema, conteúdo, chat).
- [ ] **Foco sempre visível** (anel ≥ 3:1) em links, botões, campos, cards, abas.
- [ ] Cards de projeto abrem com `Enter`/`Espaço`.
- [ ] Modal: foco entra, `Tab` fica dentro, `Esc` fecha, foco volta ao card.
- [ ] Carrossel/spiral navegável por setas; "Ver todos" acessível.
- [ ] Visualizações 3D: dá para chegar às tecnologias por teclado/lista.
- [ ] Menu móvel abre/fecha por teclado; foco não vaza para o fundo.
- [ ] Formulário de contato: erro anunciado e visível; `Enter` envia; foco vai ao primeiro campo inválido.
- [ ] Admin: criar, editar, excluir (com confirmação por teclado), enviar imagem (upload por teclado), expandir categorias.

## 3. Leitor de tela (NVDA + Firefox/Chrome no Windows; VoiceOver no iOS) — 30 min

- [ ] Idioma da página é anunciado corretamente ao trocar para EN/ES/FR/ZH.
- [ ] Landmarks (`banner`, `navigation`, `main`, `contentinfo`) e lista de títulos fazem sentido.
- [ ] Botões de ícone têm nome (enviar, fechar, tema, idioma, voltar, menu).
- [ ] Respostas do chat, "Pensando…", erro/sucesso do formulário e "Salvo" do admin são anunciados.
- [ ] O áudio do robô não compete com o leitor (TTS só sob demanda).
- [ ] Imagens de projeto têm `alt` útil (não o nome do arquivo).

## 4. Movimento, áudio e preferências do sistema

- [ ] Ativar "Reduzir movimento" no SO: marquee, spiral, hero 3D, pulsos e parallax **param** ou ficam estáticos.
- [ ] Nenhum som toca sem ação explícita (testar primeiro clique, primeira tecla, primeiro toque).
- [ ] Zoom 200% e 400% (1.4.4 / 1.4.10): sem perda de conteúdo nem rolagem horizontal em 320 px.
- [ ] Texto ampliado nas configurações do navegador (fonte "grande"): layout não quebra (hoje `html` usa 80%/150%/170%).
- [ ] Modo de alto contraste do Windows e `prefers-color-scheme` respeitados.

## 5. Responsivo e dispositivos reais

Larguras: 320, 375, 768, 1024, 1440, 2560. Para cada: sem overflow horizontal; alvos ≥ 44 px (≥ 24 px mínimo AA); `dvh` e safe-area no iOS; hero e carrossel utilizáveis; timeline sem cortar cards (PAG-032).
Dispositivos: um Android de entrada (CPU limitada), um iPhone com barra dinâmica, um notebook sem GPU dedicada.

## 6. 3D / Spline / vídeo

- [ ] Desativar WebGL (`chrome://flags` ou `--disable-gpu`): página não quebra e mostra a alternativa.
- [ ] Conexão "Slow 3G": hero mostra poster/skeleton; spinner nunca é eterno; erro do `scene.splinecode` tem mensagem.
- [ ] Performance panel no mobile: FPS sustentado ≥ 30 nas views 3D; sem tarefas > 200 ms ao rolar (INP).
- [ ] Vídeos: `preload="none"`, nenhum baixa antes de entrar na tela.

## 7. i18n

- [ ] Para cada idioma (`pt`, `en`, `es`, `fr`, `zh`): nenhuma string em outro idioma visível (principalmente "Projects", "Click to explore", "View all", tooltip de tecnologia em inglês, erros do formulário).
- [ ] `<html lang>` e `hreflang` coerentes; formatos de data/telefone.
- [ ] Teste automático: todas as chaves existem nos 5 dicionários.

## 8. CV em PDF (ATS e acessibilidade)

Gerar os **5 templates × 3 idiomas** com dados longos e curtos:

```bash
pdftotext -layout cv.pdf - | head -80      # ordem de leitura
pdfinfo cv.pdf                              # Title, Author, Pages, Tagged
pdffonts cv.pdf                             # fontes embutidas
```

- [ ] Ordem: Resumo → Experiência → Formação → Habilidades (coluna única).
- [ ] Títulos em caixa alta não saem como "E X P E R I Ê N C I A".
- [ ] `Title` e `Author` preenchidos; links clicáveis (extrair anotações `/Link` com `pdfplumber` ou `qpdf`; resolve o ponto em aberto de CV-002).
- [ ] Desmarcar uma seção no admin a remove do PDF e da prévia.
- [ ] "Informações adicionais" aparece nos 5 templates.
- [ ] Texto ≥ 8 pt e contraste ≥ 4,5:1.
- [ ] Teste em ATS gratuito (ex.: Jobscan/Resume Worded) com o template cronológico.

## 9. Admin

- [ ] Sem credencial: todas as rotas `/admin/*` **e** `/api/admin/*` bloqueadas.
- [ ] Excluir projeto/skill/experiência pede confirmação com o nome e permite desfazer.
- [ ] Falha de rede ao salvar mostra erro (hoje alguns fluxos falham em silêncio: ADM-005, ADM-007).
- [ ] Upload mostra progresso e o motivo da falha; excluir imagem não apaga a de outro projeto (ADM-026).
- [ ] Trocar de aba com texto não salvo avisa (ADM-014).

## 10. Testes de regressão a adicionar ao repositório

| Teste | Ferramenta | Protege contra |
|---|---|---|
| Varredura axe nas rotas públicas e admin | Playwright + axe | regressões de a11y |
| Fluxo de teclado (Tab → Enter → Esc) em cards e modal | Playwright | HOME-001, PAG-005…PAG-007 |
| Erro visível no formulário de contato | Playwright | PAG-001 |
| Paridade de chaves i18n | Vitest/Jest | PAG-025, HOME-017 |
| `lang` do `<html>` muda com o idioma | Playwright | HOME-012 |
| HTML inicial contém `<h1>` | teste de integração com `fetch` | HOME-011 |
| `prefers-reduced-motion` (emulado) desliga animações | Playwright `emulateMedia` | HOME-014 |
| Orçamento Lighthouse (LCP, JS, A11y) | Lighthouse CI | peso e CWV |
| Extração de texto do PDF na ordem esperada | script + `pdftotext` | CV-003 |
| `401` em `/api/admin/*` sem credencial | teste de integração | LEG-002 |
