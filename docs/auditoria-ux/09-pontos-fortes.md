# 09 · Pontos fortes (o que já está bom e deve ser preservado)


## Home v2.2

1. Spline carregado com `dynamic(..., { ssr: false })` e só quando a hero entra na viewport (`hero-v2.tsx:10-13` e `:159`, `:422`; `hero.tsx:10-13`, `:160`, `:495`). Evita o 3D no primeiro carregamento.
2. Fonte com `display: 'swap'` via `next/font` (`layout.tsx:8-10`).
3. Há um `<main>` e um único `<h1>` na home (`v2.2/page.tsx:9`; `hero-v2.tsx:396`).
4. Idioma com fallback em inglês em vários pontos (`intro-text.tsx:74`, `projects-spiral.tsx:605-614`, `hero-v2.tsx:242`).
5. CTA da intro com alvo de ~44px (`intro-text.tsx:115`, `px-6 py-3` + linha de texto `text-sm`) e texto em cor plena (`text-black` / `text-white`, `intro-text.tsx:115`), com contraste adequado.
6. Erro do chat é mostrado ao usuário com mensagem em 5 idiomas e registrado no console (`hero-v2.tsx:353-370`).
7. Enter envia e Shift+Enter quebra linha (`hero-v2.tsx:589-593`); textarea com altura automática limitada (`hero-v2.tsx:172-177`).
8. O som começa desligado por padrão (`hero-v2.tsx:141-147`), o que respeita a política de autoplay.
9. Vídeos de cards fora de foco são pausados e o tempo é guardado (`projects-spiral.tsx:202-205`).
10. Imagens do carrossel usam `next/image` com `sizes` (`projects-spiral.tsx:290-297`).
11. Links externos com `rel="noopener noreferrer"` (`footer.tsx:75`).
12. Respeito a safe-area e `dvh` no mobile (`styles.css:47-73`).
13. `text-balance` disponível (`globals.css:113-115`).

---

## Páginas internas v2

