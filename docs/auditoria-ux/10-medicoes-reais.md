# 10 · Medições reais em produção (2026-12-29)

Esta rodada **executou** o site publicado (`https://e2-barao.vercel.app`) em navegador real. Ferramentas: Chrome DevTools (Lighthouse e trace de desempenho), Playwright + axe-core 4.x (WCAG 2.0/2.1/2.2 A e AA), `curl`. O admin foi visitado em **modo somente leitura**: um script bloqueava qualquer requisição que não fosse `GET` e as rotas `migrate*`/`seed`. Nada foi alterado em produção.

Capturas, relatórios do Lighthouse e o trace ficam no disco local (`docs/auditoria-ux/evidencias/`, fora do git, por conterem dados do admin). Os números abaixo são o que importa.

## 1. Resumo do que mudou em relação à auditoria por leitura de código

| Item | Antes (estimativa) | Agora (medido) |
|---|---|---|
| Lighthouse mobile da home | — | **Acessibilidade 87 · Boas práticas 96 · SEO 100** (Agentic Browsing 50) |
| Causa do LCP | "hero Spline pesado" | **o elemento do LCP é a logo do cabeçalho** (`icon-logo.png`), pedida só aos **2.187 ms** |
| `return null` até montar (HOME-011) | "tela em branco no SSR" | confirmado e **quantificado**: 2.020 ms de *load delay* dentro de um LCP de 2.457 ms |
| `prefers-reduced-motion` | "não existe" | confirmado: com `reduce`, **as 5 animações infinitas continuam rodando** |
| WebGL indisponível | "pode quebrar" | **a home inteira cai na tela de erro do Next.js** ("This page couldn't load") |
| Peso da home | "223 MB de assets" | a home e `/projects` baixam **de ~86 MB a ~250 MB de vídeo** já no carregamento (ver §5) |
| SEO | "faltam metadados" | `title`/`description` existem (Lighthouse 100), mas **o título é idêntico em todas as rotas**, não há `og:*`, `sitemap.xml` nem `robots.txt` (404) |
| Abrir o CV builder no admin | "edições mudam o CV padrão" | **só abrir a página dispara `POST /api/admin/cv/save`** (barrado pelo meu bloqueio de leitura) |

O que a medição **desmentiu ou relativizou**: a nota de SEO do Lighthouse é 100 (o catálogo sugeria falhas maiores), a home não estoura largura em nenhum viewport (0 overflow horizontal em 30 combinações rota × largura) e o CLS é 0,00. A performance de LCP no celular com rede Fast 4G e CPU 4× mais lenta é **limítrofe (2,46 s)**, não crítica.

## 2. Core Web Vitals (home `/v2.2`, mobile 390×844, Fast 4G, CPU 4×, cache limpo)

| Métrica | Valor | Limite "bom" (web.dev, p75) | Situação |
|---|---|---|---|
| LCP | **2.457 ms** | ≤ 2.500 ms | no limite |
| — TTFB | 167 ms | | ok |
| — Load delay | **2.020 ms** | | 82% do LCP é espera para a imagem ser descoberta |
| — Load duration | 187 ms | | ok |
| — Render delay | 82 ms | | ok |
| CLS | 0,00 | ≤ 0,1 | ótimo |
| INP | não medido (exige interação real) | ≤ 200 ms | a medir no campo |

**Diagnóstico do LCP** (`LCPDiscovery`): a logo é uma `<img>` em `/_next/image?url=/images/icon-logo.png`, com prioridade inicial *Low* e **sem `fetchpriority=high`**, **não presente no HTML inicial** (falha nas 3 verificações). Ela só entra na rede depois da hidratação, porque `client-layout.tsx:26` devolve `null` até o `useEffect` rodar. **Correção proposta:** remover o `return null` (SSR real) e marcar a logo com `priority`. Isso deve derrubar o LCP para a faixa de ~600–900 ms nesse perfil. O benchmark sugeriu que "o LCP é o texto"; a medição mostrou que é a logo.

Não há dados de campo (CrUX) para o domínio; recomenda-se ligar o Vercel Speed Insights.

## 3. Lighthouse mobile — `/v2.2`

| Categoria | Nota |
|---|---|
| Acessibilidade | 87 |
| Boas práticas | 96 |
| SEO | 100 |

Falhas: `errors-in-console` (404 em recursos), `aria-input-field-name` (1), `button-name` (1), `color-contrast` (**8 elementos**, de 1,24:1 a 2,84:1), e na categoria agente, árvore de acessibilidade mal formada.

Contrastes medidos pelo axe (esperado ≥ 4,5:1, ou ≥ 3:1 para texto grande): `text-black/30` sobre branco = **2,09:1** (rodapé, "Stack tecnológico", "Click to explore", subtítulo do hero); `text-black/40` = **2,84:1**; o numeral decorativo "01" do carrossel = **1,24:1**.

