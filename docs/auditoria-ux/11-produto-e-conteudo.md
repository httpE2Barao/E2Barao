# 11 · Produto e conteúdo: jornada, proposta de valor, hierarquia e texto

Base: o site publicado em 2026-12-29 (home e 5 rotas, em português e em inglês, desktop e mobile), a extração real de títulos, links e botões de cada página e o benchmark em `12`. Aqui a pergunta não é "tem falha de WCAG?" e sim **"o site faz o visitante certo tomar a decisão certa em poucos segundos?"**

## 1. Para quem o site trabalha

| Perfil | O que quer decidir | Tempo que dá ao site | O que precisa encontrar |
|---|---|---|---|
| **Recrutador técnico** (vaga Full-Stack/Automação/IA) | "vale uma entrevista?" | 30–90 s | quem é, stack, 2–3 projetos fortes com resultado, experiência recente, CV, contato |
| **Cliente (PME, freela)** | "ele resolve meu problema, em quanto tempo, como falo com ele?" | 20–60 s | o que entrega, exemplos parecidos com o que ele precisa, prova, canal rápido (WhatsApp) |
| **Colega / par técnico** | "o código é bom?" | 2–5 min | GitHub, repositórios, decisões técnicas |

`AI-CONTEXT.md` descreve o dono como "Software & Automation Engineer | Full-Stack" com foco em restaurante, automação, IA. O site comunica **"Desenvolvedor Full-Stack"**, o que é correto mas genérico. A proposta de valor mais específica ("Sua visão define onde. Meu código define como.") aparece só depois da primeira dobra.

## 2. Teste dos 5 segundos (home, desktop 1440 × 900, em português)

O que se vê: nome em tipografia enorme, um robô 3D preto ao centro, um cartão de chat sobreposto ao robô, três botões à direita (**Descubra · Projetos · Contato & CV**) e, no canto, um ícone de som.

| Pergunta que o visitante faz | Respondida na primeira dobra? |
|---|---|
| Quem é? | sim: "Elias Edson Barão" |
| O que faz? | parcialmente: "Desenvolvedor Full-Stack", em corpo pequeno e espaçado |
| Para quem / com o quê? | **não** (nenhuma frase de valor, nenhum projeto, nenhuma tecnologia) |
| Por que confiar? | **não** (sem prova social, número ou logotipo) |
| Como falo com ele? | indireto: "Contato & CV" leva a `/contacts`; **não há e-mail, WhatsApp nem "Baixar CV" na home** |
| O que clicar? | "Descubra" (sem destino claro; ver HOME-018), "Projetos", "Contato & CV" |

Pontos visíveis nas capturas:
- O **cartão de chat cobre o corpo do robô** e o texto de apoio ("Quer saber quem… como ele trabalha?") é quase invisível (contraste ≈ 1,1:1, VER-001). O placeholder "Interaja comigo" aparece **cortado** na base do campo.
- No celular (390 px) o nome ocupa três linhas e o robô domina a tela; o chat e os botões flutuam sobre o corpo do robô.
- O som está **mudo por padrão no ícone**, mas o primeiro gesto da pessoa o liga e a voz toca (HOME-008/LEG-001).

**Proposta:** manter o robô e o chat como atração, mas dar ao topo o papel de "cartão de visita": uma linha de valor ("Sites, sistemas e automações com IA para pequenas empresas"), 3 provas curtas (ex.: "Platera: SaaS para restaurantes com PDV, cozinha e delivery", conforme descrito no próprio `AI-CONTEXT.md`), e **dois CTAs primários**: "Ver projetos" e "Falar no WhatsApp"/"Baixar CV". O chat vira um terceiro caminho, não o único.

## 3. Hierarquia de informação da home (altura 7.090 px)

Estrutura real extraída: `H1` nome → `H2` "Desenvolvedor Full-Stack" → `H2` "Sua visão define onde." / `H2` "Meu código define como." → 7 projetos (`H3`) → `H2` "Tecnologias, Conceitos e Ferramentas" (faixa em movimento) → `H3` "Vamos criar algo incrível." (rodapé).