1. **Esc fecha o modal e a mídia ampliada** (`project-modal.tsx:137-141`), e o scroll do `body` é bloqueado durante o modal (`:144`, restaurado em `:147`).
2. **Formulário com validação de tipo e tamanho** (`contacts/page.tsx:127-145`) e campo `type="email"` (`:236`). A API valida presença, tipo, e-mail, tamanho mínimo e devolve 400/500 (`route.ts:35-68`).
3. **Estados de envio bem resolvidos visualmente:** botão desabilitado com spinner e texto "Enviando..." (`contacts/page.tsx:257-281`), limpeza dos campos após sucesso (`:167`), mensagem de sucesso com transição (`:212-220`).
4. **Fallback de ícones de tecnologia:** ícone que falha é removido sem quebrar o layout (`tecs/page.tsx:130-142`), e `alt={tech.name}` é mantido (`:134`).
5. **Hierarquia de títulos na grade `/tecs`:** h1 (`:74`) → h2 por categoria (`:102`) → h3 por tecnologia (`:144`).
6. **Textos com ternário e fallback para inglês** (`experiences/page.tsx:87-89`, `tecs/page.tsx:87,114`) evitam chaves vazias na tela.
7. **Texto sobre imagem tem overlay de gradiente** nos cards destaque (`projects/page.tsx:388`), atendendo à regra de texto sobre imagem.
8. **Rótulo textual junto à barra de linguagens** (`projects/page.tsx:112-116`): a informação não depende só de cor.
9. **Controles reais em vários pontos:** abas de experiências são `<button>` (`experiences/page.tsx:310`), filtros do comparador também (`tecs-test.tsx:105-172`), cards de categoria do galaxy também (órfão).
10. **Consistência de tema:** todos os componentes v2 tratam claro e escuro com o mesmo padrão `isDark`.
11. **Cores de acento sólidas no tema claro:** `text-blue-600` (#2563eb) sobre branco dá 5.17:1 (calculado), bom para títulos e links.
12. **Formulário com mensagem de erro em texto por idioma** para as validações client-side (`contacts/page.tsx:128-143`), mesmo que hoje elas não apareçam (PAG-001).

---

## UI legada, chat e assets

1. **Áudio começa mudo por padrão** no chat v2 (`hero.tsx:141-147`, `isMuted` default `true`), com botão explícito para ativar/silenciar (`hero.tsx:466-486`) e persistência em localStorage (`MUTE_KEY`).
2. **Fallback de TTS em camadas**: API `/api/tts` → `speechSynthesis` nativo (`use-welcome-audio.ts:176-184`, `241-243`, `115-131`). O usuário ouve algo mesmo se a API cair.
3. **TTS fatiado** em trechos de até 800 caracteres (`use-welcome-audio.ts:57`, `59-77`) com cortes em pontuação, e retry com backoff exponencial no servidor (`api/tts/route.ts:6-30`).
4. **Mensagens de erro do chat localizadas** em 5 idiomas (`hero.tsx:351-359`), com texto de fallback honesto.
5. **Spline com carregamento tardio**: `dynamic(..., { ssr: false })` (`hero.tsx:10-13`, `3d-model.tsx:6-9`) e só monta com `inView` (`hero.tsx:495`).
6. **Foco visível** definido em vários controles: `header/item.tsx:79`, `v2`/legado `buttons.tsx:25`, `contact-me.tsx:37`.
7. **Rótulos bem feitos em alguns pontos**: botão de tema (`header/utils.tsx:132`, `aria-label` que muda com o estado), "Voltar ao topo" (`to-top-btn.tsx:38`), foto de perfil com `alt` descritivo (`intro-img.tsx:16`).
8. **Vídeos de projeto** são `muted` com `controls` (`project-opened.tsx:84-92`), o que atende 2.2.2 para reprodução automática.
9. **Fonte com `display: swap`** via `next/font` (`layout.tsx:8-11`), sem requisição bloqueante de fonte externa.
10. **Lazy load de dados**: `legacy/Projects` busca `/api/projects?lang=` sob demanda (`legacy/Projects/page.tsx:13`).
11. **Prompt do assistente com regras de honestidade** ("se não souber algo, seja honesto", `api/chat/route.ts:52`) e dados reais do banco (`chat-data.ts`).
12. **Tooltips traduzidos** no botão de mute (`hero.tsx:472`) em 5 idiomas.

---

## Painel admin e CV

- **Tema com nome acessível:** o botão de tema tem `aria-label` que descreve a ação (`layout.tsx:66-68`).
- **Sidebar mobile:** drawer com overlay e fechamento ao clicar no link (`sidebar.tsx:86-99`, `sidebar.tsx:113`), breakpoint `lg` coerente (`layout.tsx:52`).
- **Tabelas com rolagem horizontal:** `skills/page.tsx:208` e `projects/page.tsx:639` usam `overflow-x-auto`.
- **Filtro por categoria com contagem:** `skills/page.tsx:135-161`.
- **Edição por idioma em grupos:** experiência agrupa cargo, empresa e descrição por idioma com `required` só em PT/EN (`experience/page.tsx:131-132`).
- **Salvar por item na edição de conteúdo:** `content/page.tsx:112` evita salvar a seção inteira.
- **Confirmação antes de excluir** existe em todas as telas de CRUD (`confirm`, listado em ADM-013).
- **Tradução automática** para os 4 idiomas a partir do PT (`projects/page.tsx:100-153`), com botões desabilitados durante a chamada.
- **Validação de upload no servidor:** tipo MIME e tamanho máximo (`api/admin/projects/upload/route.ts:14-25`).
- **Download com `Content-Disposition: attachment`** (`api/cv/download/route.ts:55-56`, `:89`).
- **Campos com tipo adequado:** `type="url"` (`projects/page.tsx:514, 518`), `type="email"` (`cv-builder/page.tsx:844`), `type="number"` com `min`/`max` em skills (`skills/page.tsx:184`).
- **CV builder:** checkboxes de seção com rótulo envolvente (`cv-builder/page.tsx:1220-1240`), estado indeterminado na categoria (`cv-builder/page.tsx:1173`), estados vazios nas listas de seleção (`cv-builder/page.tsx:1242-1244`, `:1291-1292`, `:1337-1338`), chips de skill com checkbox `sr-only` dentro de `<label>` (`cv-builder/page.tsx:1201`), prévia isolada por `ErrorBoundary` (`cv-builder/page.tsx:29-49`, `:629-640`), debounce de 500 ms na prévia (`cv-builder/page.tsx:283-293`), checagem de `res.ok` ao salvar config (`cv-builder/page.tsx:332-334`), histórico com idioma e data por item (`cv-builder/page.tsx:1432-1441`).
- **Dashboard** mostra contagens e atalhos, com descrição de cada área (`dashboard/page.tsx:156-176`).


- **Sem emojis nem ícones** nos 5 templates: separadores são `•` e `·` (`combination.tsx:193`, `minimal.tsx:171`), caracteres que a Helvetica padrão (WinAnsi) renderiza e que extraem como texto.
- **Projeto com título isolado**: `wrap={false}` no título e no primeiro projeto (`chronological.tsx:146`) evita separar título de descrição entre páginas.
- **Link "Ver projeto" localizado** em PT/EN/ES (`project-title.tsx:14`).
- **Template Functional honra todas as flags** `includeX` no PDF (`functional.tsx:110, 144, 160, 175, 190`) e a prévia equivalente também (`preview/functional.tsx:89, 109, 126, 142, 157`).
- **Template Minimal** é preto sobre branco, sem decoração (`minimal.tsx:5`), a opção mais segura para ATS.
- **Contraste dos textos principais** adequado (`#1a1a1a`, `#0f172a`, `#334155` sobre branco).
- **Sem gradientes, sombras nem cards aninhados** nos templates e prévias lidos (anti-AI-slop: passa).
- **Prévia isolada por ErrorBoundary** no cv-builder (ver ADM-010 e seção de pontos fortes do admin).