## 4. axe-core — todas as rotas públicas (WCAG 2.0 A/AA, 2.1 A/AA, 2.2 AA)

| Rota | 390 px | 1440 px |
|---|---|---|
| `/v2.2` | nome do campo ARIA (1), **botão sem nome (crítico)**, contraste (8) | idem + `listitem` (4) |
| `/projects` | nome do campo ARIA (1), contraste (6) | + contraste (8), `listitem` (4) |
| `/experiences` | nome do campo ARIA (1), contraste (11) | contraste (10), `listitem` (4) |
| `/contacts` | nome do campo ARIA (1), contraste (**13**) | contraste (10), `listitem` (4) |
| `/tecs` | nome do campo ARIA (1), contraste (10) | contraste (10), `listitem` (4) |
| `/cv` | nome do campo ARIA (1) | + `listitem` (4) |

Padrões repetidos em **todas** as rotas: o seletor de idioma (`MuiSelect`, `role=combobox`) **não tem nome acessível**; e há 4 itens `<li>` fora de `<ul>/<ol>` no desktop.

## 5. Peso, rede e recursos quebrados

Medido com Playwright (390×844 e 1440×900, cache limpo):

| Página | Requisições | Vídeo transferido* | Observação |
|---|---|---|---|
| `/v2.2` | 62 | ~86 MB (`fetch`) + ~165 MB (`media`) | o carregamento já puxa `project_thiago-battista.mp4` (**35 MB**) e `project_gabinete-digital.mp4` (**21 MB**) |
| `/projects` | 66–67 | idem | idem |
| `/tecs` | 53 | 0 | 1,2 MB (`rain-nobg.png`) |

\* O `content-length` soma duas vezes o mesmo arquivo quando ele é buscado por `fetch` e depois reaproveitado pelo elemento `<video>`. Leia como **no mínimo ~86 MB e no máximo ~250 MB**. Em qualquer caso é inaceitável para dados móveis: os vídeos dos projetos são baixados por inteiro no carregamento, mesmo parados (`autoplay=false`, `loop=true`).

**Recursos que retornam 404 em produção** (medidos; vão para o console e quebram a mídia):

- `/images/project_janine-mathias.mp4`, `project_patio-monitoramento.mp4`, `project_serenatto-cafe.mp4`, `project_typing-challenge.mp4`, `project_stopwatch.mp4`, `project_moni-bank.mp4`, `project_cadastro-inteligente.mp4`, `project_space-tourism.mp4` (8 vídeos de projeto referenciados e inexistentes);
- em `/tecs`: `img-neon.png`, `img-tanstack.png`, `img-zustand.png`, `img-bcrypt.png`, `img-2fa.png`, `img-pix.png`, `img-lalamove.png`, `img-react-leaflet.png` (ícones de tecnologia ausentes: cards sem imagem).

**Correção proposta:** (1) vídeos com `preload="none"` e `poster`, carregados só na viewport e só o vídeo do card ativo; (2) re-exportar para H.264/AV1 ≤ 3 MB e hospedar em Blob/CDN; (3) remover as referências sem arquivo ou subir os arquivos; (4) teste de CI que varre os caminhos de mídia dos dados.

## 6. Layout e responsividade (6 rotas × 5 larguras: 320, 390, 768, 1440, 2560)

| Medida | Resultado |
|---|---|
| Rolagem horizontal | **nenhuma** em 30 combinações |
| `font-size` raiz | **12,8 px** (≤ 640 px, regra 80%) · 16 px (768) · **24 px** (1440, regra 150%) · **27,2 px** (2560, regra 170%) |
| Menor fonte visível | **8,96 px** na home (mobile) e 8 px (768–2560); 9,6 px nas internas (mobile) |
| Alvos clicáveis < 24 × 24 px | **11** na home (320/390), 9 nas internas (mobile), 0–2 em ≥ 768 |
| `<h1>` | 1 por página **após hidratação**; **0 em `/cv`** (todas as larguras) e **0 em `/projects` a 320 e 390 px** no momento da captura (spinner ativo) |
| `<title>` | **idêntico em todas as rotas**: "Elias - Dev. Web" (WCAG 2.4.2) |
| `<html lang>` | **`pt-br` em todas**, mesmo com a interface em inglês |

O escalonamento da raiz multiplica por 1,5 (em 1440 px) e por 1,7 (em 2560 px) tudo o que está em `rem`, enquanto o que está em `px` não muda; isso desproporciona o layout. Vale substituir por escala fluida (`clamp`) como em `07`.

## 7. Teclado (Tab × 45, desktop)