| Observação | Efeito | Proposta |
|---|---|---|
| 7 projetos em carrossel espiral por rolagem: Platera SASS, Museu Cristóforo Colombo, Fava Brasil, Gabinete Digital, Fotógrafo, Cantora, Cadastro residencial | o mais forte (Platera, SaaS próprio) divide espaço com sites de portfólio de terceiros; sem métrica de resultado | ordenar por **relevância para a vaga/cliente**, pôr 1 linha de resultado em cada card ("o quê, para quem, resultado") |
| Faixa de tecnologias em movimento contínuo (42 termos) | sem pausa, ilegível por quem quer ler (WCAG 2.2.2); nenhuma ênfase no que domina | mostrar **5–8 tecnologias principais estáticas**; o restante em `/tecs` |
| Sem seção "Sobre" / foto / mini-bio | falta humanidade e contexto (formação em andamento, experiência no Museu, IA) | bloco curto com foto e 3 frases, já com o link do CV |
| Sem depoimentos, logos de clientes ou números | não há prova social | 2–3 depoimentos ou resultados mensuráveis; "usado por X" |
| H1 lido como "EliasEdsonBarão." e "Vamos criaralgo incrível." | as palavras estão em blocos sem espaço entre elas: leitor de tela lê uma palavra só | inserir espaços reais (ou `aria-label`) entre as palavras de títulos quebrados em linhas |

## 4. Navegação e consistência entre gerações

| Observação (medida/extraída) | Problema | Proposta |
|---|---|---|
| A **home é clara** e as **páginas internas são escuras**; o cabeçalho muda de aparência | parece outro site; o tema "claro/escuro" não é coerente | um único tema inicial (escuro ou claro) e persistência entre páginas |
| Rótulos do menu: "**Tecnologias**" (PT) · "**Hard-skills**" (EN) · título da página "Tecnologias" | o mesmo destino com nomes diferentes por idioma | usar "Skills/Tecnologias/Tech stack" de forma única |
| Menu duplicado no DOM (desktop e móvel) | o leitor de tela encontra os mesmos 4 itens duas vezes (a extração lista 8 botões de navegação) | renderizar uma só navegação (ou esconder a outra com `display:none`/`hidden`, não só por posição ou opacidade) |
| `/cv` existe e **está vazia** (só o menu), sem `<h1>`, sem links | rota indexável sem conteúdo; "CV" no botão da home leva a `/contacts` | remover a rota ou torná-la a página do CV (visualizador + download) |
| Botão "Contato & CV" **fica em português mesmo com a interface em inglês** | mistura de idiomas | traduzir via o dicionário (PAG-025/I18N-001) |
| CV só aparece em `/contacts` ("Baixar Currículo → /api/cv/generate?language=pt") e é **gerado a cada clique** | lento, sem cache, só um idioma de download na prática | PDF estático versionado por idioma + botão "Baixar CV" na home, no menu e no rodapé |
| Três gerações (v1 escura, v2.1, v2.2 clara) | inconsistência de linguagem visual | decidir uma (ver `06`, Onda 3) |

## 5. Conteúdo por página

### 5.1 `/projects` (5.578 px)
- 14 projetos em destaque + **14 "Outros projetos" com nome cru de repositório**: `httpE2Barao`, `github-stats-extended`, `VideoPlay`, `Projeto-login`, `Spa-palace-project`, `Travel-bag`, `E2Barao`, `Certificados-e-Curriculo`, `mokup-3D-latinha_Bauhaus`, `Negotiation`, `Negocia`, `old-portfolio`…
- Estatísticas de vaidade no topo ("38 projetos · 6 linguagens · +79k linhas") que **não ajudam a decidir** e, no caso de `old-portfolio`/`Projeto-login`, **enfraquecem a percepção**.
- Vários destaques referenciam vídeos que não existem (404) e outros carregam dezenas de MB.

**Proposta:** curadoria. Mostrar de 6 a 8 projetos com título legível, uma frase do problema, as tecnologias principais, o resultado e dois links (demo, código). Mover o resto para "Ver todos no GitHub" ou ocultar repositórios de estudo. Cada projeto deve ter uma página/URL própria (compartilhável).

