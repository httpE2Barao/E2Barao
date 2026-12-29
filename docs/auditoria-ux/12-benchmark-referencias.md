# 12 · Benchmark de UX: portfólios de referência e boas práticas oficiais

> **Correção da rodada de medição (ver `10`):** a recomendação 2 afirma que "o LCP é o texto, não o canvas". No site real, o elemento do LCP medido é **a logo do cabeçalho**, que só é requisitada depois da hidratação. A conclusão (HTML do hero independente da cena 3D, sem `lazy` no elemento do LCP) continua válida.
> **Ressalva do pesquisador:** não há pesquisa primária recente sobre o que recrutadores avaliam em portfólios; os dados encontrados são de 2021 ou opinião de blog. Números de pesquisas citados em resumos de busca que não constam no artigo original foram descartados.



**Data da pesquisa:** 2026-12-29
**Site de referência:** https://e2-barao.vercel.app (home /v2.2: hero com cena 3D Spline e chat com IA que fala, faixa de tecnologias em marquee, carrossel espiral de projetos, páginas de projetos, experiência, 7 visualizações 3D, contato, CV em PDF)
**Público:** recrutadores técnicos e clientes pequenos/médios

## Como ler este documento

- Cada afirmação traz a URL de origem e, quando a página informa, a data de última atualização.
- **Verificado** = lido diretamente na página (WebFetch). **Via busca** = aparece só no resumo de busca, sem leitura da página original.
- **Sem fonte** = não encontrei fonte confiável. Não há número inventado.
- **Limitação:** não auditei o site ao vivo nesta pesquisa. As recomendações da seção 4 partem das funcionalidades que você descreveu, não de medição do site.

---

## 1. Portfólios de referência

Escolhi exemplos equilibrados entre criativos (3D/motion) e objetivos (conversão). Os três primeiros foram lidos diretamente. Os demais aparecem apenas em listagens de busca e estão marcados como tal.