| Rota | Paradas | Elementos distintos | Sem indicador de foco visível | Skip link |
|---|---|---|---|---|
| `/v2.2` | 44 | 21 | 2 | **não** |
| `/projects` | 43 | 15 | 3 | **não** |
| `/contacts` | 44 | 23 | 2 | **não** |

O primeiro foco cai no menu do cabeçalho (`Projects`, `Experiences`, `Hard-skills`, `Contacts`). O cabeçalho é percorrido por completo em toda página, sem atalho. (A repetição de elementos indica que o foco dá a volta na página dentro das 45 teclas; não é, por si, uma armadilha.)

## 8. Movimento e preferências do usuário

| Condição | Animações ativas | Infinitas | Vídeos |
|---|---|---|---|
| `prefers-reduced-motion: no-preference` | 5 | 5 | 5 `<video>` em `loop`, pausados |
| `prefers-reduced-motion: reduce` | **5** | **5** | idem |

Ou seja, a preferência do sistema **não tem nenhum efeito**. Falha WCAG 2.3.3 (AAA) e 2.2.2 (A) para o conteúdo que se move sozinho por mais de 5 s.

## 9. Falha de WebGL (`--disable-webgl`, `--disable-3d-apis`)

| Rota | Resultado |
|---|---|
| `/v2.2` | `THREE.WebGLRenderer: Error creating WebGL context` não tratado → **o Next.js mostra "This page couldn't load / Reload / Back"** (em inglês, sem conteúdo do portfólio). Texto útil visível: 70 caracteres |
| `/tecs` | renderiza normalmente (7.273 caracteres, 0 canvas) |

**Correção proposta:** *Error Boundary* em volta do hero 3D com um *fallback* estático (poster + nome + CTA), detecção prévia de WebGL (`canvas.getContext`) e `prefers-reduced-motion` como razão adicional para não montar o 3D. Quem abre o site em um navegador corporativo ou celular fraco hoje vê um erro no lugar do portfólio.

## 10. Segurança de cabeçalhos e SEO técnico (via `curl`)

| Item | Resultado |
|---|---|
| `Strict-Transport-Security` | presente (63072000; preload) |
| `Content-Security-Policy`, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy` | **ausentes** na resposta HTML |
| `<meta property="og:*">` | **nenhuma** |
| `/sitemap.xml`, `/robots.txt` | **404** |
| HTML inicial da home | 12 KB, **0 `<h1>`, 0 `<p>`**: o conteúdo só existe depois do JavaScript |
| `/api/admin/skills`, `/api/admin/projects` (GET, sem credencial) | **200** com 27 KB e 50 KB de dados |

## 11. Painel admin em produção (somente leitura, 8 telas × 2 larguras)

Acesso: Basic Auth (as páginas dão 401 sem credencial). Todas as 16 telas carregaram (200).

| Tela | Botões | Campos sem rótulo | axe (1440 px) | Observação |
|---|---|---|---|---|
| Dashboard | 1 | 0 | contraste (1) | duas `<h1>` |
| Projetos | 31 | 0 | contraste (**43**) | **spinner permanente** na seção de imagens (confirma ADM-003); botões "Excluir" sem confirmação visível |
| Experiência | 20 | 0 | contraste (10) | |
| Formação | 16 | 0 | contraste (8) | |
| Skills | **248** | 0 | contraste (**280**) | 248 botões, "Excluir" por item |
| Contato | 5 | 0 | contraste (5) | |
| Conteúdo | 11 | **3 de 3** | **`label` crítico (3)**, contraste (5) | campos de texto longo sem rótulo |
| **CV builder** | 27 | **36 de 67** | **`label` crítico (22)**, **`select-name` crítico (5)**, contraste (**111**) | `h1` ×3; dispara `POST /api/admin/cv/save` ao abrir |

No celular (390 px): **1 botão sem nome em todas as telas** (o menu do admin), 19 alvos pequenos no CV builder (`target-size`) e o mesmo conjunto de rótulos ausentes.

**Achado novo de maior impacto no admin:** abrir `/admin/v2/cv-builder` faz o front enviar **duas** requisições `POST /api/admin/cv/save` sem nenhuma ação do usuário. Na minha sessão elas foram barradas. Numa sessão normal elas gravam no banco e no disco (ver ADM-006/007/023). **Correção proposta:** salvar só por ação explícita ("Salvar como padrão"); GET sem efeito colateral; registrar o histórico só quando o PDF é gerado.

## 12. O que esta rodada ainda NÃO cobre

- INP e CWV de campo (sem tráfego/CrUX); leitor de tela real (NVDA/VoiceOver); dispositivos físicos; contraste em tema escuro de cada componente (a bateria usou o tema inicial).
- Testes de escrita no admin e nas APIs: **intencionalmente não executados** (produção).
- Qualidade final dos PDFs recém-gerados: ver `13`.