### 5.2 `/experiences` (5.339 px)
Itens: Estagiário em Engenharia de IA · Líder de Projeto e Desenvolvedor Full-Stack · Desenvolvedor Web Full-stack · **Motorista de Transporte/Frete** · Assistente de Logística · Estágio Concursado · Estagiário.
- Para vaga técnica, a ordem importa: o mais relevante e recente primeiro; as experiências não técnicas ficam, mas com enquadramento de **habilidade transferível** (logística, atendimento, responsabilidade).
- As abas **Experiência/Educação aparecem duplicadas** no DOM (achado PAG-020).
- Falta linha de resultado por posição (impacto, tecnologias, resultado).

### 5.3 `/tecs` (13.170 px, 42 imagens)
Lista longa por categorias (Linguagens, Frameworks, IA & ML, Bancos de Dados, Estado…). Responde "o que sabe", mas **não responde "o quanto"** nem "onde usou". 8 ícones dão 404.
**Proposta:** níveis (uso diário / já usei) ou ligação "usado em: Platera, Museu"; filtro por categoria; e reduzir para o que sustenta a candidatura.

### 5.4 `/contacts` (2.168 px)
Boa: quatro canais (LinkedIn, GitHub, WhatsApp, e-mail), formulário, botão "Baixar Currículo". Falta: tempo de resposta esperado, expectativa ("respondo em até 1 dia útil"), confirmação do envio por e-mail, e o **erro de validação não aparece** (PAG-001). **O telefone do site diverge do que consta em outra fonte do repositório (`public/data` e `AI-CONTEXT.md`):** o dono precisa confirmar qual vale e apagar o outro.

### 5.5 Chat com IA ("Coginis")
É o diferencial do site, mas está escondido atrás de um placeholder pouco legível, tem comportamento de voz inesperado e responde por palavra-chave simples (ex.: "nome" contém "no" e cai em resposta de negação, LEG-006). Para o recrutador, o chat deveria **responder com 5 perguntas sugeridas em botões** ("Quais projetos usam IA?", "Disponibilidade?", "Baixar CV") e citar a fonte (qual projeto/experiência).

## 6. Texto (copy)

| Ponto | Observação | Proposta |
|---|---|---|
| Subtítulo do hero | "Desenvolvedor Full-Stack" é a categoria, não a oferta | "Full-Stack para negócios que querem automatizar com IA" (ajustar ao posicionamento real) |
| "Descubra" | verbo sem objeto; leva a uma âncora sem alvo na v2.1 | "Ver meus projetos" |
| "Contato & CV" | dois destinos no mesmo botão | separar em "Baixar CV" e "Contato" |
| "Vamos criar algo incrível." | frase genérica | "Tem um projeto? Me conte em 2 minutos." com e-mail/WhatsApp ao lado |
| "Projects / Click to explore" fixos em inglês no PT | quebra de idioma (I18N-001) | via dicionário |
| Mensagens de erro | em português para todos os idiomas e com jargão ("Erro interno do servidor") | texto no idioma, dizendo o que fazer |

## 7. Métricas de sucesso (para medir antes/depois)

| Métrica | Como medir | Meta inicial |
|---|---|---|
| Cliques em "Baixar CV" / WhatsApp / e-mail | evento no Vercel Analytics ou Plausible | acompanhar por semana, comparar antes/depois |
| Taxa de rolagem até "Projetos" | scroll depth | ≥ 60% dos visitantes |
| Envio do formulário (sucesso/erro/abandono) | eventos no formulário | ↑ sucesso, ↓ erro |
| Perguntas feitas ao chat (e quais) | log anônimo | ver o que os visitantes querem saber |
| Core Web Vitals de campo | Speed Insights | LCP ≤ 2,5 s · INP ≤ 200 ms · CLS ≤ 0,1 |
| Origem do tráfego (LinkedIn, GitHub, busca) | analytics | priorizar o canal que converte |

Como o site coleta dados de visitantes (formulário, chat), qualquer analytics exige aviso e base legal (LGPD); ver `16`.