| # | Portfólio (URL) | Tipo | O que faz bem | Risco / o que falta | Status da fonte |
|---|---|---|---|---|---|
| 1 | Brittany Chiang — https://brittanychiang.com | Objetivo | Hero com nome + cargo + subtítulo claro ("Frontend Engineer" / "I build accessible, pixel-perfect experiences for the web."). Link "Skip to Content". Prova social com empregadores, clientes e métricas de projeto ("100k+ Installs", "6k+ stars and 3k+ forks"). Link direto para o currículo em PDF ("View Full Résumé", /resume.pdf). | Não há CTA de contato visível (sem formulário, e-mail ou botão "Contact"). Não mostra tratamento de `prefers-reduced-motion` nem fallback sem JS. | **Verificado** (https://brittanychiang.com/, leitura direta) |
| 2 | Bruno Simon — https://bruno-simon.com | Criativo (3D) | Experiência 3D completa com instruções de controle separadas por teclado, toque e gamepad ("WASD or ARROWS", "One finger", "Two fingers"). Texto de apresentação em painel ("This is my portfolio"). Prova de que 3D pode ser o próprio portfólio. | Interface principal é 3D; não há alternativa textual ao mundo 3D. Contato só via Discord, sem e-mail. Imagens com `alt` vazio. Para recrutador com pouco tempo, a informação não está na primeira tela. | **Verificado** (https://bruno-simon.com/, leitura direta). Premiação: Awwwards "Bruno's Portfolio" (Site of the Month, jan/2026) — **via busca** (https://www.awwwards.com/sites/brunos-portfolio) |
| 3 | Lee Robinson — https://leerob.com | Objetivo / minimalista | Estrutura simples, texto direto, histórico de empregadores na bio (SpaceX, Cursor, Vercel). Baixo peso de página, presumivelmente. | Sem CTA (nenhum botão ou convite), sem prova social visual, sem contato. Ótimo para leitura, fraco para conversão. Redireciona de leerob.io para leerob.com (307). | **Verificado** (https://leerob.com/) |
| 4 | UltraGrid portfolio (case de Spline + Blender) — https://tympanus.net/codrops/2026/09/30/ultragrid-portfolio/ | Criativo (3D) — case técnico | Dados de performance públicos: export Spline de 1,84 MB, score de carregamento 79/100, 277 objetos (172 clones), 70.223 polígonos. Texturas em WebP redimensionadas (2048/1024/512 px). Cena carregada só depois do loader da home. Autor admite o custo: "The tradeoff was worth it for this project." | O artigo não trata de mobile, `prefers-reduced-motion` nem imagem estática de fallback. Autor reconhece que, se performance fosse prioridade, escolheria Three.js. | **Verificado** (leitura direta) |
| 5 | Bruno's Portfolio (Awwwards Site of the Month) | Criativo | Premiação de referência para motion/3D. | Premiação não garante conversão. | **Via busca** (https://www.awwwards.com/sites/brunos-portfolio) |
| 6 | Artem Shcherban Portfolio (Awwwards Site of the Day, abr/2026) | Criativo | Premiado na listagem de Awwwards. | Não abri a página. | **Via busca** (listagem de https://www.awwwards.com/websites/website_category_portfolio/) |
| 7 | Pacôme Pertant Portfolio (Awwwards Portfolio Honors) | Criativo | Premiado na listagem de categoria de portfólio. | Não abri a página. | **Via busca** (https://www.awwwards.com/websites/winner_category_portfolio/) |
| 8 | BilloDesign (Webflow) — https://webflow.com/made-in-webflow/website/billodesign | Criativo + objetivo | Orbe 3D em Spline que reage ao cursor, com personalidade visual. | Não abri a página; citação via busca. | **Via busca** |

**Observação de síntese:** os exemplos de referência mais próximos do seu caso são o **Brittany Chiang** (estrutura objetiva e prova social) e o **UltraGrid** (dados públicos de performance de uma cena Spline). O **Bruno Simon** mostra o limite de depender do 3D como única interface.

---

## 2. O que recrutadores avaliam (evidência)

| Afirmação | Fonte (URL) | Data | Status |
|---|---|---|---|
| Uma pesquisa com 60+ gestores de contratação (Profy.dev) relata que a maioria olha o site do candidato, mas que o efeito na chance de contratação é ambíguo; a resposta mais comum foi "It depends." | https://dev.to/profydev/this-survey-among-60-hiring-managers-reveals-don-t-waste-your-time-on-a-react-portfolio-website-17ge | publicado 2021-08-06; atualizado 2021-08-08 | **Verificado.** Amostra pequena, sem datas de coleta, sem percentuais exatos no texto. |
| "93% olhariam o site" e "51% disseram que as chances não cairiam sem um site" | (mesma URL acima) | — | **Não confirmado.** Os percentuais apareceram num resumo de busca, mas **não estão no artigo**. Não uso esses números. |
| Recrutadores leem portfólios rapidamente, em meio a muitos candidatos | https://uxbooth.com/?p=45735 | sem data | **Via busca** (texto do resumo; não abri a página). |
| Tempo de leitura de portfólio "em segundos" ("rejected in 7 seconds") | https://dev.to/zansuken/most-developer-portfolios-get-rejected-in-7-seconds-heres-what-i-learned-fixing-mine-280p | sem data | **Sem fonte.** Só o título foi visto; o número não foi verificado. |
| Recrutadores valorizam código limpo, impacto mensurável, narrativa de projeto | https://blog.scale.jobs/portfolio-content-for-tech-jobs-what-recruiters-want | sem data | **Via busca.** Blog de vendedor, sem metodologia. |
| "80% dos melhores empregadores querem código bem documentado" | (citado em artigo de carreira, sem fonte primária) | — | **Sem fonte.** Não uso. |
| NN/g sobre portfólio e recrutadores | https://www.nngroup.com/videos/7-portfolio-mistakes/ | sem data | **Sem fonte de pesquisa.** Só o título foi visto; a NN/g não tem estudo localizado sobre portfólio de dev. Não uso. |
| Estatísticas de portfólio (ex.: "72% dos revisores preferem site") | (post de LinkedIn e blogs de vendedores) | — | **Sem fonte.** Não uso. |

**Conclusão honesta:** não encontrei pesquisa primária e recente, com metodologia aberta, sobre o que recrutadores técnicos avaliam em portfólio. As orientações de conteúdo vêm de blogs de carreira. Por isso, as recomendações da seção 4 se apoiam mais em normas de acessibilidade e performance (seção 3) do que nessas opiniões.

---

## 3. Referências oficiais de boas práticas

### 3.1 Core Web Vitals (web.dev)

| Métrica | Bom | Ruim | Fonte | Data | Status |
|---|---|---|---|---|---|
| LCP | ≤ 2.500 ms | > 4.000 ms | https://web.dev/articles/defining-core-web-vitals-thresholds | metodologia: atualizada 2025-05-07 | **Via busca** (resumo da página, não lida na íntegra) |
| INP | ≤ 200 ms | > 500 ms | (mesma URL) | (mesma) | **Via busca** |
| CLS | ≤ 0,1 | > 0,25 | (mesma URL) | (mesma) | **Via busca** |
| Medição: 75º percentil das visitas | — | — | https://web.dev/vitals/ | — | **Via busca** |

**LCP, otimização (verificado):** https://web.dev/articles/optimize-lcp (atualizado 2025-03-31):
- Não usar `loading="lazy"` na imagem LCP ("will always lead to unnecessary resource load delay").
- `fetchpriority="high"` em apenas uma ou duas imagens; `fetchpriority="low"` em slides ocultos de carrossel.
- Fontes de texto: pré-carregar a fonte se ela for o LCP e usar `font-display` diferente de `auto` ou `block`.
- Imagem de fundo em CSS não é descoberta pelo HTML; pré-carregar.

**LCP e lazy loading (verificado):** https://web.dev/articles/lcp-lazy-loading (sem data): imagens do viewport inicial não devem ser lazy loaded.

**Vídeo/hero 3D:** a página de vídeo do web.dev não foi lida nesta pesquisa. O caso UltraGrid (seção 1) é a única fonte lida sobre peso de cena 3D, e não é norma oficial.

### 3.2 Acessibilidade e movimento (W3C / WAI)

| Critério / padrão | Fonte | Data | Status |
|---|---|---|---|
| WCAG 2.2 — SC 2.2.2 Pause, Stop, Hide (A): conteúdo em movimento que começa sozinho, dura > 5 s e aparece junto de outros conteúdos precisa de controle de pausa/parada. Um controle único para a página é a recomendação. | https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html | atualizado 2026-11-16 | **Verificado** |
| WCAG 2.2 — SC 2.3.3 Animation from Interactions (AAA): animação disparada por interação deve poder ser desligada, exceto se essencial. | https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html | atualizado 2025-09-16 | **Verificado** |
| APG — Carousel: carrossel com rotação automática precisa de botão para parar/reiniciar; para ao receber foco de teclado; para com o mouse sobre ele; não reinicia sozinho após foco; container com `aria-roledescription="carousel"`; controles como `button` nativo. | https://www.w3.org/WAI/ARIA/apg/patterns/carousel/ | © 2026 (sem data de modificação) | **Verificado** |
| `prefers-reduced-motion`: detecta a preferência do sistema ("reduce"); a recomendação é remover, reduzir ou substituir o movimento. Baseline "widely available" desde jan/2020. | https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion | modificado 2026-12-10 | **Verificado** |

### 3.3 Next.js (metadata, sitemap, robots, imagens)

| Tema | Fonte | Data | Status |
|---|---|---|---|
| Convenções de arquivo: `sitemap.xml`, `robots.txt`, `opengraph-image`, `twitter-image`, `favicon`, `manifest.json`. Metadados de arquivo são cacheados por padrão; se houver `proxy.ts`, excluir esses arquivos do matcher. | https://nextjs.org/docs/app/api-reference/file-conventions/metadata | atualizado 2026-11-07 | **Verificado** |
| Precedência: `openGraph.images` na página sobrepõe `opengraph-image` no mesmo segmento. | https://nextjs.org/docs/app/api-reference/file-conventions/metadata/opengraph-image | atualizado 2026-11-12 | **Verificado** |
| Imagem OG de 1200×630 (exemplo oficial); limite de 8 MB (OG) e 5 MB (Twitter); arquivo `opengraph-image.alt.txt` para texto alternativo. | (mesma URL) | (mesma) | **Verificado** |
| Imagens: não lazy-load do LCP; Next.js `Image` e `next/font` | https://nextjs.org/docs/app/getting-started/metadata-and-og-images | — | **Via busca** (página de imagens e fontes não lida na íntegra). |

### 3.4 Compartilhamento e aparência em buscas (Google / Open Graph)

| Afirmação | Fonte | Status |
|---|---|---|
| Google diz que snippets são criados principalmente a partir do conteúdo da página e que `<meta name="description">` pode ser usada quando descreve melhor a página. Recomenda descrição única por página. | https://developers.google.com/search/docs/appearance/snippet | **Verificado** (sem data). |
| A página de snippets **não trata** de Open Graph nem de prévias de link. | (mesma URL) | **Verificado.** Não atribuo a Google nenhuma orientação sobre OG. |
| Tags Open Graph (og:title, og:description, og:image, og:url, og:type) definem a prévia em redes sociais; Twitter Card é extensão do OGP. | https://web.dev/articles/social-discovery | **Verificado** (sem data). Não informa tamanho recomendado da imagem. |
| Sem tags OG, o crawler do Facebook usa heurística para título, descrição e imagem. | https://developers.facebook.com/documentation/sharing/webmasters | **Via busca.** |

---

## 4. Síntese: 15 recomendações para o site

Cada recomendação traz a referência que a sustenta e o ganho esperado. Onde a justificativa é só observação de exemplos, eu marco isso.

| # | Recomendação | Referência | Ganho esperado (recrutador / cliente) |
|---|---|---|---|
| 1 | **Colocar um CTA de contato visível no hero e repeti-lo no rodapé** (e-mail ou formulário, além do chat). O chat com IA não deve ser o único caminho. | Observação dos exemplos 1 e 3 (sem CTA). Sem fonte externa de conversão. | Cliente que quer contratar não precisa conversar com o bot para achar o contato. |
| 2 | **Garantir que o hero tenha texto em HTML** (nome, cargo, uma frase de valor) que apareça antes e independente da cena 3D. O texto é o LCP, não o canvas. | web.dev optimize-lcp (2025-03-31): LCP precisa ser descoberto cedo; não lazy-load. | LCP mais cedo; recrutador vê o cargo em segundos, mesmo com 3D pesado. |
| 3 | **Adiar o carregamento da cena Spline até depois do primeiro paint** (ou do idle), com um poster estático como primeira imagem. | Codrops UltraGrid (2026-09-30): carregar a cena só após o loader da home. | Menos JS no caminho crítico; melhora LCP e INP em celulares. |
| 4 | **Definir orçamento de peso para a cena 3D** (ex.: export ≤ 2 MB, texturas WebP ≤ 2048 px). Medir o score de carregamento antes de publicar. | Codrops UltraGrid: 1,84 MB, score 79/100, "still flagged as needing further optimization". | Evita que o hero fique lento em conexão móvel. |
| 5 | **Fallback 3D: imagem estática e texto quando WebGL falhar, quando o dispositivo for fraco ou quando `prefers-reduced-motion` estiver ativo.** | MDN prefers-reduced-motion (2026-12-10): remover ou substituir movimento. O UltraGrid não discute fallback (lacuna). | Quem não consegue rodar 3D ainda vê o conteúdo; não perde o recrutador. |
| 6 | **Respeitar `prefers-reduced-motion` em todo movimento não essencial**: marquee de tecnologias, carrossel espiral, rotação do 3D e transições. | MDN (2026-12-10); WCAG 2.3.3 AAA (2025-09-16). | Menos desconforto vestibular; sinal de qualidade técnica para quem avalia acessibilidade. |
| 7 | **Dar controle de pausa/parada ao marquee e ao carrossel**, e parar a rotação ao receber foco ou hover. | WCAG 2.2.2 (2026-11-16); APG carousel (2026). | Atende requisito de nível A; evita perder o projeto que o usuário está lendo. |
| 8 | **Tornar o carrossel espiral operável por teclado**: botões nativos anterior/próximo, `aria-roledescription="carousel"`, `aria-label` com título e slides com `aria-live` desligado durante a rotação. | APG carousel (2026); web.dev optimize-lcp (`fetchpriority="low"` em slides ocultos). | Recrutador que navega por teclado consegue ver todos os projetos. |
| 9 | **Chat com IA que fala: nunca tocar áudio sem ação do usuário.** Mostrar botão "ativar voz" e manter o texto como padrão. | WCAG 2.2.2 (áudio que começa sozinho e dura > 5 s). Referência de áudio (1.4.2) não foi lida nesta pesquisa. | Evita susto em ambiente de trabalho; cliente pode ler sem som. |
| 10 | **Metadados por página** (title, description únicos) e `metadata` do Next.js em cada rota de projeto. | Next.js metadata (2026-11-07); Google snippet (descrição única por página). | Título e descrição claros nos resultados de busca e no compartilhamento. |
| 11 | **Imagem OG 1200×630 por página, com `opengraph-image.alt.txt`**, e tags Twitter Card. Testar a prévia no LinkedIn e no WhatsApp. | Next.js opengraph-image (2026-11-12); web.dev social-discovery. | Link compartilhado no LinkedIn mostra o projeto, não um card genérico. |
| 12 | **`sitemap.ts` e `robots.ts` no Next.js**, com cache verificado. Se usar `proxy.ts`, excluir os arquivos de metadado do matcher. | Next.js metadata files (2026-11-07). | Indexação completa das páginas de projeto; sem bloqueio acidental de OG. |
| 13 | **Botão "Baixar CV (PDF)" visível no hero e no contato**, com link direto para o arquivo (como o `/resume.pdf` do Brittany Chiang). | Observação do exemplo 1 (verificado). Sem fonte externa de efeito na contratação. | Recrutador encontra o CV sem procurar; reduz cliques. |
| 14 | **Prova social com números verificáveis** (ex.: métricas de projeto com link para o repositório), no lugar de adjetivos. | Observação do exemplo 1 ("100k+ Installs", "6k+ stars"). Sem fonte externa. | Dá credibilidade técnica ao recrutador em poucos segundos. |
| 15 | **Medir Core Web Vitals de usuários reais no painel da Vercel ou CrUX, não só no Lighthouse**, com alvos LCP ≤ 2,5 s, INP ≤ 200 ms, CLS ≤ 0,1 (75º percentil). | web.dev defining-core-web-vitals-thresholds (metodologia 2025-05-07); web.dev vitals. | Revela problemas em celular real, onde o 3D costuma pesar. |

---

## 5. Lacunas e o que não consegui confirmar

- **Não há pesquisa primária recente** sobre o que recrutadores técnicos avaliam em portfólio. Os dados úteis são de 2021 (Profy, amostra de 60+) ou são opinião de blog.
- **Números rejeitados:** "93%" e "51%" (Profy) não aparecem no artigo original. Também rejeitei "7 segundos", "72%" e "80%" por falta de fonte primária.
- **Não li:** WCAG 1.4.2 (áudio), a página de vídeo do web.dev, a página de imagens/fontes do Next.js e o site Awwwards dos prêmios 5–8. Essas fontes aparecem só como resumo de busca ou não foram abertas.
- **Não auditei** o site e2-barao.vercel.app ao vivo nesta pesquisa. Para medir de fato a recomendação 2 a 5, é preciso rodar Lighthouse e o painel de Core Web Vitals.

## 6. Lista de URLs consultadas (lidas diretamente)

- https://brittanychiang.com/
- https://bruno-simon.com/
- https://leerob.com/ (redirect de https://leerob.io)
- https://tympanus.net/codrops/2026/09/30/ultragrid-portfolio/
- https://dev.to/profydev/this-survey-among-60-hiring-managers-reveals-don-t-waste-your-time-on-a-react-portfolio-website-17ge
- https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html
- https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html
- https://www.w3.org/WAI/ARIA/apg/patterns/carousel/
- https://web.dev/articles/optimize-lcp
- https://web.dev/articles/lcp-lazy-loading
- https://web.dev/articles/social-discovery
- https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion
- https://developers.google.com/search/docs/appearance/snippet
- https://nextjs.org/docs/app/api-reference/file-conventions/metadata
- https://nextjs.org/docs/app/api-reference/file-conventions/metadata/opengraph-image
