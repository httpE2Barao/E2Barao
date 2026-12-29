# 13 · CV em PDF e paridade de idiomas — evidência executada

Data: 2026-12-29 · Repo: `E2Barao` (somente leitura; único arquivo escrito é este relatório, em `_local/`, local).
Scripts (fora do repo): `C:\Users\Elias TI\AppData\Local\Temp\e2b-audit\` — `i18n-check.mjs` (paridade, carrega os `.ts` reais), `i18n-check.ternaries.py` (ternários), `i18n-check.coverage.py` (cobertura fr/zh, heurística), `cv-pdf-check.py` (estrutura de PDF). Saídas: `i18n-check.result.json`, `i18n-check.ternaries.json`, `cv-pdf-check.result.json`, `txt/` (pdftotext).

Observação de escopo: `public/cv/` tem **49 PDFs** (não 30), todos `cv-pt-*.pdf`; nenhum em en/es/fr/zh. Não inspecionei `Certidao-TJPR_*.pdf` (não é CV).

---

## i18n

### Paridade de chaves (executado: `i18n-check.mjs`)

Arquivos varridos: 8 (`src/data/translations/*.ts` e `src/data/*.ts`). Folhas com os 5 idiomas: 61 (technologies) + 175 (v2-tecs) + 14 (experiences) + 8 (contacts) + 4 (projects) = **262 folhas**.

| Idioma | Chaves faltantes |
|---|---|
| pt | 0 |
| en | 0 |
| es | 0 |
| fr | 0 |
| zh | 0 |

Objetos parciais (com alguma chave de idioma mas não todas): **0**.

Exceção: `src/data/projects-data.ts` usa o par legado `ptBR`/`enUS` em **42 folhas** (`rawProjectsData[*].name/alt/abt`). Não há `es`, `fr` nem `zh` nessas folhas: faltam 42 em cada um desses três idiomas. Consumidores: `src/app/legacy/Projects/page.tsx` e `src/components/projects/*` (rotas legadas). Não verifiquei qual fallback o consumidor aplica.

Valores idênticos ao português (en/es/fr/zh == pt): 163 ocorrências, a maioria marcas e siglas legítimas (GitHub, Figma, Docker, VS Code, Adobe…). Os suspeitos de fato não traduzidos estão em I18N-004.

### Ternários por idioma nos componentes (executado: `i18n-check.ternaries.py`)

- 664 ternários com código de idioma (`language|lang === 'xx' ?`) em 36 arquivos. Excluí 4 falsos positivos (`lang === 'TypeScript'` etc.).
- Sentinela `'pt-BR'`/`'en-US'`: **19 ocorrências em 7 arquivos** (ver I18N-002).

| Arquivo | Ternários (código pt/en/es/fr/zh) | Sentinela pt-BR | Escopo |
|---|---|---|---|
| `src/app/admin/v2/cv-builder/page.tsx` | 102 | 0 | admin |
| `src/components/v2/contacts/page.tsx` | 88 (+1 `includes`) | 0 | público v2 |
| `src/components/v2/projects/page.tsx` | 36 | 0 | público v2 |
| `src/components/cv/preview/creative.tsx` | 30 | 0 | gerador CV |
| `src/components/cv/templates/creative.tsx` | 30 | 0 | gerador CV |
| `src/components/cv/templates/functional.tsx` | 30 | 0 | gerador CV |
| `src/components/cv/templates/chronological.tsx` | 28 | 0 | gerador CV |
| `src/components/cv/preview/chronological.tsx` | 28 | 0 | gerador CV |
| `src/components/v2/shared/footer.tsx` | 28 | 0 | público v2 |
| `src/components/v2/experiences/page.tsx` | 22 (+4 `\|\|`) | 0 | público v2 |
| `src/components/v2/home/projects-scroll.tsx` | 6 | **4** | órfão |
| `src/components/v2/home/projects-spiral.tsx` | 6 | **4** | público v2.1/v2.2 |
| `src/components/backgrounds/professional/professional.tsx` | 0 | **7** | rota legada |
| `src/components/tecnologies/tecs-chart.tsx` | 0 | **1** | rota legada |
| `src/components/home/box-phrase.tsx`, `box-small-layout.tsx`, `button-link.tsx` | 0 | **1 cada** | órfãos (nenhum import) |

Demais arquivos (≤ 26 ternários cada): ver `i18n-check.ternaries.json`.

Cobertura fr/zh (heurística por janela de 4 linhas, `i18n-check.coverage.py`): nas telas **públicas** v2 não há cadeia relevante sem fr/zh (ex.: `contacts/page.tsx` 0 de 10; `experiences/page.tsx` 220–235 cobre os 5). A falta de fr/zh está concentrada no admin (`cv-builder` 32 de 32 cadeias; ver I18N-007).

### Sentinelas inconsistentes: `'pt'` vs `'pt-BR'`

O seletor de idioma (`src/components/switchers/language.tsx:4`, `language-selector.tsx`, `header/language.tsx`) só produz `pt|en|es|fr|zh`. A comparação com `'pt-BR'` nunca é verdadeira para o usuário. Também não há normalização de `pt-BR` → `pt` em lugar nenhum do `src`. Dois conjuntos de convenções coexistem: `pt/en/es/fr/zh` (dicionários e a maioria dos componentes) e `pt-BR/en-US` (19 ocorrências, todas com efeito ruim). Dois códigos de idioma diferentes no mesmo app é o problema em si.

---

## PDFs (executado: `cv-pdf-check.py` com pypdf + pdftotext; `pdffonts`/`pdfinfo` não estão instalados)

| Arquivo | Págs | Title | Author | Lang | Tagged | Links /URI | Fontes | Ordem de leitura | Problemas |
|---|---|---|---|---|---|---|---|---|---|
| `cv-pt-1783636204477.pdf` | 1 | ausente | ausente | ausente | não | 5 (https, mailto, tel) | Helvetica, Helvetica-Bold (não embutidas) | Parcial: fluxo ok; no layout, PROJETOS e COMPLEMENTARES na mesma linha | cabeçalhos espaçados (`C O N TAT O`, `C O M P L E M E N TA R E S`) |
| `cv-pt-1783635963927.pdf` | 1 | ausente | ausente | ausente | não | 5 | Helvetica | Parcial (idem) | idem; 5038 chars, igual a outros |
| `cv-pt-1783635547670.pdf` | 1 | ausente | ausente | ausente | não | 5 | Helvetica | Parcial (idem) | idem; 5038 chars |
| `cv-pt-1783633408184.pdf` | 1 | ausente | ausente | ausente | não | 5 | Helvetica | Parcial | `C O M P L E M E N TA R E S   PROJETOS` na mesma linha (duas colunas) |
| `cv-pt-1783627762233.pdf` | 1 | ausente | ausente | ausente | não | 5 | Helvetica | Parcial (idem) | idem |
| `CV-EliasBarao.pdf` | 1 | ausente | ausente | ausente | não | 5 | Helvetica | Parcial (idem) | idem; mesmo tamanho de texto (5038) que um `cv-pt-*` |
| `CV-EliasBarao-tipo2.pdf` | 2 | ausente | ausente | ausente | não | 5 | Helvetica | **Sim**: HABILIDADES > PROJETOS PRINCIPAIS > IDIOMAS > DADOS COMPLEMENTARES (layout = fluxo) | sem cabeçalho espaçado; sem metadados |
| `CV-EliasBarao_legacy.pdf` | 3 | presente (não contém "CV") | ausente | **pt-br** | **sim** (StructTreeRoot) | **0** | fontes embutidas (subsets) | Não avaliável: sem cabeçalhos em caixa alta | sem links clicáveis |

Respostas diretas:
- **Texto em ordem lógica?** Sim no fluxo de conteúdo (`pdftotext -raw`: CONTATO > IDIOMAS > COMPLEMENTARES > PROJETOS > HABILIDADES). No layout visual, COMPLEMENTARES e PROJETOS saem na mesma linha, então a leitura linear por layout fica ambígua.
- **Títulos em caixa alta saem espaçados?** **Sim**, nos `cv-pt-*` e em `CV-EliasBarao.pdf` (o CV principal). Não no `tipo2` nem no legado.
- **Links clicáveis?** Sim: **5 /URI** em cada PDF novo (esquemas https, mailto, tel). O legado tem **0**. Não identifiquei quais dos 5 são o "Ver projeto" (commit bac0f34); a amostra não permite afirmar.
- **Idioma e título definidos?** Não nos PDFs novos (Lang e Title ausentes). Sim no legado (`pt-br`, Title presente).

---

## Conclusões e achados novos

| ID | Severidade | Onde | Achado | Recomendação | Esforço |
|---|---|---|---|---|---|
| **I18N-001** | **Alta** (visível) | `src/components/v2/home/projects-spiral.tsx:467-468` (e `projects-scroll.tsx:330-331`, órfão) | Título e subtítulo da seção de projetos comparam com `"pt-BR"`, mas o idioma nunca vale `pt-BR`. **Executado** com `language='pt'`: título `Projects`, subtítulo `Click to explore`. Usuário português vê a seção em inglês em `/v2.1` e `/v2.2`. | Trocar `"pt-BR"` por `"pt"` (e `"en-US"` por `"en"`) ou, melhor, usar um dicionário por idioma. | P |
| **I18N-002** | Média | `professional.tsx:7,19,23,27`; `tecs-chart.tsx:52`; órfãos `box-phrase.tsx:9`, `box-small-layout.tsx:23`, `button-link.tsx:12` | Sentinela `pt-BR` em código ligado a `/legacy/Experiences` (pt cai no índice 1 = inglês) e `/legacy/Tecs` (pt recebe série `en-US`). Três componentes são órfãos (nenhum import), com o mesmo erro. | Corrigir para `pt`; apagar os órfãos. | P |
| **I18N-003** | Média | `src/data/projects-data.ts:17-18` e 42 folhas `ptBR`/`enUS` (`rawProjectsData`) | Dados de projetos só têm 2 idiomas; a UI oferece 5. Consumidores: `legacy/Projects` e `components/projects/*`. | Migrar para `{pt,en,es,fr,zh}` (mesmo formato dos dicionários). Verificar fallback antes. | M |
| **I18N-004** | Média | `src/data/v2-tecs.ts:720` (es = pt "Wrapper React para Leaflet."), `v2-tecs.ts:799` (pt "Data Visualization", em inglês; `en` idêntico na linha 800) | Texto não traduzido: o espanhol copia o português e o português de uma categoria está em inglês. `pt` é o idioma padrão, então o erro aparece para a maioria. | Traduzir. Revisar as demais entradas `pt == en` ao mesmo tempo. | P |
| **I18N-005** | Média | `src/components/v2/experiences/page.tsx:127` | `language === "pt" ? "linhas de código" : "lines of code"`: es, fr e zh veem inglês. | Adicionar ramos es/fr/zh (ou usar dicionário). | P |
| **I18N-006** | Média | `src/components/v2/contacts/page.tsx:295` | `["pt","en","es"].includes(language) ? language : "en"`: quem escolhe fr ou zh baixa o **CV em inglês**. | Gerar CV em fr/zh, ou avisar o usuário de que o CV sai em inglês. A decisão depende do produto. | M |
| **I18N-007** | Baixa (admin) | `src/app/admin/v2/cv-builder/page.tsx` (102 ternários; `type Language` na linha 18 inclui fr/zh) | Admin em fr/zh vê textos em espanhol ou inglês (ex.: linha 608, fallback em espanhol). | Trocar ternários por dicionário. | M |
| **I18N-008** | Baixa | `src/data/translations/technologies.ts:38` (es "Código Limpo") | Espanhol deveria ser "Código limpio". | Corrigir a grafia. | P |
| **I18N-009** | Info (positivo) | `src/data/translations/*.ts`, `src/data/v2-tecs.ts` | Paridade de chaves completa: 0 faltantes nos 5 idiomas em 262 folhas; 0 objetos parciais. | Manter; adicionar `i18n-check.mjs` ao CI. | P |
| **CVX-001** | Média | `src/components/cv/templates/chronological.tsx:13`, `combination.tsx:13`, `functional.tsx:14`, `minimal.tsx:11`, `creative.tsx:13,23` | Títulos com `textTransform: "uppercase"` + `letterSpacing` saem espaçados na extração (`C O N TAT O`). Afeta ATS, busca e leitor de tela. Não identifiquei qual template gerou cada `cv-pt-*`. | Remover `letterSpacing` de títulos em caixa alta, ou escrever o texto já em maiúsculas (sem `textTransform`). Medir de novo com pdftotext. | P |
| **CVX-002** | Média | `chronological.tsx:82`, `combination.tsx:75`, `creative.tsx:88`, `functional.tsx:85`, `minimal.tsx:75` (`<Document>` sem props) | Metadados ausentes em todos os PDFs novos: Title, Author e Lang. O react-pdf 4.3.3 instalado aceita `title`, `author` e `language` no `<Document>` (confirmado na doc, Context7). | Passar `title`, `author` e `language="pt-BR"` (ou o idioma do CV) nos 5 templates. Atenção: o nome do autor vira metadado do PDF, o que é esperado para o CV do próprio titular. | P |
| **CVX-003** | Média | Todos os PDFs novos (Tagged = não, sem StructTreeRoot) | Sem estrutura de tags. O legado é tagged. Acessibilidade e extração pior. A doc consultada só menciona conformance PDF/A, não tagging; não verifiquei se há opção. | Verificar suporte a tags no react-pdf 4.x; se não houver, documentar a limitação ou gerar o PDF acessível por outro caminho. | G |
| **CVX-004** | Baixa | `cv-pt-1783633408184.pdf` e demais com duas colunas | COMPLEMENTARES e PROJETOS na mesma linha do layout; a ordem visual difere da ordem de conteúdo. | Colocar as seções em um único fluxo vertical, ou aceitar a ordem de conteúdo e revisar o layout. | M |
| **CVX-005** | Baixa | `cv-pt-*` (Helvetica não embutida) | Fontes padrão sem embutir. Acentos saem bem, mas a aparência depende do leitor. O legado embute subsets. | Usar Font.register com TTF embutido. | M |
| **CVX-006** | Baixa | `public/cv/` (49 arquivos) | Acúmulo de PDFs gerados: 49 `cv-pt-*`, vários idênticos em tamanho (5038 chars); nenhum em outro idioma. | Limpar os duplicados (com cuidado: revisar antes de apagar) e não versionar saídas geradas. | P |
| **CVX-007** | Info | `CV-EliasBarao_legacy.pdf` | Sem links clicáveis (0 /URI), apesar de ser o único com tags e Lang. | Ver se o modelo novo (5 links) substitui o legado; se não, adicionar links no legado. | P |

### Cinco conclusões principais

1. **Há um bug visível de idioma na home v2:** `projects-spiral.tsx:467-468` compara com `'pt-BR'`, e o app nunca produz esse valor. Executado: em português a seção de projetos sai como "Projects / Click to explore" (I18N-001).
2. **Paridade de chaves está limpa:** 0 chaves faltantes em pt/en/es/fr/zh em 262 folhas. O problema está nas traduções erradas e nos dados legados de 2 idiomas (`projects-data.ts`, 42 folhas), não em chaves que faltam (I18N-003/004).
3. **Títulos de seção do CV saem espaçados** (`C O N TAT O`) em `cv-pt-*` e no `CV-EliasBarao.pdf` principal: a causa provável é `uppercase` + `letterSpacing` nos templates. Prejudica ATS e leitor de tela (CVX-001).
4. **Os PDFs novos não têm metadados** (Title, Author, Lang) nem tags. Os 5 templates usam `<Document>` sem props, e o react-pdf 4.3.3 aceita essas props. Correção barata (CVX-002); tags ficam como item G (CVX-003).
5. **Links clicáveis existem nos CVs novos** (5 /URI por página: https, mailto, tel), mas não no legado (0). Quem recebe fr/zh baixa o CV em inglês (I18N-006): decisão de produto.

Limitações: o script de cobertura fr/zh é heurístico (janela de 4 linhas). Não rodei o gerador de PDF (exige dados do banco), então a causa de CVX-001 é inferida do código e da extração, não reproduzida. Não verifiquei o fallback do consumidor de `projects-data.ts`.
