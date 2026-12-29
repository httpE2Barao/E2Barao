# 04 · Catálogo completo de achados

> 310 achados, cada um com arquivo:linha, evidência, critério (Nielsen/WCAG 2.2), impacto, recomendação e esforço (P ≤ 2 h · M ≤ 1 dia · G > 1 dia).
> Origem: leitura de código por quatro auditores em paralelo (relatórios brutos em `_raw/`), com os achados mais graves conferidos no código pelo orquestrador (ver `02-metodologia-e-referencias.md`). Itens marcados "a verificar" dependem de execução no navegador.

## Índice rápido

| ID | Sev. | Categoria | Esforço | Verificação (2026-12-29) |
|---|---|---|---|---|
| ADM-001 | Crítico | Segurança / controle de acesso | M | CONFIRMADO |
| ADM-002 | Crítico | Prevenção de erros (N5) / operação | P | CONFIRMADO |
| HOME-001 | Crítico | Acessibilidade / teclado | M | CONFIRMADO |
| LEG-001 | Crítico | Áudio / consentimento | P | CONFIRMADO |
| LEG-002 | Crítico | Segurança (entrada) | M | CONFIRMADO |
| PAG-001 | Crítico | Formulário / feedback | P | CONFIRMADO |
| PAG-002 | Crítico | Formulário / a11y | P | CONFIRMADO |
| PAG-003 | Crítico | Alternativa textual (3D) | M | CONFIRMADO |
| PAG-004 | Crítico | Teclado (3D e hover) | G | CONFIRMADO |
| ADM-003 | Alto | Estado / bug funcional (N1) | P | CONFIRMADO |
| ADM-004 | Alto | Consistência de dados (N1, N4) | P | CONFIRMADO |
| ADM-005 | Alto | Feedback de erro (N9) | P | CONFIRMADO |
| ADM-006 | Alto | Feedback / integridade do CV | P | CONFIRMADO |
| ADM-007 | Alto | Controle / integridade (N3, N9) | M | CONFIRMADO |
| ADM-008 | Alto | Teclado / foco (upload) | P | CONFIRMADO |
| ADM-009 | Alto | Rótulos de formulário | M | CONFIRMADO |
| ADM-010 | Alto | Nome acessível | P | CONFIRMADO |
| ADM-011 | Alto | Modal / teclado / foco | M | CONFIRMADO |
| ADM-012 | Alto | Status / live region | P | CONFIRMADO |
| ADM-013 | Alto | Prevenção de erros (N5) / controle (N3) | M | CONFIRMADO |
| ADM-014 | Alto | Perda de dados (N5) | M | CONFIRMADO |
| ADM-015 | Alto | Contraste (texto) | P | CONFIRMADO |
| ADM-016 | Alto | Contraste (seleção) | P | CONFIRMADO |
| ADM-017 | Alto | Teclado (CV builder) | P | CONFIRMADO |
| ADM-018 | Alto | Foco visível | P | CONFIRMADO |
| ADM-019 | Alto | Hover-only / foco / toque | P | CONFIRMADO |
| ADM-020 | Alto | Prevenção de erros (N5) / efeitos colaterais | M | CONFIRMADO |
| ADM-021 | Alto | Consistência / rótulos (N4, N2) | P | CONFIRMADO |
| ADM-022 | Alto | Dados / rótulo errado | P | PARCIAL |
| ADM-023 | Alto | Manutenção / repositório | M | CONFIRMADO |
| ADM-024 | Alto | Teclado / alternativa (N7) | P | CONFIRMADO |
| ADM-025 | Alto | Segurança / operação | P | CONFIRMADO |
| ADM-026 | Alto | Destrutivo / bug | P | PARCIAL |
| ADM-027 | Alto | Feedback de upload (N1, N9) | M | CONFIRMADO |
| CV-001 | Alto | Metadados do PDF (ATS) | P | CONFIRMADO |
| CV-002 | Alto | Links clicáveis | P | FALSO-POSITIVO |
| CV-003 | Alto | Ordem de leitura / colunas | G | PARCIAL |
| CV-004 | Alto | Fidelidade às flags de seção | M | CONFIRMADO |
| CV-005 | Alto | Idioma do conteúdo | P | CONFIRMADO |
| CV-006 | Alto | Dado preenchido não sai | M | CONFIRMADO |
| HOME-002 | Alto | Movimento | P | CONFIRMADO |
| HOME-003 | Alto | Semântica / link | P | CONFIRMADO |
| HOME-004 | Alto | Feedback de status | P | CONFIRMADO |
| HOME-005 | Alto | Nome acessível | P | CONFIRMADO |
| HOME-006 | Alto | Rótulo de campo | P | CONFIRMADO |
| HOME-007 | Alto | Foco visível | P | CONFIRMADO |
| HOME-008 | Alto | Áudio / controle do usuário | M | CONFIRMADO |
| HOME-009 | Alto | Estado de erro | P | CONFIRMADO |
| HOME-010 | Alto | Performance (LCP) | M | CONFIRMADO |
| HOME-011 | Alto | SSR / CWV / SEO | M | CONFIRMADO |
| HOME-012 | Alto | Idioma da página | P | CONFIRMADO |
| HOME-013 | Alto | Navegação por teclado | P | CONFIRMADO |
| HOME-014 | Alto | Movimento / reduced motion | M | CONFIRMADO |
| HOME-015 | Alto | Performance (INP / CPU) | M | CONFIRMADO |
| HOME-016 | Alto | Estado de erro / vazio | P | CONFIRMADO |
| HOME-017 | Alto | i18n | P | CONFIRMADO |
| HOME-018 | Alto | Fluxo / CTA quebrado | P | CONFIRMADO |
| HOME-019 | Alto | Contraste | P | CONFIRMADO |
| HOME-020 | Alto | Contraste | P | CONFIRMADO |
| HOME-021 | Alto | Contraste | P | PARCIAL |
| HOME-022 | Alto | Contraste | P | CONFIRMADO |
| HOME-023 | Alto | Teclado / região rolável | P | CONFIRMADO |
| HOME-024 | Alto | Contraste sobre imagem | M | PARCIAL |
| HOME-025 | Alto | Movimento / mídia | P | CONFIRMADO |
| LEG-003 | Alto | Renderização / SEO | M | CONFIRMADO |
| LEG-004 | Alto | i18n / conteúdo | P | PARCIAL |
| LEG-005 | Alto | Idioma da página | P | CONFIRMADO |
| LEG-006 | Alto | Chat / lógica | M | CONFIRMADO |
| LEG-007 | Alto | Leitor de tela / status | P | CONFIRMADO |
| LEG-008 | Alto | Formulário / nome acessível | P | CONFIRMADO |
| LEG-009 | Alto | Privacidade | P | CONFIRMADO |
| LEG-010 | Alto | Segurança / custo | P | CONFIRMADO |
| LEG-011 | Alto | Segurança / custo | M | CONFIRMADO |
| LEG-017 | Alto | Teclado / 2.1.1 | P | CONFIRMADO-LINHA-DIFERENTE |
| LEG-023 | Alto | Teclado / hover / 1.4.13 | M | CONFIRMADO |
| LEG-031 | Alto | Performance / dados móveis | M | PARCIAL |
| LEG-035 | Alto | Bundle / performance | G | PARCIAL |
| LEG-038 | Alto | SEO / metadados | M | CONFIRMADO |
| LEG-039 | Alto | Privacidade / dado pessoal | P | CONFIRMADO |
| PAG-005 | Alto | Teclado (cards) | P | CONFIRMADO |
| PAG-006 | Alto | Modal (semântica) | P | CONFIRMADO |
| PAG-007 | Alto | Modal (foco) | M | CONFIRMADO |
| PAG-008 | Alto | Modal (botões sem nome) | P | CONFIRMADO |
| PAG-009 | Alto | Modal (mídia) | P | CONFIRMADO |
| PAG-010 | Alto | i18n (CTA do modal) | P | CONFIRMADO |
| PAG-011 | Alto | Contraste (modal, tema claro) | P | CONFIRMADO |
| PAG-012 | Alto | Contraste (global, texto de apoio) | P | CONFIRMADO |
| PAG-013 | Alto | Contraste (inputs) | P | CONFIRMADO |
| PAG-014 | Alto | Foco (formulário) | P | CONFIRMADO |
| PAG-015 | Alto | Status (live region) | P | CONFIRMADO |
| PAG-016 | Alto | Mensagens de erro (i18n e clareza) | M | CONFIRMADO |
| PAG-017 | Alto | Validação nativa x customizada | P | CONFIRMADO |
| PAG-018 | Alto | Estados de erro (projetos) | P | CONFIRMADO |
| PAG-019 | Alto | Erro mascarado como vazio (experiências) | P | CONFIRMADO |
| PAG-020 | Alto | Abas sem semântica | P | CONFIRMADO |
| PAG-021 | Alto | Movimento (reduced motion) | M | CONFIRMADO |
| PAG-022 | Alto | Idioma do documento | P | CONFIRMADO |
| PAG-023 | Alto | Seletor de idioma sem nome | P | CONFIRMADO-LINHA-DIFERENTE |
| PAG-024 | Alto | Botões de ícone sem nome | P | FALSO-POSITIVO |
| PAG-025 | Alto | i18n (v2 inteiro) | M | PARCIAL |
| PAG-026 | Alto | Visualização solar (HUD) | M | CONFIRMADO |
| PAG-027 | Alto | Solar: botão Voltar (alvo e nome) | P | CONFIRMADO |
| PAG-028 | Alto | Solar: contraste dos dados | P | CONFIRMADO |
| PAG-029 | Alto | Constelação (tooltip em inglês) | P | CONFIRMADO |
| PAG-030 | Alto | Circuito (contraste e hover) | P | CONFIRMADO |
| PAG-031 | Alto | Timeline (texto miúdo e contraste) | P | CONFIRMADO |
| PAG-032 | Alto | Timeline (overflow em mobile, a verificar) | M | PARCIAL |
| PAG-033 | Alto | 3D sem fallback de WebGL | P | CONFIRMADO |
| PAG-034 | Alto | Performance 3D (mobile) | M | PARCIAL |
| PAG-035 | Alto | Página de teste pública | P | CONFIRMADO |
| PAG-089 | Alto | Segurança (fora do escopo UX, observado) | P | CONFIRMADO-LINHA-DIFERENTE |
| ADM-028 | Médio | Upload (cancelar) | P | não verificado (Médio/Baixo) |
| ADM-029 | Médio | Upload / nomenclatura | P | não verificado (Médio/Baixo) |
| ADM-030 | Médio | Feedback / erro silencioso (N9) | P | não verificado (Médio/Baixo) |
| ADM-031 | Médio | Feedback (N9) | P | não verificado (Médio/Baixo) |
| ADM-033 | Médio | Rótulos repetidos (2.4.6, 2.4.4) | P | não verificado (Médio/Baixo) |
| ADM-034 | Médio | Tabelas (1.3.1) | P | não verificado (Médio/Baixo) |
| ADM-035 | Médio | Prevenção de duplo envio (N5) | P | não verificado (Médio/Baixo) |
| ADM-036 | Médio | Estados vazios (N1) | P | não verificado (Médio/Baixo) |
| ADM-037 | Médio | Busca / filtro / paginação (N7) | M | não verificado (Médio/Baixo) |
| ADM-038 | Médio | Ordenação (N7) | M | não verificado (Médio/Baixo) |
| ADM-039 | Médio | Validação numérica | P | não verificado (Médio/Baixo) |
| ADM-040 | Médio | Truncamento (N6) | P | não verificado (Médio/Baixo) |
| ADM-041 | Médio | Legibilidade | P | não verificado (Médio/Baixo) |
| ADM-042 | Médio | Estado selecionado só por cor | P | não verificado (Médio/Baixo) |
| ADM-043 | Médio | Classe Tailwind inválida (feedback visual) | P | não verificado (Médio/Baixo) |
| ADM-044 | Médio | Classes dinâmicas que o Tailwind não gera | M | não verificado (Médio/Baixo) |
| ADM-045 | Médio | Ambiguidade de rótulo (N2) | P | não verificado (Médio/Baixo) |
| ADM-046 | Médio | Link enganoso / nova aba | P | não verificado (Médio/Baixo) |
| ADM-047 | Médio | Modelo mental (N4, N2) | M | não verificado (Médio/Baixo) |
| ADM-048 | Médio | Idioma da interface (N4) | M | não verificado (Médio/Baixo) |
| ADM-049 | Médio | Dados pessoais no bundle (privacidade) | P | não verificado (Médio/Baixo) |
| ADM-050 | Médio | Acoplamento por rótulo | P | não verificado (Médio/Baixo) |
| ADM-051 | Médio | Perda de edição (N5) | M | não verificado (Médio/Baixo) |
| ADM-052 | Médio | Fallback silencioso | P | não verificado (Médio/Baixo) |
| ADM-055 | Médio | Custo / exposição pública | M | não verificado (Médio/Baixo) |
| ADM-056 | Médio | Localização incompleta (latente) | P | não verificado (Médio/Baixo) |
| ADM-057 | Médio | Consistência de idiomas | M | não verificado (Médio/Baixo) |
| ADM-058 | Médio | Tema: duas fontes de verdade e código morto | M | não verificado (Médio/Baixo) |
| ADM-059 | Médio | Tema claro (controle nativo) | P | não verificado (Médio/Baixo) |
| ADM-060 | Médio | Estado ativo do menu | P | não verificado (Médio/Baixo) |
| ADM-061 | Médio | Estado de carregamento (N1, 4.1.3) | P | não verificado (Médio/Baixo) |
| ADM-062 | Médio | Dados de formulário vs CV (consistência) | M | não verificado (Médio/Baixo) |
| CV-007 | Médio | Idioma do conteúdo | P | não verificado (Médio/Baixo) |
| CV-008 | Médio | Fidelidade prévia x PDF (fonte) | M | não verificado (Médio/Baixo) |
| CV-009 | Médio | Tamanho mínimo de fonte | P | não verificado (Médio/Baixo) |
| CV-010 | Médio | Contraste | P | não verificado (Médio/Baixo) |
| CV-011 | Médio | Fontes embutidas / caracteres | M | não verificado (Médio/Baixo) |
| CV-012 | Médio | Quebra de página | P | não verificado (Médio/Baixo) |
| CV-013 | Médio | Estrutura semântica (seções) | P | não verificado (Médio/Baixo) |
| CV-014 | Médio | Terminologia (ATS) | P | não verificado (Médio/Baixo) |
| CV-015 | Médio | Conteúdo cortado sem aviso | M | não verificado (Médio/Baixo) |
| CV-016 | Médio | Duplicação de código | G | não verificado (Médio/Baixo) |
| CV-017 | Médio | Layout multipágina | M | não verificado (Médio/Baixo) |
| HOME-026 | Médio | Foco oculto | P | não verificado (Médio/Baixo) |
| HOME-027 | Médio | Estrutura de títulos | P | não verificado (Médio/Baixo) |
| HOME-028 | Médio | Alvo de toque | P | não verificado (Médio/Baixo) |
| HOME-029 | Médio | Nome / estado | P | não verificado (Médio/Baixo) |
| HOME-030 | Médio | Legibilidade | P | não verificado (Médio/Baixo) |
| HOME-031 | Médio | Tipografia responsiva | M | não verificado (Médio/Baixo) |
| HOME-032 | Médio | Responsivo (2560px) | M | não verificado (Médio/Baixo) |
| HOME-033 | Médio | Reflow / scroll horizontal | P | não verificado (Médio/Baixo) |
| HOME-034 | Médio | Sobreposição | M | não verificado (Médio/Baixo) |
| HOME-035 | Médio | Contraste (texto grande) | P | não verificado (Médio/Baixo) |
| HOME-036 | Médio | Contraste (número) | P | não verificado (Médio/Baixo) |
| HOME-037 | Médio | Controle / navegação | M | não verificado (Médio/Baixo) |
| HOME-038 | Médio | Movimento / scroll | P | não verificado (Médio/Baixo) |
| HOME-039 | Médio | i18n | P | não verificado (Médio/Baixo) |
| HOME-040 | Médio | i18n | P | não verificado (Médio/Baixo) |
| HOME-041 | Médio | i18n / copy | P | não verificado (Médio/Baixo) |
| HOME-042 | Médio | Lógica do chat | P | não verificado (Médio/Baixo) |
| HOME-043 | Médio | Performance (rede) | P | não verificado (Médio/Baixo) |
| HOME-044 | Médio | Estilo (anti-slop) | P | não verificado (Médio/Baixo) |
| LEG-012 | Médio | Chat / concorrência | P | não verificado (Médio/Baixo) |
| LEG-013 | Médio | Segurança (entrada admin) | M | não verificado (Médio/Baixo) |
| LEG-015 | Médio | Fragmentação | M | não verificado (Médio/Baixo) |
| LEG-016 | Médio | Navegação / semântica | M | não verificado (Médio/Baixo) |
| LEG-018 | Médio | Leitor de tela / estado | P | não verificado (Médio/Baixo) |
| LEG-019 | Médio | Nome acessível | P | não verificado (Médio/Baixo) |
| LEG-020 | Médio | Flash de tema (FOUC) | M | não verificado (Médio/Baixo) |
| LEG-021 | Médio | Tema conflitante | P | não verificado (Médio/Baixo) |
| LEG-022 | Médio | Conteúdo fixo | P | não verificado (Médio/Baixo) |
| LEG-024 | Médio | Movimento automático | P | não verificado (Médio/Baixo) |
| LEG-025 | Médio | Estado de erro | P | não verificado (Médio/Baixo) |
| LEG-026 | Médio | Autoplay / gesto | P | não verificado (Médio/Baixo) |
| LEG-027 | Médio | Velocidade de fala | M | não verificado (Médio/Baixo) |
| LEG-028 | Médio | Áudio após navegação | P | não verificado (Médio/Baixo) |
| LEG-029 | Médio | Recursos / memória | P | não verificado (Médio/Baixo) |
| LEG-032 | Médio | Redundância | P | não verificado (Médio/Baixo) |
| LEG-033 | Médio | Imagem / next/image | M | não verificado (Médio/Baixo) |
| LEG-034 | Médio | Rede / CLS | M | não verificado (Médio/Baixo) |
| LEG-040 | Médio | Artefatos públicos | M | não verificado (Médio/Baixo) |
| LEG-041 | Médio | Semântica / links | P | não verificado (Médio/Baixo) |
| LEG-042 | Médio | Disclosure / ARIA | P | não verificado (Médio/Baixo) |
| LEG-043 | Médio | Gráfico acessível | M | não verificado (Médio/Baixo) |
| LEG-044 | Médio | Movimento (AAA) | P | não verificado (Médio/Baixo) |
| LEG-045 | Médio | Transparência de IA | P | não verificado (Médio/Baixo) |
| LEG-046 | Médio | Navegação por teclado / 2.4.1 | P | não verificado (Médio/Baixo) |
| LEG-056 | Médio | Duplicação de UI v2 | M | não verificado (Médio/Baixo) |
| LEG-057 | Médio | Admin via link GET | P | não verificado (Médio/Baixo) |
| LEG-058 | Médio | Fragmentação de rotas indexáveis | P | não verificado (Médio/Baixo) |
| LEG-059 | Médio | Chat / exposição de config | P | não verificado (Médio/Baixo) |
| PAG-036 | Médio | Modelo mental (8 visualizações) | M | não verificado (Médio/Baixo) |
| PAG-037 | Médio | Copy inconsistente | P | não verificado (Médio/Baixo) |
| PAG-038 | Médio | Comparador: seletores sem estado | P | não verificado (Médio/Baixo) |
| PAG-039 | Médio | Comparador: loading sem nome | P | não verificado (Médio/Baixo) |
| PAG-040 | Médio | Comparador: textos misturados | P | não verificado (Médio/Baixo) |
| PAG-041 | Médio | Troca de visualização remonta o WebGL | M | não verificado (Médio/Baixo) |
| PAG-042 | Médio | Tooltip 3D cobre a cena | P | não verificado (Médio/Baixo) |
| PAG-043 | Médio | Tooltip 3D sem live region | P | não verificado (Médio/Baixo) |
| PAG-044 | Médio | Animação infinita 3D (2.2.2) | M | não verificado (Médio/Baixo) |
| PAG-045 | Médio | Alvos 3D minúsculos | M | não verificado (Médio/Baixo) |
| PAG-046 | Médio | Experiências: pulso infinito | P | não verificado (Médio/Baixo) |
| PAG-047 | Médio | Experiências: scroll forçado | P | não verificado (Médio/Baixo) |
| PAG-048 | Médio | Experiências: conteúdo oculto até o scroll | M | não verificado (Médio/Baixo) |
| PAG-049 | Médio | Projetos: hover de vídeo sem alternativa | P | não verificado (Médio/Baixo) |
| PAG-050 | Médio | Modal: vídeo com autoplay em loop | P | não verificado (Médio/Baixo) |
| PAG-051 | Médio | Projetos: estados vazios ausentes | P | não verificado (Médio/Baixo) |
| PAG-052 | Médio | Projetos: contraste da barra de linguagens (claro) | P | não verificado (Médio/Baixo) |
| PAG-053 | Médio | Modal: sem navegação entre projetos | M | não verificado (Médio/Baixo) |
| PAG-054 | Médio | Contatos: e-mail não visível | P | não verificado (Médio/Baixo) |
| PAG-055 | Médio | Contatos: "Copiado!" sem verificação | P | não verificado (Médio/Baixo) |
| PAG-056 | Médio | Formulário: autocomplete ausente | P | não verificado (Médio/Baixo) |
| PAG-057 | Médio | Formulário: foco perdido durante envio | P | não verificado (Médio/Baixo) |
| PAG-058 | Médio | Formulário: anti-spam | M | não verificado (Médio/Baixo) |
| PAG-059 | Médio | Cartão de download de CV | P | não verificado (Médio/Baixo) |
| PAG-060 | Médio | `/cv`: iframe sem feedback | P | não verificado (Médio/Baixo) |
| PAG-061 | Médio | Projetos: stats em 320px (a verificar) | P | não verificado (Médio/Baixo) |
| PAG-062 | Médio | Modal: botão fechar sobre o título (320px, a verificar) | P | não verificado (Médio/Baixo) |
| PAG-063 | Médio | Projetos: heading ausente na seção showcase | P | não verificado (Médio/Baixo) |
| PAG-092 | Médio | Contatos: `setTimeout` sem limpeza | P | não verificado (Médio/Baixo) |
| ADM-032 | Baixo | Bug (verificação de resposta) | P | não verificado (Médio/Baixo) |
| ADM-053 | Baixo | Contrato de API | P | não verificado (Médio/Baixo) |
| ADM-054 | Baixo | Desempenho | P | não verificado (Médio/Baixo) |
| ADM-063 | Baixo | Login Basic | M | não verificado (Médio/Baixo) |
| ADM-064 | Baixo | Robustez | P | não verificado (Médio/Baixo) |
| ADM-065 | Baixo | Movimento | P | não verificado (Médio/Baixo) |
| ADM-066 | Baixo | Manutenção | P | não verificado (Médio/Baixo) |
| ADM-067 | Baixo | Feedback de erro do PDF | P | não verificado (Médio/Baixo) |
| ADM-068 | Baixo | Tipagem / manutenção | M | não verificado (Médio/Baixo) |
| CV-018 | Baixo | Texto extraído (ATS) | P | não verificado (Médio/Baixo) |
| CV-019 | Baixo | Consistência de rótulos | P | não verificado (Médio/Baixo) |
| CV-020 | Baixo | Consistência prévia x PDF (rótulo) | P | não verificado (Médio/Baixo) |
| CV-021 | Baixo | Código morto | P | não verificado (Médio/Baixo) |
| CV-022 | Baixo | Formato de telefone | P | não verificado (Médio/Baixo) |
| HOME-045 | Baixo | Estilo (anti-slop) | P | não verificado (Médio/Baixo) |
| HOME-046 | Baixo | Tailwind | P | não verificado (Médio/Baixo) |
| HOME-047 | Baixo | CSS | P | não verificado (Médio/Baixo) |
| HOME-048 | Baixo | SEO / i18n | P | não verificado (Médio/Baixo) |
| HOME-049 | Baixo | Copy | P | não verificado (Médio/Baixo) |
| HOME-050 | Baixo | Copy | P | não verificado (Médio/Baixo) |
| HOME-051 | Baixo | Links externos | P | não verificado (Médio/Baixo) |
| HOME-052 | Baixo | Performance | P | não verificado (Médio/Baixo) |
| HOME-053 | Baixo | Responsivo | P | não verificado (Médio/Baixo) |
| HOME-054 | Baixo | Peso morto | P | não verificado (Médio/Baixo) |
| HOME-055 | Baixo | Performance (render) | P | não verificado (Médio/Baixo) |
| HOME-056 | Baixo | Manutenibilidade | M | não verificado (Médio/Baixo) |
| HOME-057 | Baixo | Responsivo (não reativo) | P | não verificado (Médio/Baixo) |
| HOME-058 | Baixo | Dialog / foco | M | não verificado (Médio/Baixo) |
| HOME-059 | Baixo | i18n / rótulos | P | não verificado (Médio/Baixo) |
| HOME-060 | Baixo | Nome acessível | P | não verificado (Médio/Baixo) |
| HOME-061 | Baixo | Visual / tema | P | não verificado (Médio/Baixo) |
| HOME-062 | Baixo | Semântica | P | não verificado (Médio/Baixo) |
| HOME-063 | Baixo | Estilo (anti-slop) | P | não verificado (Médio/Baixo) |
| HOME-064 | Baixo | Performance / alt | M | não verificado (Médio/Baixo) |
| HOME-065 | Baixo | Contraste | P | não verificado (Médio/Baixo) |
| HOME-066 | Baixo | Scroll | P | não verificado (Médio/Baixo) |
| HOME-067 | Baixo | Tema / hidratação | P | não verificado (Médio/Baixo) |
| HOME-068 | Baixo | Áudio / semântica | P | não verificado (Médio/Baixo) |
| LEG-014 | Baixo | Bug funcional | P | não verificado (Médio/Baixo) |
| LEG-030 | Baixo | Feedback de erro | P | não verificado (Médio/Baixo) |
| LEG-036 | Baixo | Dependência morta | P | não verificado (Médio/Baixo) |
| LEG-037 | Baixo | Tipografia | P | não verificado (Médio/Baixo) |
| LEG-047 | Baixo | Estrutura de títulos | P | não verificado (Médio/Baixo) |
| LEG-048 | Baixo | Texto alternativo | P | não verificado (Médio/Baixo) |
| LEG-049 | Baixo | Affordance enganosa | P | não verificado (Médio/Baixo) |
| LEG-050 | Baixo | Código / estilo | P | não verificado (Médio/Baixo) |
| LEG-051 | Baixo | Código morto / fragmentação | P | não verificado (Médio/Baixo) |
| LEG-052 | Baixo | Duplicação de rota | P | não verificado (Médio/Baixo) |
| LEG-053 | Baixo | Rota órfã | P | não verificado (Médio/Baixo) |
| LEG-054 | Baixo | Entrada do usuário | P | não verificado (Médio/Baixo) |
| LEG-055 | Baixo | Sobreposição visual | P | não verificado (Médio/Baixo) |
| PAG-064 | Baixo | Experiências: salto de nível de título | P | não verificado (Médio/Baixo) |
| PAG-065 | Baixo | Experiências: destaque só por cor | P | não verificado (Médio/Baixo) |
| PAG-066 | Baixo | Blob decorativo (anti-AI-slop) | P | não verificado (Médio/Baixo) |
| PAG-067 | Baixo | Animação acima de 400ms | P | não verificado (Médio/Baixo) |
| PAG-068 | Baixo | Três famílias de fonte | P | não verificado (Médio/Baixo) |
| PAG-069 | Baixo | Ícones SVG decorativos sem `aria-hidden` | P | não verificado (Médio/Baixo) |
| PAG-070 | Baixo | Emoji como ícone | P | não verificado (Médio/Baixo) |
| PAG-071 | Baixo | Código duplicado e morto (projetos) | P | não verificado (Médio/Baixo) |
| PAG-072 | Baixo | Carregamento sequencial de ícones | P | não verificado (Médio/Baixo) |
| PAG-073 | Baixo | Texto truncado sem título | P | não verificado (Médio/Baixo) |
| PAG-074 | Baixo | Cards clicáveis sem ação | P | não verificado (Médio/Baixo) |
| PAG-075 | Baixo | Experiências: refetch por idioma inexistente | P | não verificado (Médio/Baixo) |
| PAG-076 | Baixo | Experiências: chamadas em série por repo | P | não verificado (Médio/Baixo) |
| PAG-077 | Baixo | Experiências: espaço inferior excessivo | P | não verificado (Médio/Baixo) |
| PAG-078 | Baixo | Modal: alvo de toque de 40px | P | não verificado (Médio/Baixo) |
| PAG-079 | Baixo | Links externos sem aviso de nova aba | P | não verificado (Médio/Baixo) |
| PAG-080 | Baixo | `/cv`: `lang` não validado e `useSearchParams` sem Suspense | P | não verificado (Médio/Baixo) |
| PAG-081 | Baixo | Constelação: dourado sem legenda | P | não verificado (Médio/Baixo) |
| PAG-082 | Baixo | Solar: legenda com emoji de planeta | P | não verificado (Médio/Baixo) |
| PAG-083 | Baixo | Solar: ícone com caminho diferente | P | não verificado (Médio/Baixo) |
| PAG-084 | Baixo | Órfão: geometria recriada a cada render | P | não verificado (Médio/Baixo) |
| PAG-085 | Baixo | Pulso de hover de mesmo nome do grupo | P | não verificado (Médio/Baixo) |
| PAG-086 | Baixo | Projetos: índice do modal com id possivelmente indefinido | P | não verificado (Médio/Baixo) |
| PAG-087 | Baixo | Constelação: texto do tooltip com cor baixa (limite) | P | não verificado (Médio/Baixo) |
| PAG-088 | Baixo | Tecnologias: tradução zh da citação | P | não verificado (Médio/Baixo) |
| PAG-090 | Baixo | API: DDL a cada POST e `catch` vazio | P | não verificado (Médio/Baixo) |
| PAG-091 | Baixo | API: remetente de teste | P | não verificado (Médio/Baixo) |
| PAG-093 | Baixo | Contatos: número do WhatsApp troca após carregar | P | não verificado (Médio/Baixo) |

## HOME — Home v2.2 e componentes compartilhados


### HOME · Crítico (1)

| ID | Severidade | Categoria | Arquivo:linha | Evidência | Critério | Impacto no usuário | Recomendação | Esforço |
|---|---|---|---|---|---|---|---|---|
| HOME-001 | Crítico | Acessibilidade / teclado | src/components/v2/home/projects-spiral.tsx:239-256 e :253 | `<div className="absolute cursor-pointer group" ... onClick={onClick}>` sem role, tabIndex ou onKeyDown; cards não atuais com `pointerEvents: "none"` | WCAG 2.1.1 (A); 4.1.2 (A) | Quem usa teclado ou leitor de tela não abre nenhum projeto. O único atalho é o link "Ver todos", que fica oculto (HOME-026) | Trocar o card por `<button>` (ou link para a página do projeto) com aria-label = nome; tratar Enter e Espaço; girar o carrossel com setas; tirar pointerEvents none dos cards focáveis | M |

### HOME · Alto (24)

| ID | Severidade | Categoria | Arquivo:linha | Evidência | Critério | Impacto no usuário | Recomendação | Esforço |
|---|---|---|---|---|---|---|---|---|
| HOME-002 | Alto | Movimento | src/components/v2/home/marquee.tsx:29-31; src/app/globals.css:144-150 | `animate-marquee-right linear infinite`, 25–35 s, sem pausa | WCAG 2.2.2 (A) | Três faixas de texto em loop contínuo sem como parar | Pausar em hover/focus e ter botão de pausa; `prefers-reduced-motion` para parar a animação | P |
| HOME-003 | Alto | Semântica / link | src/components/v2/home/marquee.tsx:53-66 | `<Link href="/tecs" className="block ...">` envolve `<section>` com h2 e 42 termos | WCAG 2.4.4 (A); 4.1.2 (A) | O nome acessível do link vira a lista inteira de tecnologias; qualquer clique na faixa navega, inclusive ao rolar no toque | Manter só o título (ou um "Ver todas as tecnologias") como link; não envolver a section | P |
| HOME-004 | Alto | Feedback de status | src/components/v2/home/hero-v2.tsx:507-546 (também hero.tsx:509-546) | Estados "Pensando..." e resposta do chat sem role ou aria-live | WCAG 4.1.3 (AA) | Quem usa leitor de tela não fica sabendo que o robô está processando nem que respondeu | Envolver a bolha em `role="status" aria-live="polite"`; erro com aria-live assertive | P |
| HOME-005 | Alto | Nome acessível | src/components/v2/home/hero-v2.tsx:599-611; hero.tsx:600-612 | `<button ...><svg .../></button>` sem texto, aria-label ou title | WCAG 4.1.2 (A) | Botão de enviar sem nome: o leitor anuncia só "botão" | aria-label localizado ("Enviar", "Send", "Enviar", "Envoyer", "发送") | P |
| HOME-006 | Alto | Rótulo de campo | src/components/v2/home/hero-v2.tsx:585-598; hero.tsx:586-599 | `<textarea placeholder="Interaja comigo...">` sem label | WCAG 3.3.2 (A); 1.3.1 (A) | Placeholder some ao digitar e não serve de rótulo | `<label className="sr-only">` ou aria-label com a mesma frase | P |
| HOME-007 | Alto | Foco visível | src/components/v2/home/hero-v2.tsx:596 e :583; hero.tsx:597 e :584 | `outline-none` no textarea; foco indicado só pela troca de cor da borda do wrapper (`focus-within:border-cyan-400`) | WCAG 2.4.7 (AA); 1.4.11 (AA) a verificar | Foco do campo de chat quase invisível, sobretudo no tema claro | Tirar `outline-none` do textarea e aplicar `focus-visible:ring-2` no wrapper, com contraste ≥3:1 | P |
| HOME-008 | Alto | Áudio / controle do usuário | src/components/v2/home/hero-v2.tsx:261-263 (listeners globais), :226-236 (liga som e toca), :288-297 (autoplay se não mudo), :346 e :352 (fala cada resposta); mesmo padrão em hero.tsx:255-263, :283-291 | Qualquer clique, tecla ou toque em qualquer ponto da página desmuta e toca a voz; cada resposta é falada sem pedido | WCAG 1.4.2 (A): áudio que toca sozinho por mais de 3 s precisa de controle claro; Nielsen #3 | Quem apertou Tab ou clicou em outro lugar ouve a voz de repente; o TTS pode competir com o leitor de tela | Tocar só após clique explícito no botão de som; remover listeners globais; não falar respostas sem ação do usuário | M |
| HOME-009 | Alto | Estado de erro | src/components/v2/home/hero-v2.tsx:417-429; hero.tsx:490-502 | `isLoading` só vira false em `onLoad`; não há onError nem timeout no Spline | Nielsen #9 (diagnóstico de erro) | Se o `scene.splinecode` falhar, o usuário fica com spinner eterno sobre espaço vazio na primeira dobra | Timeout (ex.: 15 s) que troque o spinner por mensagem e fallback estático; tratar erro do Spline | P |
| HOME-010 | Alto | Performance (LCP) | src/components/v2/home/hero-v2.tsx:422-429; hero.tsx:495-502; public/scene.splinecode (1318 KB) | Cena 3D de 1,3 MB + runtime Spline/three carregados ao entrar na viewport, sem poster | Core Web Vitals (LCP, TBT) | A primeira dobra demora a ficar pronta no celular; o hero é provavelmente o LCP | Poster estático (WebP/AVIF) até o Spline; compactar a cena; carregar o runtime após idle | M |
| HOME-011 | Alto | SSR / CWV / SEO | src/app/client-layout.tsx:26 (com src/app/layout.tsx:28-30) | `if (!mounted) return null;` | Core Web Vitals (FCP, LCP); indexação a verificar | O HTML inicial de todas as rotas fica sem conteúdo: tela em branco até a hidratação; crawlers e leitores não veem nada no HTML | Remover o gate e renderizar children; resolver o tema com initialTheme/script; deixar só o que depende de window dentro de efeitos | M |
| HOME-012 | Alto | Idioma da página | src/app/layout.tsx:26; nenhuma atribuição de `documentElement.lang` em src/ | `<html lang="pt-br" className={rubik.className}>` fixo, mesmo com 5 idiomas no seletor | WCAG 3.1.1 (A); 3.1.2 (AA) | Com EN, ES, FR ou ZH selecionado, o leitor de tela pronuncia o conteúdo com voz em português | Atualizar `document.documentElement.lang` em `changeLanguage` (`switchers/language.tsx:39`) | P |
| HOME-013 | Alto | Navegação por teclado | src/app/layout.tsx:27-31; src/app/client-layout.tsx:28-33; src/app/v2.2/page.tsx:9 | Não há link "pular para o conteúdo"; `<main>` sem id | WCAG 2.4.1 (A) | Quem usa teclado precisa passar pelo cabeçalho e pelo chat a cada página | `<a href="#main" className="sr-only focus:not-sr-only">` e `<main id="main">` | P |
| HOME-014 | Alto | Movimento / reduced motion | src/app/globals.css (sem `prefers-reduced-motion`; grep em src/ = 0 ocorrências); src/app/styles.css:444; hero-v2.tsx:627-636; projects-spiral.tsx:573; intro-text.tsx:22-36 | Animações infinitas (indicador de scroll, bounce, marquee, pulse) e scroll-linked sem regra de redução | WCAG 2.2.2 (A) para infinitas; 2.3.3 (AAA) para scroll-linked | Pessoas com sensibilidade a movimento recebem animação contínua | Bloco global `@media (prefers-reduced-motion: reduce)` e `useReducedMotion()` do framer-motion na hero, intro e spiral | M |
| HOME-015 | Alto | Performance (INP / CPU) | src/components/v2/home/projects-spiral.tsx:116, :119, :124 | `rafId = requestAnimationFrame(calculateProgress)` dentro de calculateProgress, que também roda a cada evento de scroll; o cleanup cancela só o último id; setState a cada frame (:113, :128) | Performance (INP, CPU, bateria) | Cada scroll inicia uma nova cadeia de rAF que nunca para; CPU sobe e a rolagem engasga | Um único loop controlado por scroll com throttle; cancelar a cadeia no unmount; não fazer setState por frame | M |
| HOME-016 | Alto | Estado de erro / vazio | src/components/v2/home/projects-spiral.tsx:147-162 (erro retorna []); :499-507 | `if (loading \|\| projects.length === 0)` mostra "Loading..." sem fim | Nielsen #9 | Se a API falhar ou não houver projetos, o usuário vê "Loading..." para sempre | Estado de erro com "Tentar novamente" e estado vazio próprio; "Loading..." só durante o carregamento | P |
| HOME-017 | Alto | i18n | src/components/v2/home/projects-spiral.tsx:378, :467-468 (também projects-scroll.tsx:300, :330-331) | `language === "pt-BR" ? "Projetos" : ... : "Projects"`; language só recebe pt, en, es, fr, zh (`switchers/language.tsx:4`, `:17-19`) | Nielsen #4; WCAG 3.1.2 (AA) | Visitante de português vê "Projects" e "Click to explore" no título da seção | Trocar por `language === "pt"` / `"en"` | P |
| HOME-018 | Alto | Fluxo / CTA quebrado | src/components/v2/home/hero.tsx:434-447 (href="#approach", onClick com getElementById("approach")); src/app/v2.1/page.tsx (não monta V2Approach; approach.tsx:139 tem id="approach") | "Descubra mais" não rola para lugar nenhum em /v2.1 | Nielsen #3 (controle) e #4 (consistência) | Botão principal da hero não faz nada na rota v2.1 | Apontar para `#intro` (como hero-v2.tsx:459) ou montar a seção | P |
| HOME-019 | Alto | Contraste | src/components/v2/shared/footer.tsx:21, :47-48, :92-96 | `textMuted = text-black/30` (≈2,1:1) na descrição `text-lg` e no copyright | WCAG 1.4.3 (AA) | Texto de apresentação e direitos quase ilegível no tema claro, em todas as páginas que usam o footer | `text-black/70` no claro e `text-white/70` no escuro (≥4,5:1) | P |
| HOME-020 | Alto | Contraste | src/components/v2/home/marquee.tsx:49, :56 | label `text-xs` com `text-black/30` (≈2,1:1) e `text-white/30` (≈2,4:1) | WCAG 1.4.3 (AA) | Rótulo "Tech Stack" (identifica a seção) difícil de ler | Subir para /60 ou /70 | P |
| HOME-021 | Alto | Contraste | src/components/v2/home/hero.tsx:369, :421, :557; hero-v2.tsx:375, :558 | `textMuted = text-black/50` (≈4,0:1, abaixo de 4,5) em subtítulos e no corpo do balão | WCAG 1.4.3 (AA) | "Designer & Desenvolvedor" e o texto do balão abaixo do mínimo no tema claro | `text-black/70` | P |
| HOME-022 | Alto | Contraste | src/components/v2/home/projects-spiral.tsx:525 (text-black/30, text-xs); :570 e :576 (text-black/20, text-[10px]) | "Clique para explorar" e "SCROLL" | WCAG 1.4.3 (AA) | Instrução essencial do carrossel quase invisível (≈2,1:1 e ≈1,6:1) | Subir para /60 e tamanho ≥12px | P |
| HOME-023 | Alto | Teclado / região rolável | src/components/v2/home/hero-v2.tsx:541 (`max-h-16 overflow-y-auto`); hero.tsx:543 (`max-h-40 overflow-y-auto`) | Região com rolagem sem tabIndex | WCAG 2.1.1 (A) | Resposta longa do robô fica cortada e não rola por teclado | Tirar o limite de altura ou pôr tabIndex=0 com role="region" e aria-label | P |
| HOME-024 | Alto | Contraste sobre imagem | src/components/v2/home/projects-spiral.tsx:326-331 (h3 branco com textShadow), :358 (text-white/70 text-xs), :299 (overlay só nos cards não atuais) | Título e legenda brancos sobre foto sem overlay no card atual | WCAG 1.4.3 (AA), a verificar (depende das imagens) | Nome do projeto pode ficar ilegível em fotos claras | Gradiente escuro fixo no rodapé do card, não só nos não atuais | M |
| HOME-025 | Alto | Movimento / mídia | src/components/v2/home/projects-spiral.tsx:192-216 (play no atual), :275-282 (video muted loop) | Vídeo em loop tocando sozinho no card atual, sem controle | WCAG 2.2.2 (A), a verificar (só se houver mp4 nas imagens do projeto) | Vídeo em movimento sem pausa ao lado de outros conteúdos | Botão de pausa no card ou não tocar automaticamente | P |

### HOME · Médio (19)

| ID | Severidade | Categoria | Arquivo:linha | Evidência | Critério | Impacto no usuário | Recomendação | Esforço |
|---|---|---|---|---|---|---|---|---|
| HOME-026 | Médio | Foco oculto | src/components/v2/home/projects-spiral.tsx:584-595 | `initial opacity 0`, `animate opacity progress > 0.94 ? 1 : 0`, com o Link sempre no DOM | WCAG 2.4.7 (AA) | Tab cai em link invisível antes do rodapé | `visibility: hidden` ou `inert` enquanto oculto | P |
| HOME-027 | Médio | Estrutura de títulos | src/components/v2/home/projects-spiral.tsx:522-524 | "Projetos" é `<p>`; a seção não tem h2 | WCAG 1.3.1 (A); 2.4.6 (AA) | Leitor de tela pula a seção de projetos na lista de títulos | Trocar por h2 com a mesma classe | P |
| HOME-028 | Médio | Alvo de toque | src/components/v2/home/hero-v2.tsx:605 (w-6 h-6 = 24px); hero.tsx:606 (w-7 = 28px); hero-v2.tsx:433-439 (p-2 + ícone 16px ≈ 32px); hero.tsx:466-472 (≈38px); hero-v2.tsx:483, :489, :495 (text-[10px] px-3 py-2 ≈ 28–30px) | WCAG 2.5.8 (AA) passa só com ≥24px; a recomendação é 44px | Dedos erram o botão de enviar e os CTAs laterais | min-h-11 e min-w-11 (44px) em enviar, som e CTAs | P |
| HOME-029 | Médio | Nome / estado | src/components/v2/home/hero-v2.tsx:433-439; hero.tsx:466-472 | Botão de som só com `title`, sem aria-label nem aria-pressed; estado só pelo ícone | WCAG 4.1.2 (A) | Leitor de tela não informa se o som está ligado | aria-label fixo e `aria-pressed={!isMuted}` | P |
| HOME-030 | Médio | Legibilidade | src/components/v2/home/hero.tsx:391 (text-[10px]); hero.tsx:627 e hero-v2.tsx:625 (text-[8px] "Scroll"); hero-v2.tsx:483, :489, :495 (text-[10px]); projects-spiral.tsx:522, :576 | Textos de 8 a 10px | WCAG 1.4.4 (AA); Nielsen #8 | Rótulos quase ilegíveis em telas de 320–390px | Mínimo text-xs (12px) | P |
| HOME-031 | Médio | Tipografia responsiva | src/app/globals.css:42-45 (`:root{font-size:80%}` em ≤640px) | Tailwind usa rem: text-xs vira ≈9,6px e text-sm ≈11,2px no mobile | WCAG 1.4.4 (AA); Nielsen #8 | O corpo do chat (text-xs, hero-v2.tsx:541) fica ≈9,6px em 320–640px | Remover a redução global e usar clamp() por viewport | M |
| HOME-032 | Médio | Responsivo (2560px) | src/app/globals.css:89-99 (150% em ≥1440; 170% em ≥2560); tailwind.config.ts:19-22 (screens 2k/4k); hero.tsx:400 (2xl:text-8xl) | rem escala em 1440 e 2560, e os breakpoints customizados não batem com o 2xl padrão | WCAG 1.4.10 (a verificar); consistência | Em 1440px o texto e os espaçamentos ficam ~1,5x; blocos com largura fixa (ex.: cards de 560px) não acompanham | Padronizar a escala e os breakpoints; testar 1280, 1440, 1920 e 2560 | M |
| HOME-033 | Médio | Reflow / scroll horizontal | src/app/globals.css:101-105 (`html{width:calc(100vw - 17px)}` em ≥768px) e :19 (`overflow-x: hidden`) | Largura fixa que desconta a scrollbar, com corte horizontal | WCAG 1.4.10 (AA), a verificar em zoom 400% e 320px | Com zoom ou scrollbar overlay, conteúdo cortado sem barra para alcançá-lo | Remover a largura fixa e usar 100% | P |
| HOME-034 | Médio | Sobreposição | src/components/v2/home/hero-v2.tsx:389 (h1 z-0, pointer-events-none) e :416 (canvas z-10) | Nome grande sob o canvas 3D | WCAG 1.4.3 a verificar | O nome é parcialmente coberto pelo modelo; o contraste depende do fundo | Tirar o nome da área do canvas ou dar fundo sólido | M |
| HOME-035 | Médio | Contraste (texto grande) | src/components/v2/home/hero.tsx:404 (`textSubtle = text-white/20` em "Edson") | ≈1,7:1 no tema escuro | WCAG 1.4.3 (texto grande exige 3:1) | Parte do nome quase invisível | `text-white/50` | P |
| HOME-036 | Médio | Contraste (número) | src/components/v2/home/projects-spiral.tsx:530 (text-black/10; white/40) | Contador "01" com ≈1,25:1 no tema claro | WCAG 1.4.3 (AA), se for informação | Posição no carrossel quase invisível | `text-black/40` | P |
| HOME-037 | Médio | Controle / navegação | src/components/v2/home/projects-spiral.tsx:486-497 (200–350vh sticky); intro-text.tsx:81 (h-[200vh]) | Rolagem vertical controla rotação e fades; não há alternativa com botões | Nielsen #3 (controle) e #7 (flexibilidade) | Quem não usa roda de mouse precisa de muito scroll | Botões anterior e próximo que disparam a mesma animação; reduzir a altura | M |
| HOME-038 | Médio | Movimento / scroll | src/components/v2/home/hero-v2.tsx:459-480 (rAF de 800ms, easeOutCubic, headerHeight 80 fixo) vs src/app/globals.css:6 (`scroll-behavior: smooth`) | Animação manual de scroll sem reduced motion e com altura de header fixa | WCAG 2.3.3 (AAA); Nielsen #7 | Duas animações de scroll competindo; header de 80px quebra em outros tamanhos | `scrollIntoView` com `behavior` que respeite reduced motion; `scroll-margin-top` | P |
| HOME-039 | Médio | i18n | src/components/v2/home/hero-v2.tsx:438 (title do botão de som) | es, fr e zh recebem "Enable audio" / "Mute" | Nielsen #4; WCAG 3.1.2 (AA) | Tooltip em inglês para quem usa francês ou espanhol | Mapear os 5 idiomas como em hero.tsx:472 | P |
| HOME-040 | Médio | i18n | src/components/v2/home/hero.tsx:458; hero-v2.tsx:497 ("Contato & CV" fixo) | Texto em português em EN, ES, FR e ZH | Nielsen #4 | Mistura de idiomas no CTA | Chave de tradução | P |
| HOME-041 | Médio | i18n / copy | src/components/v2/home/hero-v2.tsx:595 ("Interactúa comigo"); hero.tsx:596 (correto: "conmigo") | Pronome português no placeholder em espanhol | Nielsen #4; qualidade de copy | Erro visível para quem usa espanhol | Corrigir para "conmigo" | P |
| HOME-042 | Médio | Lógica do chat | src/components/v2/home/hero-v2.tsx:305 e :313; listas hero-v2.tsx:106 e :112-113 (inclui "no") | Matching por substring: "no" casa com "nome", "nosso" | Nielsen #5 (prevenção de erros) | "Qual o nome do projeto?" recebe "Sem problemas!" como resposta de recusa | Comparar por palavra inteira (regex com \b) | P |
| HOME-043 | Médio | Performance (rede) | src/components/v2/home/projects-spiral.tsx:26-37 | Para cada card, até 6 requisições HEAD sequenciais (.mp4, .png, .webm, .mov, .gif, .jpg) antes de mostrar a imagem | Core Web Vitals (LCP da seção) | Até 36 requisições para 6 projetos; cards demoram a aparecer | Usar `imageUrls` que a API já devolve; não sondar extensões | P |
| HOME-044 | Médio | Estilo (anti-slop) | src/app/layout.tsx:8-11 (Rubik); src/app/styles.css:9-10 (Poppins declarada, nunca carregada); font-mono em hero.tsx:391, intro-text.tsx:89, projects-spiral.tsx:522 | Três famílias (Rubik, Poppins que cai para fallback, mono) e rótulos uppercase com tracking .3em em toda seção | Anti-slop #10 (mais de 2 famílias); Nielsen #4 | Hierarquia inconsistente; Poppins cai no padrão do sistema | Carregar só Rubik; remover Poppins; usar mono num único padrão | P |

### HOME · Baixo (24)

| ID | Severidade | Categoria | Arquivo:linha | Evidência | Critério | Impacto no usuário | Recomendação | Esforço |
|---|---|---|---|---|---|---|---|---|
| HOME-045 | Baixo | Estilo (anti-slop) | src/components/v2/home/projects-spiral.tsx:270 (shadow-2xl shadow-black/70) | Sombra pesada nos cards | Anti-slop #10 | Visual genérico | `shadow-md` ou `shadow-lg` | P |
| HOME-046 | Baixo | Tailwind | tailwind.config.ts:17 (`'amarelo': 'FFC700'`, sem #) | Cor inválida; a classe é ignorada (sem uso hoje em src/) | Anti-slop #10 (regra do tailwind) | Nenhum hoje; quem usar `text-amarelo` não vê cor | Adicionar `#` | P |
| HOME-047 | Baixo | CSS | src/app/globals.css:11 (`--font-subtitle: 'adelphi-pe-variable, sans-serif;';`) | Aspas erradas e variável não usada | — | Nenhum (código morto) | Remover | P |
| HOME-048 | Baixo | SEO / i18n | src/app/layout.tsx:14-15 | Metadata em inglês ("Portfolio of a Web Developer") com título em português e `lang="pt-br"` | a verificar | Prévias de compartilhamento em inglês | Metadata localizada (generateMetadata) | P |
| HOME-049 | Baixo | Copy | src/components/v2/home/hero-v2.tsx:59 e hero.tsx:60 ("只需要输入想。") | Frase em chinês incompleta (verificar com falante nativo) | — | Copy estranho em ZH | Revisar copy | P |
| HOME-050 | Baixo | Copy | src/components/v2/home/hero.tsx:53 e :91; hero-v2.tsx:52 e :90 ("comment il lead") | Anglicismo em francês | — | Pouco natural para quem lê francês | "comment il dirige" | P |
| HOME-051 | Baixo | Links externos | src/components/v2/shared/footer.tsx:71-80 (target _blank sem aviso); :81-86 ("Email") | Link que abre nova aba sem indicação; texto genérico | WCAG 2.4.4 (boa prática) | Surpresa ao abrir nova aba | "(abre em nova aba)" no texto ou ícone com aria-label | P |
| HOME-052 | Baixo | Performance | src/app/globals.css:107-109 (`body { transition: all .4s }`) | Transição em todas as propriedades do body | — | Repaints desnecessários | Remover ou limitar a propriedades específicas | P |
| HOME-053 | Baixo | Responsivo | src/components/v2/home/hero.tsx:377 (`h-[calc(100vh-4.5rem)]`); hero-v2.tsx:382 (`h-[calc(100vh-6rem)]`) | 100vh fora das classes hero-mobile (que usam dvh) | a verificar (iOS) | Cortes perto do chat em barras de navegador móvel | Usar dvh | P |
| HOME-054 | Baixo | Peso morto | src/app/styles.css:429-446 + public/images/rain-nobg.png (1241 KB) | Fundo usado só em src/app/legacy/Experiences/page.tsx:34 | — | Nenhum na home; peso morto no repositório | Mover para legacy ou remover | P |
| HOME-055 | Baixo | Performance (render) | src/components/v2/home/hero.tsx:379-382; hero-v2.tsx:383-386 | Filtro feTurbulence em SVG inline cobrindo a seção inteira | — | Custo de GPU em telas grandes | Imagem de ruído pré-renderizada | P |
| HOME-056 | Baixo | Manutenibilidade | src/components/v2/home/hero.tsx:25-105 e hero-v2.tsx:25-103 (welcomePhrases, affirmations, negations duplicados) | Copy duplicado em dois arquivos | — | Divergência de texto entre v2.1 e v2.2 | Mover para src/data | M |
| HOME-057 | Baixo | Responsivo (não reativo) | src/components/v2/home/projects-spiral.tsx:484 e :486-487 | `window.innerWidth` lido no render e no useMemo | — | headerOffset e sectionHeight não atualizam ao girar o celular | Estado com listener de resize | P |
| HOME-058 | Baixo (não montado; Alto se montado) | Dialog / foco | src/components/v2/home/projects-scroll.tsx:157-165 e :174-181 | Overlay sem role="dialog" nem aria-modal nem foco; botão fechar sem aria-label | WCAG 4.1.2 (A); 2.4.3 (A) | — | role="dialog", aria-modal, foco no botão de fechar, aria-label | M |
| HOME-059 | Baixo (não montado) | i18n / rótulos | src/components/v2/home/projects-scroll.tsx:210 (`String(6)`), :265 ("Visitar"), :281 ("Source"), :399 ("GH") | Total fixo em 6; textos fixos em PT e EN; "GH" como nome do link | WCAG 2.4.4; Nielsen #4 | — | `projects.length` e chaves de tradução | P |
| HOME-060 | Baixo (não montado; Alto se montado) | Nome acessível | src/components/v2/shared/nav.tsx:81-95 e :98-104 | Botão de tema e hambúrguer sem aria-label; hambúrguer sem aria-expanded nem aria-controls; `<nav>` sem nome | WCAG 4.1.2 (A) | — | aria-label e aria-expanded | P |
| HOME-061 | Baixo (não montado) | Visual / tema | src/components/v2/shared/nav.tsx:36 (`menuBg = "bg-white/95"` fixo) | Menu mobile branco também no tema escuro | Nielsen #4 | — | Usar bgClass do tema | P |
| HOME-062 | Baixo (não montado) | Semântica | src/components/v2/home/sticky-phrases.tsx:160-165 | Glow repete o texto da palavra sem aria-hidden | WCAG 1.3.1 (A) | — | aria-hidden="true" no glow | P |
| HOME-063 | Baixo (não montado) | Estilo (anti-slop) | src/components/v2/home/sticky-phrases.tsx:177-180 (#22d3ee→#a78bfa; #2563eb→#7c3aed) e :180 (`gradientShift 3s ease infinite`) | Gradiente azul→violeta no texto e animação infinita | Anti-slop #1 e #2; WCAG 2.2.2 (A) | — | Cor sólida com contraste; sem loop | P |
| HOME-064 | Baixo (não montado) | Performance / alt | src/components/v2/home/sticky-phrases.tsx:223 e :284-296 (3×280vh + espaçadores); src/components/v2/home/approach.tsx:84-89 (alt={section.title}, sem sizes) | Scroll de ~1000vh; alt genérico ("Front-End"); imagens sem sizes | Core Web Vitals; WCAG 1.1.1 (A) | — | Reduzir altura; alt descritivo; sizes | M |
| HOME-065 | Baixo (não montado) | Contraste | src/components/v2/home/approach.tsx:116 (text-lg, text-black/50 ≈4,0:1), :129-130 (text-black/20, text-black/30) | Corpo e rótulos abaixo do mínimo no tema claro | WCAG 1.4.3 (AA) | — | Subir para /70 | P |
| HOME-066 | Baixo (não montado) | Scroll | src/components/v2/shared/smooth-scroll.tsx:12-19 (Lenis) + src/app/globals.css:6 (`scroll-behavior: smooth`) + smooth-scroll.tsx:30-40 (efeito duplicado) | Dois motores de smooth scroll; sem reduced motion | Nielsen #7 | — | Escolher um e respeitar reduced motion | P |
| HOME-067 | Baixo (não montado) | Tema / hidratação | src/components/v2/shared/theme-provider.tsx:17-23 (localStorage no initializer) e :14 (useV2Theme); tema real em src/app/client-layout.tsx:29 | Segundo sistema de tema (chave "v2-theme"); risco de hidratação divergente | Nielsen #4 | — | Remover ou unificar com switchers | P |
| HOME-068 | Baixo (não montado; Alto se montado) | Áudio / semântica | src/components/home/3d-model.tsx:13 e :17 (playWelcome ao carregar), :21 (`<main>` duplicado), :22 (`w-[100vw] h-[100vh]`), :29-34 (canvas sem nome) | Voz automática sem controle; segundo `<main>`; 3D sem role nem label | WCAG 1.4.2 (A); 1.1.1 (A); 1.3.1 (A) | — | Remover o autoplay; trocar `<main>` por `<section>`; role e label no 3D | P |

## PAG — Páginas internas v2 (projetos, experiências, contatos, tecnologias)


### PAG · Crítico (4)

| ID | Severidade | Categoria | Arquivo:linha | Evidência | Critério | Impacto no usuário | Recomendação | Esforço |
|---|---|---|---|---|---|---|---|---|
| PAG-001 | Crítico | Formulário / feedback | `src/components/v2/contacts/page.tsx:127-144` e `:202` | Validações fazem `setErrorMessage(...)` sem `setStatus("error")`. O banner só renderiza com `status === "error" && errorMessage` (`:202`), então o erro nunca aparece | 3.3.1; Nielsen #1, #9 | Clicar em Enviar com campo vazio ou e-mail inválido não mostra nada. Usuário acha que o botão quebrou | Separar estado de validação. Mostrar erro por campo com `aria-invalid` e `aria-describedby`, e resumo com `role="alert"` | P |
| PAG-002 | Crítico | Formulário / a11y | `contacts/page.tsx:223-225`, `:234-236`, `:245-246` | `<label>` sem `htmlFor`; `<input>`/`<textarea>` (`:224`, `:235`, `:246`) sem `id` nem `name` | 1.3.1; 3.3.2; 4.1.2 | Leitor de tela anuncia campos sem nome. Campos não são associados aos rótulos | Ligar `htmlFor` a `id` em cada campo; adicionar `name` | P |
| PAG-003 | Crítico | Alternativa textual (3D) | `constellation-view.tsx:367-373`; `solar-system.tsx:427-455`; `tecs-test.tsx:183-186` | `<Canvas>` sem `aria-label`, `role` ou lista equivalente. Todo o conteúdo das tecnologias fica só no canvas | 1.1.1; 2.1.1 | Usuário de leitor de tela ou teclado não acessa nenhum dado das tecnologias nessas visualizações | Lista acessível equivalente (reusar a grade de `/tecs`) ao lado de cada canvas, com o mesmo conteúdo | M |
| PAG-004 | Crítico | Teclado (3D e hover) | `constellation-view.tsx:110-120`; `solar-system.tsx:130`, `:218`; `circuit-view.tsx:73-80` e `:141-152` | Seleção só por `onPointerOver`, `onClick` em mesh e `onMouseEnter`. Sem `tabIndex`, sem `onKeyDown`. Detalhe do circuito só aparece com `isHovered` | 2.1.1 | Quem navega só por teclado não vê detalhe de nenhuma tecnologia nessas views | Itens focáveis com roving tabindex, Enter para selecionar e painel de detalhe que abre com foco | G |

### PAG · Alto (32)

| ID | Severidade | Categoria | Arquivo:linha | Evidência | Critério | Impacto no usuário | Recomendação | Esforço |
|---|---|---|---|---|---|---|---|---|
| PAG-005 | Alto | Teclado (cards) | `projects/page.tsx:370-371`, `:434-435`, `:476-483` | Cards são `motion.div` com `onClick` e `cursor-pointer`, sem `role`, `tabIndex` ou tecla. Afeta os três tipos de card de projeto | 2.1.1; 4.1.2 | Projetos não abrem por teclado | Trocar por `<button>` (ou `<a>` quando houver URL) e manter o `onClick` | P |
| PAG-006 | Alto | Modal (semântica) | `project-modal.tsx:127`, `:161-168` | Raiz do modal é `motion.div` com `fixed inset-0 z-[9999]`, sem `role="dialog"`, `aria-modal="true"` nem `aria-labelledby` | 4.1.2; prática APG (dialog) | Leitor de tela não anuncia que é um diálogo, e o conteúdo atrás segue acessível | `role="dialog" aria-modal="true" aria-labelledby` apontando para o `h2` (`:228`) | P |
| PAG-007 | Alto | Modal (foco) | `project-modal.tsx:127-158`; `projects/page.tsx:282-290` | Sem foco inicial no modal, sem trap de Tab, sem retorno de foco ao card de origem. `onClose` só desmonta (`:288`) | 2.4.3; prática APG | Tab sai do modal para a página de trás. Ao fechar, o foco vai para o `body` | Focar o botão fechar na abertura, prender Tab dentro do modal e restaurar foco ao card no fechamento | M |
| PAG-008 | Alto | Modal (botões sem nome) | `project-modal.tsx:177-184`; `:314-321` | Botões de fechar contêm só `<svg>`, sem `aria-label` | 4.1.2; 1.1.1 | Leitor anuncia "botão" sem nome | `aria-label` traduzido ("Fechar" / "Close") | P |
| PAG-009 | Alto | Modal (mídia) | `project-modal.tsx:186-188` | `<div onClick={() => setMediaFullscreen(true)}>` com `cursor-pointer`, sem `role`, `tabIndex` ou tecla | 2.1.1 | Teclado não amplia a imagem | Trocar por `<button aria-label="Ampliar imagem">` | P |
| PAG-010 | Alto | i18n (CTA do modal) | `project-modal.tsx:281`, `:297` | "Visitar" (pt) e "Source" (en) fixos para todos os idiomas. O modal nem lê `language` | Nielsen #2 | Ações principais em idioma errado para fr, es e zh | Usar dicionário de idioma (ver PAG-025) | P |
| PAG-011 | Alto | Contraste (modal, tema claro) | `project-modal.tsx:246-262` (ex.: `:247`, `:251`) | Chips no tema claro: `text-yellow-400` sobre branco = 1.53:1; `text-cyan-400` = 1.81:1; texto de 10px | 1.4.3 | Tags de skill ilegíveis no tema claro | Usar tons 700 no claro (ex.: `text-amber-700`, `text-cyan-700`) | P |
| PAG-012 | Alto | Contraste (global, texto de apoio) | `projects/page.tsx:169`, `:215`, `:228`; `experiences/page.tsx:79`, `:174`, `:219`, `:302`; `contacts/page.tsx:66`, `:89`; `tecs/page.tsx:48`, `:78` | `text-white/30` a `/40` no escuro dá 2.46 a 3.66:1; `text-black/30` a `/40` no claro dá 2.11 a 2.85:1. Usado em subtítulos, rótulos e descrições (`text-xs`) | 1.4.3 | Texto de apoio e subtítulos difíceis de ler, com pior caso em 10–12px | Subir para `/60` no escuro e `/70` no claro, ou usar tokens com contraste ≥4.5:1 | P |
| PAG-013 | Alto | Contraste (inputs) | `contacts/page.tsx:182-183` | Placeholder `placeholder-white/20` = 1.66:1 (escuro) e `placeholder-black/20` = 1.61:1 (claro). Borda `border-white/10` = 1.20:1 e `border-black/10` = 1.25:1 | 1.4.3; 1.4.11 | Campos não são percebidos como campos. Placeholder é a única dica | Borda ≥3:1 (ex.: `/30` ou cor de borda sólida). Não usar placeholder como rótulo | P |
| PAG-014 | Alto | Foco (formulário) | `contacts/page.tsx:228`, `:239`, `:250`, `:184` | `outline-none` com troca só de borda (`focus:border-cyan-400/50`). Contraste da mudança é baixo | 2.4.7; 1.4.11 | Foco do teclado quase invisível no formulário | `focus-visible:ring-2` com cor de alto contraste, sem `outline-none` | P |
| PAG-015 | Alto | Status (live region) | `contacts/page.tsx:202-220` e `:97-106` | Banners de erro e sucesso e o badge "Copiado!" não têm `role="alert"` nem `role="status"` | 4.1.3 | Erro, sucesso e cópia não são anunciados a quem usa leitor de tela | `role="alert"` no erro e `role="status"` no sucesso e no badge | P |
| PAG-016 | Alto | Mensagens de erro (i18n e clareza) | `contacts/page.tsx:163`, `:169-171`; `src/app/api/contact/route.ts:37`, `:44`, `:51`, `:58`, `:65`, `:94`, `:100` | Mensagens do servidor só em português e exibidas em qualquer idioma (`throw new Error(data.error)`). Falha de rede mostra `error.message` técnico ("Failed to fetch") ou erro de JSON | 3.3.1; Nielsen #2, #9 | Em EN/ES/FR/ZH o usuário lê português ou jargão técnico | Retornar código de erro na API e mapear para texto traduzido no cliente | M |
| PAG-017 | Alto | Validação nativa x customizada | `contacts/page.tsx:201`, `:236` | `<form>` sem `noValidate` e `type="email"` com validação própria. A bolha nativa usa o idioma do navegador e pode divergir da regra JS | 3.3.1; Nielsen #5 | Duas mensagens de erro diferentes, uma no idioma do navegador | `noValidate` no form e validação só pelo JS | P |
| PAG-018 | Alto | Estados de erro (projetos) | `projects/page.tsx:131-163` (`:157`) | Falha em `/api/projects` ou `/api/github/stats` só vai para `console.error`. Não há estado de erro nem retry. Stats mostram "0" (`:222-224`) | Nielsen #9 | Página vazia sem explicação, parece que não há projetos | Estado de erro com mensagem e botão "tentar de novo" | P |
| PAG-019 | Alto | Erro mascarado como vazio (experiências) | `experiences/page.tsx:246-247`, `:272-276`, `:349`, `:366` | Se a API falha, `setExperiences([])` (vem de `Array.isArray` falso). Tela mostra "No experiences found." | Nielsen #9 | Usuário conclui que não há conteúdo, em vez de que houve falha | Distinguir erro de vazio (`ok` na resposta) e oferecer retry | P |
| PAG-020 | Alto | Abas sem semântica | `experiences/page.tsx:310-330` e duplicado em `:381-400` | Abas são `<button>` sem `role="tablist"`, `role="tab"`, `aria-selected` nem `aria-controls`. Há um segundo conjunto idêntico no rodapé (`:378-403`) | 4.1.2; 1.3.1 | Estado da aba não é anunciado, e o controle aparece duas vezes | `role="tablist"` / `tab` / `tabpanel`, `aria-selected`. Remover o conjunto do rodapé | P |
| PAG-021 | Alto | Movimento (reduced motion) | Ausente em `src/` (grep). Ex.: `projects/page.tsx:165-166`, `:208-209`; `experiences/page.tsx:111-113`; `constellation-view.tsx:52-56` | Nenhum `prefers-reduced-motion`, `motion-reduce:` nem `MotionConfig`. Loops infinitos (`experiences/page.tsx:112`: `repeat: Infinity`) e parallax de scroll | 2.2.2 (loops); 2.3.3 (AAA) | Usuário com sensibilidade a movimento não tem como desligar | `<MotionConfig reducedMotion="user">` no layout e pausar `useFrame` quando reduzido | M |
| PAG-022 | Alto | Idioma do documento | `src/app/layout.tsx:26`; `src/components/switchers/language.tsx:4` | `<html lang="pt-br">` fixo. Os 5 idiomas são trocados no cliente, mas nada atualiza `document.documentElement.lang` (grep vazio) | 3.1.1; 3.1.2 | Leitor de tela lê conteúdo em inglês ou espanhol com voz e regras de português | Atualizar `document.documentElement.lang` ao trocar o idioma (no `changeLanguage`) | P |
| PAG-023 | Alto | Seletor de idioma sem nome | `src/components/switchers/language-selector.tsx:12-23` | MUI `Select` sem `aria-label` nem `InputLabel` associado | 4.1.2; 3.3.2 | Controle de idioma sem nome para leitor de tela | `aria-label="Idioma"` (traduzível) | P |
| PAG-024 | Alto | Botões de ícone sem nome | `src/components/switchers/theme-toggle.tsx:8`; `src/components/v2/shared/nav.tsx:81-100` (a verificar) | `<button onClick={toggleTheme}>` sem `aria-label` ou `title` no trecho lido. Botão de menu no nav também (a verificar o conteúdo interno) | 4.1.2 | Botões de tema e menu podem ser anunciados sem nome | `aria-label` e, no toggle, `aria-pressed` | P |
| PAG-025 | Alto | i18n (v2 inteiro) | `contacts/page.tsx:190-198`, `:325-328`; `experiences/page.tsx:127`, `:145`, `:231-235`; `projects/page.tsx:180-191`, `:277`; `tecs/page.tsx:50-55`; `src/data/translations/*.ts` | Componentes v2 não importam `src/data/translations/*` (grep: só `legacy` e v1). Textos são ternários inline, e fr/zh caem em inglês | Nielsen #2; 3.1.2 | Quem usa fr ou zh vê inglês em muitos pontos. O dicionário existe mas não é usado | Centralizar o dicionário v2 (ou reutilizar `translations/*`) e usar um `t()` único | M |
| PAG-026 | Alto | Visualização solar (HUD) | `solar-system.tsx:482-498` (`:486`, `:489-491`, `:483`) | Instruções em 7–8px e cor `rgba(255,120,0,0.2)`: contraste 1.30:1 sobre `#0a0010`. Texto em pt fixo ("CLIQUE NO SOL PARA ENTRAR", "sóis", "planetas") e "Solar System" em en | 1.4.3; Nielsen #2 | Instruções praticamente invisíveis, e idioma errado para quase todos | Fonte ≥12px, contraste ≥4.5:1, textos pelo dicionário | M |
| PAG-027 | Alto | Solar: botão Voltar (alvo e nome) | `solar-system.tsx:462-480` | Botão `◀` com `fontSize: 8px` e `padding: 2px 8px` (altura estimada ~14px), sem `aria-label` | 2.5.8; 4.1.2 | Botão pequeno e sem nome. Difícil de acertar com mouse ou toque | Alvo ≥24px (ideal 44px) e `aria-label="Voltar"` | P |
| PAG-028 | Alto | Solar: contraste dos dados | `solar-system.tsx:553-557` (`rgba(255,120,0,0.5)` = 2.56:1), `:571` (`rgba(255,255,255,0.45)` em 9px = 4.43:1) | Lv, anos, projetos e descrição do planeta em 8–9px com contraste abaixo de 4.5:1 | 1.4.3 | Dados técnicos do planeta ilegíveis | ≥4.5:1 e ≥11px para descrição | P |
| PAG-029 | Alto | Constelação (tooltip em inglês) | `constellation-view.tsx:426` (`description.en`); `:422`, `:429-431`; `:383`, `:389` | Descrição usa sempre `.en`, ignorando o idioma. "years", "projects", "All Constellations" e instrução de arrastar também fixos em inglês | Nielsen #2 | Em pt, a descrição de cada tecnologia aparece em inglês | Usar `description[language]` com fallback e dicionário | P |
| PAG-030 | Alto | Circuito (contraste e hover) | `circuit-view.tsx:135`, `:148` (cor `c.muted`: #888 sobre #fff = 3.54:1; #666 sobre #111 = 3.29:1); `:130-133` (accent #00AA66 sobre #fff = 3.03:1); `:141-152` | Anos, projetos e descrição em contraste insuficiente. Descrição aparece só no hover (`isHovered`) | 1.4.3; 2.1.1 | Texto de apoio pouco legível e descrição inacessível sem mouse | Subir o `muted` para ≥4.5:1; mostrar descrição em foco ou em área fixa | P |
| PAG-031 | Alto | Timeline (texto miúdo e contraste) | `timeline-view.tsx:208`, `:215-219`, `:223-224` | Texto de 9–10px. Cores `#9a8a7a` sobre branco = 3.34:1 (claro); `#6b5b4a` sobre `#2a1f18` = 2.46:1 (escuro) | 1.4.3 | Descrições e métricas dos nós ilegíveis | Mínimo 12px e contraste ≥4.5:1 | P |
| PAG-032 | Alto | Timeline (overflow em mobile, a verificar) | `timeline-view.tsx:156`, `:172`, `:399` | Card `w-44` (176px) posicionado com `right-1/2` e `translateX(calc(-100% - 60px))`. Cálculo estimado: estoura a borda do container em telas de até ~375px | 1.4.10 (reflow 320px) | Cards cortados na horizontal em celular, sem rolagem | Em telas pequenas, empilhar os nós em uma coluna (sem trilho alternado). Verificar com captura em 320px | M |
| PAG-033 | Alto | 3D sem fallback de WebGL | `constellation-view.tsx:367`; `solar-system.tsx:427`; `tecs-test.tsx:8-42` | Sem detecção de WebGL nem `ErrorBoundary` em volta do `<Canvas>`. Só o spinner de `dynamic()` (a verificar em navegador sem WebGL) | Nielsen #9 | Em navegador sem WebGL, a visualização pode quebrar a página ou ficar em branco | Detectar WebGL antes de montar o canvas e cair para a lista (PAG-003). Envolver em `ErrorBoundary` | P |
| PAG-034 | Alto | Performance 3D (mobile) | `constellation-view.tsx:367-371`, `:52-56`, `:69` (uma `pointLight` por estrela); `solar-system.tsx:427`, `:138`, `:276`; `tech-galaxy.tsx:297-305` (órfão, 3000 estrelas) | `<Canvas>` sem `frameloop="demand"`, o que mantém o loop a 60fps mesmo parado. Uma luz por estrela (N luzes) e `dpr` até 1.5 | Fora de WCAG; desempenho (sem critério direto) | Aquecimento, bateria e queda de frames em celular de entrada (a verificar com medição) | `frameloop="demand"`, reduzir luzes (uma luz global com emissivo), medir com DevTools em celular | M |
| PAG-035 | Alto | Página de teste pública | `src/app/tecs-test/page.tsx:1-5`; `tecs-test.tsx:96-101` ("Tech Views Test.") | Página de comparação de design exposta em produção, sem link de navegação e sem `noindex` no código lido | Nielsen #4 (consistência), #10 | Usuário e buscadores encontram uma página de teste no domínio | Remover da build ou proteger e marcar `noindex` | P |
| PAG-089 | Alto | Segurança (fora do escopo UX, observado) | `src/app/api/contact/route.ts:81-87` | Nome, e-mail e mensagem do visitante vão sem escape para o HTML do e-mail enviado ao dono | (OWASP, injeção de HTML) | Conteúdo malicioso chega formatado na caixa do dono | Escapar `name`, `email` e `message` antes do template | P |

### PAG · Médio (29)

| ID | Severidade | Categoria | Arquivo:linha | Evidência | Critério | Impacto no usuário | Recomendação | Esforço |
|---|---|---|---|---|---|---|---|---|
| PAG-036 | Médio | Modelo mental (8 visualizações) | `tecs-test.tsx:46-71`, `:183-186`; `tecs/page.tsx`; órfãos `tech-galaxy.tsx`, `orbital-3d.tsx`, `tech-cards.tsx` | Mesma informação em 8 implementações, 4 delas ativas só no comparador. Modelo mental fragmentado | Nielsen #4, #10 | Não há uma experiência de referência. Manutenção cara | Escolher uma visualização (ou a grade), remover as outras e os órfãos | M |
| PAG-037 | Médio | Copy inconsistente | `tecs-test.tsx:101`, `:225` vs `:46-71` | "Compare os 3 conceitos" e "Selecione um dos 3 conceitos", mas há 4 entradas em `views` | Nielsen #2 | Usuário procura o 3º conceito e não encontra o 4º | Ajustar o texto para a contagem real | P |
| PAG-038 | Médio | Comparador: seletores sem estado | `tecs-test.tsx:105-128`, `:130-172`; `:137-143` | Botões de visualização e categoria sem `aria-pressed` ou `aria-selected`. Estado só por cor | 4.1.2; 1.4.1 | Estado selecionado não é anunciado; quem não distingue cor não vê a seleção | `aria-pressed` nos filtros e `role="tablist"` nas visualizações | P |
| PAG-039 | Médio | Comparador: loading sem nome | `tecs-test.tsx:11-13`, `:19-21`, `:28-31`, `:37-39` | Spinners de `dynamic()` sem texto nem `role="status"`. Cor do spinner do solar é laranja, as outras, ciano | 4.1.3; Nielsen #1 | Carregamento não é anunciado. Estado visual inconsistente | `role="status"` com texto "Carregando" e cor única | P |
| PAG-040 | Médio | Comparador: textos misturados | `tecs-test.tsx:47-70` (rótulos em inglês, descrições em pt, `:51`, `:57`, `:63`, `:69`); `:147`; `:221-228` ("Como testar" em pt) | Rótulos, descrição e instruções em idiomas diferentes, sem i18n | Nielsen #2 | Página de comparação confusa para quem não lê português | Dicionário (PAG-025) ou remover a página (PAG-035) | P |
| PAG-041 | Médio | Troca de visualização remonta o WebGL | `tecs-test.tsx:174-188` (`AnimatePresence mode="wait"`) | Cada troca desmonta e remonta um contexto WebGL pesado | Desempenho (fora de WCAG) | Travamento ao alternar visualizações em celular | Manter o canvas montado e alternar só a visibilidade | M |
| PAG-042 | Médio | Tooltip 3D cobre a cena | `constellation-view.tsx:396-435` (`:402`) | Card centralizado com `absolute top-1/2 left-1/2` e sem `pointer-events-none`. Intercepta o ponteiro e causa flicker ao passar sobre estrelas | Usabilidade (Nielsen #5) | Estrela sob o card não recebe hover; oscilação de estado | `pointer-events-none` e posicionar perto da estrela | P |
| PAG-043 | Médio | Tooltip 3D sem live region | `constellation-view.tsx:395-435` | Tooltip que aparece com foco ou hover não tem `role` nem `aria-live` | 4.1.3 | Informação do tooltip não é anunciada | Só com a lista acessível (PAG-003), não com o tooltip | P |
| PAG-044 | Médio | Animação infinita 3D (2.2.2) | `constellation-view.tsx:52-56`, `:102`, `:177`; `solar-system.tsx:116-120`, `:201` | Pulsos, twinkle, órbitas e luas em `useFrame` contínuo, sem botão de pausa | 2.2.2 | Movimento não pausável, em tela com outros conteúdos | Botão "pausar animação" ou respeitar reduced motion (PAG-021) | M |
| PAG-045 | Médio | Alvos 3D minúsculos | `solar-system.tsx:331-332` (raio 0.1–0.24 u); `constellation-view.tsx:94-101` (estrelas 0.08–0.14) | Esferas pequenas como alvo de ponteiro. Sem área de clique maior | 2.5.8 (ponteiro) | Difícil de acertar com mouse e impossível em toque | Hitbox invisível maior que a esfera | M |
| PAG-046 | Médio | Experiências: pulso infinito | `experiences/page.tsx:111-113` | `animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}` com `repeat: Infinity` em todo nó destacado | 2.2.2 | Movimento contínuo sem controle | Respeitar reduced motion; limitar a repetições | P |
| PAG-047 | Médio | Experiências: scroll forçado | `experiences/page.tsx:226-229` | `headerRef.current?.scrollIntoView({ behavior: "smooth" })` a cada troca de aba | Nielsen #3 | Página rola sem pedido ao trocar de aba | Não rolar, ou rolar só se o cabeçalho estiver fora da tela | P |
| PAG-048 | Médio | Experiências: conteúdo oculto até o scroll | `experiences/page.tsx:68-69`, `:95`, `:167-168` | Opacidade 0 e deslocamento de 60px ligados ao scroll. Item abaixo da dobra aparece sem opacidade (a verificar) | Nielsen #1 | Conteúdo parece ausente em impressão, em leitura com zoom e em navegação rápida | Opacidade inicial 1 e animação só de deslocamento, com reduced motion | M |
| PAG-049 | Médio | Projetos: hover de vídeo sem alternativa | `projects/page.tsx:352-362`, `:374` (`onMouseEnter`) | Preview de vídeo só com mouse. Teclado e toque nunca veem o preview | Nielsen #7 (acessibilidade do canal) | Preview é atrativo mas indisponível para teclado e toque | Tocar ou focar ativa o preview, ou mostrar o poster | P |
| PAG-050 | Médio | Modal: vídeo com autoplay em loop | `project-modal.tsx:155`, `:190-197`, `:322-331` (`autoPlay`, `loop`, sem controles) | Vídeo inicia sozinho e fica em loop, sem botão de pausa | 2.2.2 | Movimento contínuo ao abrir o modal | Controle de pausa ou poster estático com play explícito | P |
| PAG-051 | Médio | Projetos: estados vazios ausentes | `projects/page.tsx:234`, `:248`, `:258` | Seções só renderizam se houver itens; sem mensagem de vazio quando a API retorna lista vazia | Nielsen #1, #9 | Página com só título e stats, sem explicação | Mensagem de vazio traduzida | P |
| PAG-052 | Médio | Projetos: contraste da barra de linguagens (claro) | `projects/page.tsx:114` (`text-cyan-600`) | `#0891b2` sobre branco = 3.68:1 em texto de 10px | 1.4.3 | Porcentagens das linguagens pouco legíveis no tema claro | `text-cyan-700` no claro | P |
| PAG-053 | Médio | Modal: sem navegação entre projetos | `project-modal.tsx` (ausência de prev/next); `projects/page.tsx:282-290` | Para ver outro projeto é preciso fechar e abrir de novo. Contador "01 / 12" (`project-modal.tsx:224-226`) não é navegável | Nielsen #3, #7 | Trabalhoso ver vários projetos | Setas do teclado e botões anterior/próximo | M |
| PAG-054 | Médio | Contatos: e-mail não visível | `contacts/page.tsx:38-47`, `:55-61`, `:39` | Cartão de e-mail copia e abre o `mailto:` ao mesmo tempo. O endereço não aparece como texto na tela | Nielsen #1, #6 | Quem não tem cliente de e-mail não sabe o endereço | Mostrar o endereço e um botão "copiar" separado | P |
| PAG-055 | Médio | Contatos: "Copiado!" sem verificação | `contacts/page.tsx:56-59` | `navigator.clipboard?.writeText(...)` não aguarda a promessa nem trata erro. `setCopied(true)` roda mesmo se o clipboard não existir | Nielsen #1 (feedback falso) | Usuário vê "Copiado!" sem ter copiado | `await` com `try/catch` e mostrar "Não foi possível copiar" | P |
| PAG-056 | Médio | Formulário: autocomplete ausente | `contacts/page.tsx:224-231`, `:235-242`, `:246-253` | Sem `autoComplete="name"` e `autoComplete="email"` | 1.3.5 | Preenchimento manual de dados que o navegador já tem | Adicionar atributos `autoComplete` | P |
| PAG-057 | Médio | Formulário: foco perdido durante envio | `contacts/page.tsx:230`, `:241`, `:252`, `:257` | Inputs e botão ficam `disabled` durante `loading`. Elemento focado desabilitado devolve o foco ao `body` | 2.4.3 | Usuário de teclado perde a posição ao enviar | Manter foco (`readOnly` + `aria-busy`) em vez de `disabled` | P |
| PAG-058 | Médio | Formulário: anti-spam | `contacts/page.tsx:201-283`; `route.ts:31-68` | Sem campo honeypot, sem limite de envio e sem captcha | Nielsen #5 (prevenção de erros) | Spam na caixa de entrada | Honeypot oculto e limite por IP na API | M |
| PAG-059 | Médio | Cartão de download de CV | `contacts/page.tsx:370-391` | Link `download` para `/api/cv/generate` sem estado de carregamento nem tratamento de erro (a verificar se a geração demora) | Nielsen #1, #9 | Usuário clica e não sabe se está gerando ou se falhou | Estado de "gerando" e mensagem de erro | P |
| PAG-060 | Médio | `/cv`: iframe sem feedback | `src/app/cv/page.tsx:9-15` | `<iframe>` em tela cheia sem loading, sem erro e sem botão de voltar. Ignora o tema escuro/claro (`background: #000`) | Nielsen #1, #3 | Tela preta até carregar; sem caminho de volta além do navegador | Estado de carregamento, botão "Voltar" e botão de download | P |
| PAG-061 | Médio | Projetos: stats em 320px (a verificar) | `projects/page.tsx:220`, `:227` | Três colunas com `text-3xl`/`text-4xl` em `max-w-lg` e padding `px-6`. Valor como "+12k" pode estourar | 1.4.10 | Números cortados ou sobrepostos em celular pequeno | Testar em 320px; usar `grid-cols-2` ou reduzir fonte | P |
| PAG-062 | Médio | Modal: botão fechar sobre o título (320px, a verificar) | `project-modal.tsx:177-178` (`fixed top-4 right-4`) e `:228` | Botão fixo sobre o conteúdo rolável; títulos longos podem ficar atrás dele | 1.4.10 | Título cortado pelo botão em celular | Padding superior no conteúdo ou barra fixa própria | P |
| PAG-063 | Médio | Projetos: heading ausente na seção showcase | `projects/page.tsx:248-256` (sem `h2`) vs `:234-239` e `:258-263` | Seção "showcase" não tem título, enquanto as outras têm | 1.3.1 | Estrutura de títulos inconsistente | Adicionar `h2` ou visualmente oculto | P |
| PAG-092 | Médio | Contatos: `setTimeout` sem limpeza | `contacts/page.tsx:168`, `:172`, `:59` | Timers de status e de "Copiado" não são cancelados no unmount | Confiabilidade | Aviso de estado em componente desmontado | Guardar o id e limpar no `useEffect` | P |

### PAG · Baixo (28)

| ID | Severidade | Categoria | Arquivo:linha | Evidência | Critério | Impacto no usuário | Recomendação | Esforço |
|---|---|---|---|---|---|---|---|---|
| PAG-064 | Baixo | Experiências: salto de nível de título | `experiences/page.tsx:120`, `:194` (h3) após `:298` (h1), sem h2 | Título de experiência é h3 sem h2 pai na sequência | 1.3.1 | Estrutura de navegação por títulos com saltos | Usar h2 para a seção ou ajustar níveis | P |
| PAG-065 | Baixo | Experiências: destaque só por cor | `experiences/page.tsx:107` (`dotHighlightBorder`/`dotHighlightBg`) e `:108-114` | Nó de experiência destacada é indicado só pela cor do círculo e pelo pulso; não há texto ou marcador | 1.4.1 | Usuário que não distingue cor ou não percebe o pulso não sabe o que é destaque | Acrescentar rótulo textual ("Destaque") ou ícone | P |
| PAG-066 | Baixo | Blob decorativo (anti-AI-slop) | `projects/page.tsx:209`; `experiences/page.tsx:285`; `tecs/page.tsx:61`; `contacts/page.tsx:333-336` (sem cor, inconsistente) | Círculo desfocado `blur-3xl` com `bg-cyan-400/5` em quase todas as páginas, com parallax | Regra 11 (blobs) | Decoração genérica que não ajuda a leitura | Remover ou usar um elemento com função | P |
| PAG-067 | Baixo | Animação acima de 400ms | `experiences/page.tsx:292` (0.8s); `tecs/page.tsx:68` (0.6s) e `:97` (delay acumulado `catIndex*0.1`); `projects/page.tsx:212` (0.6s); `project-modal.tsx:173` (0.5s) | Entradas de 500–800ms, com atraso acumulado em listas | Regra 11 (>400ms) | Percepção de lentidão em listas longas | Entradas de 250–400ms e stagger curto | P |
| PAG-068 | Baixo | Três famílias de fonte | `src/app/layout.tsx:2-10` (Rubik); `src/app/styles.css:6`, `:10` (Poppins, a verificar uso na home); `projects/page.tsx:213`, `experiences/page.tsx:119`, `contacts/page.tsx:345` (`font-mono`) | Rubik, Poppins declarada e monoespaçada do sistema em páginas v2 | Regra 11 (>2 famílias) | Identidade visual dispersa | Limitar a uma família de texto e uma de código, e remover Poppins se não usada | P |
| PAG-069 | Baixo | Ícones SVG decorativos sem `aria-hidden` | `projects/page.tsx:274-276`; `experiences/page.tsx:146-148`; `contacts/page.tsx:11-32`, `:380-384` | SVG de ícone sem `aria-hidden="true"` | 1.1.1 | Leitor pode anunciar caminhos de SVG ou ruído | `aria-hidden="true"` nos decorativos | P |
| PAG-070 | Baixo | Emoji como ícone | `tecs/page.tsx:100`; `circuit-view.tsx:188`; `tecs-test.tsx:124`; `timeline-view.tsx:290` | Categoria com emoji (e `☀ ✦ ◈ ◆`) sem nome textual | 1.1.1 | Leitor lê nomes de emoji | `aria-hidden` no emoji e texto ao lado | P |
| PAG-071 | Baixo | Código duplicado e morto (projetos) | `projects/page.tsx:9-54`, `:84-120`, `:296-337` vs `project-modal.tsx:9-104`; `ProjectMedia` sem uso | Hook, cores, `LanguageBars` e `videoTimeRef` duplicados; `ProjectMedia` não é chamado | Manutenção | Divergência entre as cópias | Importar do módulo do modal e remover o morto | P |
| PAG-072 | Baixo | Carregamento sequencial de ícones | `tecs/page.tsx:14-37` | Um `fetch(HEAD)` por tecnologia, em série, no mount | Desempenho | Latência acumulada para verificar ícones | Verificar só os ícones que aparecem, em paralelo, ou usar `onError` (já existe, `:138`) | P |
| PAG-073 | Baixo | Texto truncado sem título | `tecs/page.tsx:144`; `circuit-view.tsx:130`; `timeline-view.tsx:202` | `truncate` em nome de tecnologia sem `title` | 1.4.4 (indireto) | Nome longo some sem forma de ler | `title` ou quebra de linha | P |
| PAG-074 | Baixo | Cards clicáveis sem ação | `circuit-view.tsx:90`; `timeline-view.tsx:156`; (órfão) `tech-cards.tsx:45` | `cursor-pointer` em elemento que só mostra hover | Nielsen #4 | Affordance enganosa | Remover `cursor-pointer` ou dar ação | P |
| PAG-075 | Baixo | Experiências: refetch por idioma inexistente | `experiences/page.tsx:240-243`, `:279` (`[]`) | Requisição usa `?lang=${language}` mas `useEffect` roda uma vez. Os campos `*_pt`, `*_en`… vêm todos (`:11-25`) | Manutenção (a verificar) | Parâmetro `lang` sem efeito real | Remover `lang` ou refazer o fetch ao trocar | P |
| PAG-076 | Baixo | Experiências: chamadas em série por repo | `experiences/page.tsx:249-271` | Uma requisição de stats por experiência, em `for ... await` | Desempenho | Carregamento lento da timeline | `Promise.all` | P |
| PAG-077 | Baixo | Experiências: espaço inferior excessivo | `experiences/page.tsx:282` (`pb-[60vh] md:pb-[50vh]`) | Padding inferior enorme no mobile | Nielsen #8 | Rolagem vazia no fim | Reduzir padding | P |
| PAG-078 | Baixo | Modal: alvo de toque de 40px | `project-modal.tsx:179` (`w-10 h-10`) | Botão fechar de 40px no mobile. 2.5.8 passa (≥24px), mas fica abaixo de 44px | 2.5.8 (ok), recomendação 44px | Toque impreciso | `w-11 h-11` no mobile | P |
| PAG-079 | Baixo | Links externos sem aviso de nova aba | `projects/page.tsx:273`; `project-modal.tsx:275-299`; `experiences/page.tsx:139-142`; `contacts/page.tsx:75` | `target="_blank"` sem indicação para leitor de tela | Nielsen #6; 3.2.5 (AAA) | Pequena surpresa ao abrir outra aba | Texto "(abre em nova aba)" ou ícone com `aria-label` | P |
| PAG-080 | Baixo | `/cv`: `lang` não validado e `useSearchParams` sem Suspense | `src/app/cv/page.tsx:5-6`, `:11` | `lang` vai direto para a URL sem validação. `useSearchParams` sem `<Suspense>` (a verificar no build do Next 16) | Robustez | Idioma inválido gera CV inválido; possível aviso de build | Validar contra `pt/en/es/fr/zh` e envolver em `Suspense` | P |
| PAG-081 | Baixo | Constelação: dourado sem legenda | `constellation-view.tsx:21`, `:95` (`accent #ffd700`) | Cor dourada para "relacionado" sem legenda | Nielsen #2 | Significado da cor não é explicado | Legenda ou texto de estado | P |
| PAG-082 | Baixo | Solar: legenda com emoji de planeta | `solar-system.tsx:498` (`🌍 PLANETA`) | Planetas são esferas coloridas, a legenda usa 🌍 | Nielsen #2 | Legenda não corresponde ao que aparece | Usar `●` como nos outros itens | P |
| PAG-083 | Baixo | Solar: ícone com caminho diferente | `solar-system.tsx:542` (`/images/${icon}`) vs `:246` (`getTechIconUrl`) | Caminho de ícone resolvido de duas formas | Manutenção (a verificar) | Ícone pode não carregar no card de info | Usar `getTechIconUrl` | P |
| PAG-084 | Baixo | Órfão: geometria recriada a cada render | `tech-galaxy.tsx:207-230`; `:340` (array novo em `target`) | `ConstellationLines` cria geometria e material por render. `target` novo pode resetar a câmera (a verificar) | Desempenho | Câmera pulando ao passar o mouse (a verificar) | `useMemo` e constante para `target` | P |
| PAG-085 | Baixo | Pulso de hover de mesmo nome do grupo | `contacts/page.tsx:85`, `:379` (`group-hover:${accentBgHover}`) | Classe composta por interpolação não aparece no CSS gerado pelo Tailwind (a verificar no CSS final) | Manutenção | Hover de fundo do ícone pode não aplicar | Escrever a classe completa como literal | P |
| PAG-086 | Baixo | Projetos: índice do modal com id possivelmente indefinido | `projects/page.tsx:286` (`findIndex(p => p.id === ...)`) | Se `githubOnlyProjects` não tem `id`, `findIndex` pode retornar 0 ou -1 (a verificar com API) | Nielsen #1 | Contador "00 / 12" ou errado | Usar `src` como chave única | P |
| PAG-087 | Baixo | Constelação: texto do tooltip com cor baixa (limite) | `constellation-view.tsx:377`, `:382` (`text-cyan-400/60`) | Contraste 4.45:1 sobre `#000510`, em 10px | 1.4.3 (quase) | Rótulo levemente abaixo de 4.5:1 | Subir para `/75` | P |
| PAG-088 | Baixo | Tecnologias: tradução zh da citação | `src/data/translations/technologies.ts:9` | Citação atribuída a Nietzsche (`:11`) tem texto em chinês que não corresponde à frase em pt/en/es/fr | Conteúdo (a verificar com revisor) | Citação com atribuição discordante no idioma zh | Revisar a tradução | P |
| PAG-090 | Baixo | API: DDL a cada POST e `catch` vazio | `route.ts:19-29` | `CREATE TABLE IF NOT EXISTS` em cada requisição; `catch {}` engole erros | Confiabilidade | Latência extra e falha silenciosa do DDL | Migração única; log no `catch` | P |
| PAG-091 | Baixo | API: remetente de teste | `route.ts:79` (`onboarding@resend.dev`) | Remetente de domínio de teste do Resend | Entregabilidade | E-mails podem cair em spam | Domínio próprio verificado | P |
| PAG-093 | Baixo | Contatos: número do WhatsApp troca após carregar | `contacts/page.tsx:296-310` | `href` troca depois do fetch de `/api/admin/contact`; o padrão é um número fixo | Desempenho / consistência (a verificar) | Link muda após a tela carregar | Usar o valor do servidor no SSR | P |

## LEG — UI legada, chat/áudio, assets e SEO


### LEG · Crítico (2)

| ID | Severidade | Categoria | Arquivo:linha | Evidência | Critério | Impacto no usuário | Recomendação | Esforço |
|---|---|---|---|---|---|---|---|---|
| LEG-001 | Crítico | Áudio / consentimento | `src/components/v2/home/hero.tsx:302,311,346,362`; `hero-v2.tsx:308,317,352,368`; `src/hooks/use-welcome-audio.ts:270-288` | `handleSend` chama `speak(reply, language)` sem checar `isMuted`; `useSpeech.speak` não tem checagem de mute | WCAG 1.4.2 (controle de áudio); Nielsen 3 (controle e liberdade) | Com o áudio "mudo" por padrão, a resposta do Cógnis é falada assim que o visitante digita uma pergunta. Quebra a expectativa criada pelo botão | Passar `isMuted` a `speak` e ignorar a fala quando mudo; mostrar o botão de mute como estado visível antes de qualquer fala | P |
| LEG-002 | Crítico | Segurança (entrada) | `src/app/api/admin/seed/route.ts:613`; `api/admin/content/route.ts:24`; `api/admin/projects/route.ts:45,90,147`; `api/migrate/route.ts:9-12`; `middleware.ts` (matcher exclui `/api`) | Handlers POST/PUT/DELETE sem checagem de sessão ou credencial; `/api/migrate` só valida `?secret=` | OWASP A01 (controle de acesso) | Qualquer pessoa pode alterar conteúdo, excluir projetos ou rodar seed no banco de produção. Confirmar se existe proteção em outra camada (a verificar) | Aplicar `requireAdmin()` em todos os handlers `/api/admin/*` e `/api/migrate*`; remover ou proteger rotas de seed/migração; secret nunca em query string | M |

### LEG · Alto (15)

| ID | Severidade | Categoria | Arquivo:linha | Evidência | Critério | Impacto no usuário | Recomendação | Esforço |
|---|---|---|---|---|---|---|---|---|
| LEG-003 | Alto | Renderização / SEO | `src/app/client-layout.tsx:26` | `if (!mounted) return null;` envolve todas as páginas | Core Web Vitals (LCP); indexação; WCAG (conteúdo sem JS) | HTML inicial sem conteúdo. Bots e leitores sem JS não veem nada; LCP só após hidratação | Remover o `return null` e aplicar tema/idioma por script inline antes do paint; manter só o que depende de `window` no `useEffect` | M |
| LEG-004 | Alto | i18n / conteúdo | `src/components/home/box-small-layout.tsx:23`; `home/button-link.tsx:12`; `backgrounds/professional/professional.tsx:7,19,23,27`; `tecnologies/tecs-chart.tsx:52`; `home/box-phrase.tsx:9` | Compara `language === 'pt-BR'`, mas o contexto guarda `'pt'` (`switchers/language.tsx:176`) | 3.1.2 (idioma das partes); Nielsen 4 (consistência) | Visitantes em português veem textos em inglês ("View all", cards em inglês, legenda do gráfico em inglês) | Padronizar em `'pt'` ou mapear `'pt-BR'`; teste com `language='pt'` | P |
| LEG-005 | Alto | Idioma da página | `src/app/layout.tsx:26` | `<html lang="pt-br" ...>` fixo | WCAG 3.1.1 (idioma da página) e 3.1.2 | Com EN/ES/FR/ZH selecionado, leitores de tela usam pronúncia portuguesa e o navegador oferece tradução errada | Atualizar `document.documentElement.lang` ao mudar o idioma (com `'en'`, `'es'`, `'fr'`, `'zh-CN'`) e setar no servidor o padrão | P |
| LEG-006 | Alto | Chat / lógica | `src/components/v2/home/hero.tsx:113-117`, `299-313` | Intercepta a mensagem por `userInput.includes(c)`; listas contêm `"no"`, `"ok"`, `"pode"`, `"isso"` | Nielsen 1 (correspondência com o mundo real) e 9 (ajuda a reconhecer erros) | "Qual é o nome dele?" contém `"no"` (em "nome") e recebe "Sem problema! Se mudar de ideia…" em vez de resposta. "O que você pode fazer?" vira confirmação do follow-up | Classificar sim/não por palavra inteira (regex com `\b` ou tokens) e só dentro de um turno de follow-up; ou apenas enviar tudo ao modelo | M |
| LEG-007 | Alto | Leitor de tela / status | `hero.tsx:509-546` (resposta, loading); `hero-v2.tsx` equivalente | `grep aria-` em `hero.tsx` retorna zero; sem `role="status"` ou `aria-live` | WCAG 4.1.3 (mensagens de status) | Usuário de leitor de tela não ouve "Pensando…" nem a resposta chegando | Envolver a bolha em `<div role="status" aria-live="polite">` (apenas o texto final; o loading em `aria-live` separado) | P |
| LEG-008 | Alto | Formulário / nome acessível | `hero.tsx:586-599` (textarea); `hero.tsx:466-473` (botão mute) | Textarea só tem `placeholder`; botão mute só tem `title` e SVG sem texto, sem `aria-pressed` | WCAG 4.1.2 (nome, função, valor); 3.3.2 (rótulos) | Campo de chat sem rótulo; botão de áudio sem estado anunciado ("ativado/desativado") | `aria-label` no textarea; no mute, `aria-label` + `aria-pressed={!isMuted}`; `title` não basta | P |
| LEG-009 | Alto | Privacidade | `hero.tsx:323-327`; `use-welcome-audio.ts:84,101`; `api/tts/route.ts:3` | Texto do usuário vai a `/api/chat` → NVIDIA; texto do bot vai a `freetts.org` via `/api/tts`. Nenhum aviso na UI | LGPD art. 9 (transparência); boas práticas de aviso | Visitante não sabe que suas mensagens são processadas por terceiros nem que o áudio é gerado externamente | Aviso curto junto ao campo ("mensagens são processadas por serviço de IA de terceiros") e link de privacidade; não gravar mensagens | P |
| LEG-010 | Alto | Segurança / custo | `src/app/api/tts/route.ts:34-36`; `:45-50` | `text` vai direto ao upstream sem tamanho máximo, sem validação e sem rate limit | OWASP API4 (consumo irrestrito de recursos) | Endpoint aberto para gerar áudio ilimitado via serviço de terceiros; risco de abuso e bloqueio | Limitar tamanho (ex.: 800 chars), validar `voice` contra lista, aplicar rate limit por IP | P |
| LEG-011 | Alto | Segurança / custo | `src/app/api/chat/route.ts:180-186`, `191` | Sem limite de tamanho da mensagem nem rate limit; timeout de 30 s (`:191`) mas log diz "25s" (`:228`) | OWASP API4; Nielsen 9 (feedback de erro) | Mensagens longas e flood consomem a chave NVIDIA. Usuário não recebe aviso de limite | Limitar `message` (ex.: 500 chars), rate limit por IP/sessão, retornar 429 com mensagem traduzida. Corrigir o texto do log | M |
| LEG-017 | Alto | Teclado / 2.1.1 | `src/components/header/logo.tsx:186-192`; `header/menu.tsx:205-208`; `home/box-small.tsx:46`; `home/down-arrow.tsx:22-24`; `src/components/phrase-section.tsx:27-31`; `home/social-btn.tsx:9,20`; `projects/project-opened.tsx:97-104` | Ações em `<Image onClick>` e `<div onClick>` sem `role`, `tabIndex` ou handler de teclado | WCAG 2.1.1 (teclado), 4.1.2 | Logo, seta de rolagem, menu hambúrguer e ícones sociais não são alcançáveis por Tab nem acionáveis por Enter | Usar `<button>` ou `<a>` nesses pontos; o menu deve ter `aria-expanded` e `aria-controls` | P |
| LEG-023 | Alto | Teclado / hover / 1.4.13 | `src/components/projects/project-layout.tsx:27`; `projects/project-layout-info.tsx:16-17,24` | Título e tags ficam em `opacity-0 group-hover:opacity-100`; `onClick` num `<div>` sem tecla | WCAG 2.1.1, 1.4.13 (conteúdo em hover), 2.5.8 | No toque e para teclado, o nome do projeto não aparece e o card não abre | Mostrar título sempre (ou no `:focus-within`) e transformar o card em `<button>`/`<a>` | M |
| LEG-031 | Alto | Performance / dados móveis | `public/video/webtour-webfolio-2025.mp4` (54 MB); `public/video/webtour-thiagobattista.mp4` (34 MB); `project-opened.tsx:84-92` | Vídeo grande em `<video autoPlay>` sem `preload="none"` (a verificar a referência real no v2) | Core Web Vitals (LCP/INP); bom senso de dados móveis | Projeto abre com dezenas de MB de download no celular | `preload="none"`, poster, versões WebM/H.264 reduzidas (720p), `loading` sob demanda | M |
| LEG-035 | Alto | Bundle / performance | `package.json` (`three`, `@react-three/*`, `@splinetool/*`, `@mui/material`, `recharts`, `react-chrono`, `lenis`); `next.config.mjs:4` | Quatro bibliotecas 3D/gráficas e MUI carregadas no cliente; `transpilePackages` inclui `@mui` e `recharts` | Core Web Vitals (INP, TBT) | Páginas leves ficam pesadas; MUI só serve para um `<Select>` | Dynamic import por rota (`next/dynamic`), remover MUI do header, medir com `next build` + analyzer | G |
| LEG-038 | Alto | SEO / metadados | `src/app/layout.tsx:13-17`; `src/app/layout-server.tsx:3-7`; `src/app/metadata.ts:3-7` | Só `title`, `description` e `icons`; sem `openGraph`, `twitter`, `canonical`, `robots`, `sitemap` (busca em `src/app` vazia); metadados duplicados em 3 arquivos | SEO técnico; compartilhamento social | Link no WhatsApp/LinkedIn sem imagem nem descrição útil; título genérico "Elias - Dev. Web" | Criar `app/sitemap.ts`, `app/robots.ts`, `openGraph` e `alternates.canonical` por rota; remover `layout-server.tsx` e `metadata.ts` | M |
| LEG-039 | Alto | Privacidade / dado pessoal | `public/Certidao-TJPR_7189308-EliasBarão.pdf` (34.791 B); referência em `src/components/backgrounds/professional/lista.tsx:133` | Certidão judicial servida estaticamente e linkada no GitHub | LGPD (minimização); dado de terceiros em documento judicial | Documento com nome completo e número de processo/certidão acessível a qualquer um. Conteúdo não lido nesta auditoria | Confirmar intenção; se não for pública, remover do `public/` e do repositório (com aviso ao autor) | P |

### LEG · Médio (29)

| ID | Severidade | Categoria | Arquivo:linha | Evidência | Critério | Impacto no usuário | Recomendação | Esforço |
|---|---|---|---|---|---|---|---|---|
| LEG-012 | Médio | Chat / concorrência | `hero.tsx:293-296`, `590-594`, `605` | `Enter` chama `handleSend` sem checar `isTyping`; `disabled` só está no botão | Nielsen 5 (prevenção de erro) | Envios repetidos geram respostas fora de ordem; a última a chegar sobrescreve a anterior | Retornar cedo se `isTyping`; usar `AbortController` para cancelar a requisição anterior | P |
| LEG-013 | Médio | Segurança (entrada admin) | `middleware.ts:11,14,26,29` | `atob()` sem `try`; comparação com `===` em `ADMIN_USER`/`ADMIN_PASS` | OWASP A07 (falhas de autenticação); timing attack | Header Basic malformado gera exceção no middleware (500). Comparação não constante. Sem sessão, cada request reenvia a senha | Envolver `atob` em `try`; comparar com `timingSafeEqual` (hash dos dois lados); usar cookie httpOnly de sessão | M |
| LEG-015 | Médio | Fragmentação | `src/app/legacy/page.tsx:9,22-30` | `useState(true)` (small por padrão); troca `V22Home`/`V21Home` após montar, por largura `< 1280` | Consistência de navegação; CLS | Em desktop, a página troca de layout após o primeiro paint; estado de componentes se perde ao redimensionar | Decidir a geração por CSS ou por `matchMedia` antes da hidratação; remover a rota se não for usada | M |
| LEG-016 | Médio | Navegação / semântica | `src/components/switchers/pages.tsx:124-151`; `header/item.tsx:58-66`; `header/options.tsx:112` | Itens do menu são `<button>` que chamam `router.push`; `<li>` fica dentro de `<div>` (não de `<ul>`) | WCAG 4.1.1 (HTML válido); 4.1.2; Nielsen 7 (flexibilidade) | Sem `href`, não há "abrir em nova aba", "copiar link" nem middle-click; HTML inválido | Trocar por `<Link href>` com `aria-current="page"`; envolver itens em `<ul>` | M |
| LEG-018 | Médio | Leitor de tela / estado | `src/components/header/menu.tsx:205-208` | Botão do menu é `<nav onClick>` com `<img>`, sem `aria-expanded` | WCAG 4.1.2 | Usuário de leitor de tela não sabe se o menu está aberto | Trocar por `<button aria-expanded aria-controls>` | P |
| LEG-019 | Médio | Nome acessível | `src/components/header/language.tsx:157-175`; `switchers/language-selector.tsx:31` | `<Select variant="standard">` do MUI sem `aria-label` nem `<InputLabel>`; código duplicado em dois arquivos | WCAG 4.1.2 e 1.3.1 | Seletor de idioma anunciado sem nome ("PT, combobox") | Adicionar `inputProps={{ 'aria-label': 'Idioma' }}`; remover a duplicata | P |
| LEG-020 | Médio | Flash de tema (FOUC) | `src/app/layout.tsx` (sem `<script>`); `src/components/switchers/colors.tsx:250-263` | Tema lido do localStorage em `useState` e aplicado ao `body` em `useEffect`; sem script no `<head>` | Boa prática de tema; Nielsen 1 | Visitante do modo escuro pode ver flash branco antes da troca (a verificar com captura) | Script inline no `<head>` que aplica `data-theme`/classe antes do paint | M |
| LEG-021 | Médio | Tema conflitante | `tailwind.config.ts` (sem `darkMode`); `tecnologies/tecs-container.tsx:44`; `tecnologies/tecs-chart.tsx:32`; `app/legacy/Tecs/page.tsx:28` | Tailwind 3 usa `darkMode: 'media'` por padrão; classes `dark:` seguem o SO, não o toggle do site | Nielsen 4 (consistência) | Com SO em escuro e site em claro, cartões ficam escuros no meio de página clara (e vice-versa) | Definir `darkMode: 'class'` e usar a mesma classe no `<html>` controlada pelo toggle | P |
| LEG-022 | Médio | Conteúdo fixo | `src/components/home/intro-main.tsx:11-12`; `src/components/v2/home/hero.tsx:458` ("Contato & CV") | Texto em português para todos os idiomas; `intro-main` diz "front-end freelancer", contrário ao título full-stack | WCAG 3.1.2; Nielsen 4 | Visitantes em EN/ES/FR/ZH veem um parágrafo em português; mensagem de posicionamento inconsistente | Mover para `data/translations/*`; revisar o texto com o autor | P |
| LEG-024 | Médio | Movimento automático | `src/components/backgrounds/professional/professional.tsx:78` | `slideShow` do `react-chrono` (auto-avanço, `slideItemDuration={1000}`, linha 76) — a verificar em runtime | WCAG 2.2.2 (pausar, parar, ocultar) | Conteúdo avança sem controle de pausa | Desligar `slideShow` ou expor botão de pausa | P |
| LEG-025 | Médio | Estado de erro | `src/components/v2/home/hero.tsx:490-498`; `src/components/home/3d-model.tsx:23-32` | Spinner só some em `onLoad`; sem `onError` nem timeout | Nielsen 9 (status e erro) | Se o `.splinecode` falhar, o spinner gira para sempre | Adicionar timeout (ex.: 15 s) com mensagem e botão "tentar de novo" | P |
| LEG-026 | Médio | Autoplay / gesto | `src/hooks/use-welcome-audio.ts:153-155` | `scroll` conta como gesto de ativação (`handleInteraction`) | Política de autoplay dos navegadores; WCAG 1.4.2 | Rolagem dispara preload e tentativa de `play()` sem gesto real; falha silenciosa (a verificar) | Considerar só `click`/`keydown`/`touchend` como gesto | P |
| LEG-027 | Médio | Velocidade de fala | `use-welcome-audio.ts:87,104` (`rate: "+30%"`); `:121` (`utterance.rate = 1.3`) | Velocidade fixa e alta, sem controle | WCAG 1.4.2; usuários com dificuldade de processamento | Fala rápida demais para muitos usuários; não há como ajustar | Expor controle de velocidade (0,8×, 1×, 1,2×) e usar 1× por padrão | M |
| LEG-028 | Médio | Áudio após navegação | `src/hooks/use-welcome-audio.ts:249-291` (sem cleanup); `hero.tsx:155` | `useSpeech` não para áudio no unmount | WCAG 1.4.2 (controle) | Resposta continua tocando ao ir para `/projects` (a verificar) | `useEffect(() => () => stopAudio(), [])` | P |
| LEG-029 | Médio | Recursos / memória | `src/hooks/use-audio-trimmer.ts:4`, `66` | Cria `AudioContext` a cada decodificação e nunca chama `close()` | Desempenho; limite de contextos do navegador | Após várias respostas, o navegador pode recusar novos áudios | Reutilizar um `AudioContext` singleton ou fechar após uso | P |
| LEG-032 | Médio | Redundância | `public/images/project_platera.mp4` = `public/video/webtour-platera.mp4` (8.474.068 B); `project_gabinete-digital.mp4` = `webtour-mantadodigital-maicon.mp4` (21.112.990 B); `project_thiago-battista.mp4` = `webtour-thiagobattista.mp4` (35.825.506 B) | Arquivos de mesmo tamanho em duas pastas (≈65 MB duplicados) | Peso do repositório e do deploy | Confirmar com hash e remover uma cópia | P |
| LEG-033 | Médio | Imagem / next/image | `src/components/header/utils.tsx:136-141`; `switchers/theme-toggle.tsx:163-170`; `project-opened.tsx:94` (`<img>`); PNGs em `public/images/` acima de 1 MB | `unoptimized` em ícones; `<img>` cru; PNGs de 1–4 MB sem conversão | Core Web Vitals (LCP) | Imagens grandes sem WebP/AVIF; `next/image` não reduz o que é `unoptimized` | Converter PNG>500 KB para WebP; tirar `unoptimized` dos projetos | M |
| LEG-034 | Médio | Rede / CLS | `src/components/projects/project-opened.tsx:29`, `37-50`, `42` | 10 `fetch` sequenciais para descobrir extensão da mídia; `mediaPath` começa como `.png` e troca depois | CLS; desempenho | Imagem é trocada por vídeo após o primeiro paint; várias requisições 404 | Manifesto de mídia por projeto (dados) em vez de sondar | M |
| LEG-040 | Médio | Artefatos públicos | `public/cv/*.pdf` (49 arquivos, 768 KB, nomes `cv-pt-<timestamp>.pdf`) | Versões antigas de CV servidas publicamente | Privacidade (dados desatualizados); higiene do repositório | Qualquer versão antiga do CV fica acessível por URL | Gerar em `/api/cv/generate` sob demanda, sem gravar em `public/` | M |
| LEG-041 | Médio | Semântica / links | `src/components/contact-me.tsx:16,33-35` | Links de contato são `<button onClick={() => window.open(url)}>`; `mailto:` abre aba em branco | WCAG 4.1.2; Nielsen 7 | Não há `href` (não dá para copiar link), e e-mail abre aba vazia | Usar `<a href>` (com `target="_blank" rel="noopener"` só para http) | P |
| LEG-042 | Médio | Disclosure / ARIA | `src/app/legacy/Contacts/page.tsx:35-43` | Botão "ver currículo" sem `aria-expanded` ou `aria-controls`; `<iframe>` do PDF sempre montado (só escondido com `hidden`) | WCAG 4.1.2; desempenho | Estado de abrir/fechar não é anunciado; PDF carrega mesmo fechado | `aria-expanded` + `aria-controls`; montar o iframe só quando aberto | P |
| LEG-043 | Médio | Gráfico acessível | `src/components/tecnologies/tecs-chart.tsx:58-86` | `ResponsiveContainer` + `AreaChart` sem `role="img"`, `aria-label` ou tabela alternativa | WCAG 1.1.1 (conteúdo não textual) | Leitor de tela não lê a evolução de habilidades | Adicionar `role="img"` com resumo e tabela visualmente oculta com os mesmos dados | M |
| LEG-044 | Médio | Movimento (AAA) | `grep prefers-reduced-motion` em `src/` → zero resultados; animações em `hero.tsx:386-638`, `to-top-btn.tsx:31-36`, `tecnologies/tecs-grid.tsx:29-36`, `tecs-container.tsx:10-12` | framer-motion e `animate-spin`/`repeat: Infinity` sem checagem de preferência | WCAG 2.3.3 (AAA, boa prática) | Usuários com sensibilidade a movimento (vestibular) recebem animações contínuas | `useReducedMotion()` do framer-motion; `motion-reduce:` do Tailwind | P |
| LEG-045 | Médio | Transparência de IA | `src/components/v2/home/hero.tsx:28-41` (saudações "Sou o Cógnis") | Nenhuma menção a "assistente de IA" na interface (o termo só aparece no prompt do servidor, `api/chat/route.ts:24`) | Nielsen 1; boas práticas de transparência | Visitante pode achar que é uma pessoa | Rótulo visível "Assistente de IA" ao lado do nome | P |
| LEG-046 | Médio | Navegação por teclado / 2.4.1 | `src/app/client-layout.tsx:29-33`; `src/app/layout.tsx:27-31` | Sem link "pular para o conteúdo" (grep de `skip` vazio) | WCAG 2.4.1 (contornar blocos) | Usuário de teclado passa por todo o header a cada página | Link "Ir para o conteúdo" como primeiro foco, visível ao receber foco | P |
| LEG-056 | Médio | Duplicação de UI v2 | `src/components/v2/home/hero.tsx` (642 linhas) e `hero-v2.tsx` (640 linhas) | Dois heróis com ~90% de código idêntico, usados por v2.1 e v2.2 | Manutenção; consistência | Correções de áudio/chat precisam ser feitas duas vezes (já há divergências: `hero-v2.tsx:436-438` usa só `pt`/`en`) | Extrair um hook/componente comum | M |
| LEG-057 | Médio | Admin via link GET | `src/app/admin/v2/dashboard/page.tsx:140` (`href="/api/admin/seed"`); `api/admin/seed/route.ts:661` (GET) | Link de dashboard para endpoint de seed, sem proteção | OWASP A01 | Clique acidental ou link compartilhado executa a rotina (a verificar o efeito do GET) | Botão com confirmação; endpoint protegido | P |
| LEG-058 | Médio | Fragmentação de rotas indexáveis | `src/app/v2.1/page.tsx`, `src/app/legacy/*`, `src/app/projects-legacy/page.tsx`, `src/app/tecs-test/page.tsx` | Rotas acessíveis e sem `noindex` | SEO (conteúdo duplicado) | Mecanismos de busca indexam versões antigas | `robots: { index: false }` nas rotas legadas ou remoção | P |
| LEG-059 | Médio | Chat / exposição de config | `src/app/api/chat/route.ts:31,61,91,121,151` | E-mail e WhatsApp embutidos no prompt do servidor | LGPD (minimização) — dado já público no site | Contato em texto puro pode ser extraído do modelo; já está no site, impacto baixo | Usar só os canais já públicos e revisar se o modelo precisa do número | P |

### LEG · Baixo (13)

| ID | Severidade | Categoria | Arquivo:linha | Evidência | Critério | Impacto no usuário | Recomendação | Esforço |
|---|---|---|---|---|---|---|---|---|
| LEG-014 | Baixo | Bug funcional | `src/app/api/redirect/[...path]/route.ts:11` | `pathname.slice(1)` gera `api/redirect/github`, então `SOCIAL_REDIRECTS[path]` nunca casa | — | Rota sempre retorna 404; nenhum link a usa hoje | Usar `params.path` do segmento dinâmico ou remover a rota | P |
| LEG-030 | Baixo | Feedback de erro | `use-welcome-audio.ts:89,107` | Erro do `/api/tts` vira fallback silencioso (`ok: false`) | Nielsen 1 (visibilidade) | Usuário não sabe por que a voz mudou de tom (ponto positivo: o fallback existe) | Log discreto e, se for o caso, aviso de "voz alternativa" | P |
| LEG-036 | Baixo | Dependência morta | `package.json` (`@ffmpeg/ffmpeg`, `@ffmpeg/util`) | Nenhum import em `src/` | — | Peso de instalação e risco de supply chain sem uso | Remover se não for usado em outro lugar (a verificar) | P |
| LEG-037 | Baixo | Tipografia | `src/app/styles.css:10` (`Poppins` sem carregamento); `src/app/globals.css:11` (`--font-subtitle: 'adelphi-pe-variable, sans-serif;'`) | Família citada não é carregada; aspas quebradas na variável | WCAG 1.4.8 (estilo visual) — consistência | Fallback silencioso; não há fonte de subtítulo real | Remover `Poppins` e corrigir a variável; usar um único par de fontes | P |
| LEG-047 | Baixo | Estrutura de títulos | `src/components/phrase-section.tsx:20-24`; `home/box-phrase.tsx:7`; `app/legacy/Tecs/page.tsx:25` | Mais de um `<h1>` por página (frase + título) | WCAG 1.3.1 | Leitor de tela vê vários "nível 1" | Um `h1` por página; demais `h2` | P |
| LEG-048 | Baixo | Texto alternativo | `src/components/backgrounds/personal.tsx:40` (alt = título); `projects/project-layout-info.tsx:32,70` (`alt={tag}`, ex.: "react", sem tradução) | Alt repetindo título ou termo técnico cru | WCAG 1.1.1 | Redundância ou termo sem contexto | Alt descritivo; `alt=""` quando o texto já aparece | P |
| LEG-049 | Baixo | Affordance enganosa | `src/components/tecnologies/tecs-container.tsx:9`; `tecnologies/tecs-grid.tsx:32` | `cursor-pointer` e `hover:scale-110` em itens que não fazem nada | Nielsen 4 | Usuário clica sem resultado | Remover `cursor-pointer`/hover ou tornar os itens links para a fonte | P |
| LEG-050 | Baixo | Código / estilo | `src/components/buttons.tsx:25` | Linha começa com `+ focus:outline-none...` dentro do template string | — | Caractere `+` vira classe inválida; foco pode ficar sem estilo | Remover o `+` | P |
| LEG-051 | Baixo | Código morto / fragmentação | `src/components/portal/Portal.tsx:9-16` (sem importador; retorna `null` no 1º render); `home/infinite-scroll.tsx`, `home/box-phrase.tsx` (`BoxMainPhrase`), `home/3d-model.tsx` (`Modelo3D`), `home/down-arrow.tsx`, `home/social-btn.tsx`, `home/intro-main.tsx`, `home/button-link.tsx`, `home/box-small-layout.tsx`, `home/apresentacao.tsx`, `switchers/theme-toggle.tsx`, `app/layout-server.tsx`, `components/v2/shared/nav.tsx` (`V2Nav`) | Sem importação encontrada por busca em `src/` (a verificar em build) | — | Manutenção; confusão sobre qual componente é o atual | Remover os arquivos sem uso após confirmar | P |
| LEG-052 | Baixo | Duplicação de rota | `src/app/projects-legacy/page.tsx:4-9` vs `src/app/projects/page.tsx:6-9` | Mesma página v2 sem Footer; `/tecs-test` idem | — | Duas URLs para o mesmo conteúdo | Remover ou `noindex` | P |
| LEG-053 | Baixo | Rota órfã | `src/app/cv/page.tsx:9-14` | Iframe 100vw×100vh para `/api/cv/generate`; nenhum link para `/cv` | — | Página inacessível por navegação | Remover ou linkar | P |
| LEG-054 | Baixo | Entrada do usuário | `src/components/v2/home/hero.tsx:295` | `aiInput.trim().toLowerCase()` altera a mensagem antes de enviar ao modelo | Nielsen 7 (correspondência) | Nomes próprios chegam em minúsculas ("elias") | Usar `trim()` e normalizar só na comparação de sim/não | P |
| LEG-055 | Baixo | Sobreposição visual | `src/components/v2/home/hero.tsx:471` | Antes da primeira ativação, o botão de mute fica centralizado sobre o robô 3D (`top: 50%, left: 50%`) | Nielsen 8 (estética e design minimalista) | Botão encobre o modelo logo na primeira visita | Posicionar fora do modelo ou como convite no canto | P |

## ADM — Painel administrativo


### ADM · Crítico (2)

| ID | Severidade | Categoria | Arquivo:linha | Evidência | Critério | Impacto no usuário | Recomendação | Esforço |
|---|---|---|---|---|---|---|---|---|
| ADM-001 | Crítico | Segurança / controle de acesso | `middleware.ts:50` | `matcher: ['/((?!api\|_next/static…).*)']` exclui `/api`; o trecho `/api/` (`:41-43`) só libera | WCAG: n/a. OWASP A01 (controle de acesso). N5 | Qualquer pessoa com a URL pode chamar `/api/admin/seed`, `/api/admin/migrate`, `DELETE` de projetos, skills, experiências e blobs, sem login | Incluir `/api/admin/:path*` no matcher com a mesma checagem Basic, ou validar dentro de cada handler. Remover do build de produção as rotas `migrate*` e `seed` | M |
| ADM-002 | Crítico | Prevenção de erros (N5) / operação | `dashboard/page.tsx:140-146`; `api/admin/seed/route.ts:613, 661-665` | `<a href="/api/admin/seed">Executar Seed do Banco</a>`; o GET chama o POST, que roda `runSchema()` e seeds | N5 (prevenção de erros), N3 (controle) | Um clique, sem confirmação, reexecuta o seed sobre o banco | Remover o atalho. Se mantiver, exigir confirmação digitada e aceitar apenas POST | P |

### ADM · Alto (25)

| ID | Severidade | Categoria | Arquivo:linha | Evidência | Critério | Impacto no usuário | Recomendação | Esforço |
|---|---|---|---|---|---|---|---|---|
| ADM-003 | Alto | Estado / bug funcional (N1) | `projects/page.tsx:22, 56-60, 716-720` | `setImagesLoading(false)` só existe no `catch` (`:60`). Sem erro, o estado começa `true` e nunca muda | N1 (visibilidade do status) | A seção "Imagens dos Projetos" mostra spinner para sempre; a galeria e a exclusão de imagem ficam inacessíveis | Chamar `setImagesLoading(false)` no `finally` | P |
| ADM-004 | Alto | Consistência de dados (N1, N4) | `projects/page.tsx:202-206, 212-219`; `education/page.tsx:66, 72-79` | Após salvar ou excluir, não há refetch da lista (`projects` só chama `fetchProjectImages`) | N1, N4 | Tabela mostra valores antigos e itens excluídos até recarregar a página; nova exclusão do mesmo item falha em silêncio | Recarregar a lista após cada mutação (ou atualizar o estado local) | P |
| ADM-005 | Alto | Feedback de erro (N9) | `experience/page.tsx:83-84`; `education/page.tsx:75-76`; `skills/page.tsx:97-98`; `experience/page.tsx:74`; `education/page.tsx:66`; `skills/page.tsx:84`; `projects/page.tsx:202`; `content/page.tsx:58-59` | Exclusão exibe "Excluído!" sem ler `res.ok`. Salvar só mostra mensagem no `if (res.ok)`; no erro não aparece nada | N9 (ajudar a reconhecer e recuperar de erros). WCAG 3.3.1 | Usuário acredita que salvou ou excluiu quando a API falhou | Checar `res.ok` em todo `fetch`, ler a mensagem do servidor e mostrar erro persistente | P |
| ADM-006 | Alto | Feedback / integridade do CV | `cv-builder/page.tsx:595-608` | `await fetch('/api/admin/cv/save', …)` sem checar resposta (`:596`); o download e a mensagem "PDF gerado e baixado com sucesso!" acontecem mesmo se o salvamento falhou | N9, N1 | CV baixado sem registro no histórico, e o usuário não sabe | Checar `res.ok` de cada PDF; mensagem parcial ("baixado, mas não salvo") | P |
| ADM-007 | Alto | Controle / integridade (N3, N9) | `cv-builder/page.tsx:337-343`, `:295-335`; `api/admin/cv/save/route.ts:69-83` | Autosave 1 s após qualquer edição grava config em todos os idiomas (`route.ts:74-83`). Falha só vira `console.error` (`:340`). O botão "Salvar Padrão" (`:689-707`) faz a mesma coisa | N3 (controle e liberdade) | Qualquer edição (ou troca de idioma) muda o "CV padrão" sem aviso nem desfazer. Falha de rede some em silêncio | Separar rascunho local de padrão publicado. Padrão só via botão explícito, com indicador de "salvo / não salvo / erro" | M |
| ADM-008 | Alto | Teclado / foco (upload) | `projects/page.tsx:505-508` | `<label …><input type="file" … className="hidden" /></label>`. O input fica `display:none`, sem foco | WCAG 2.1.1 (teclado), 2.4.7 (foco visível), 4.1.2 | Quem usa só teclado não consegue enviar imagem | Botão real que chama `input.click()`, com input visualmente oculto mas focável (`sr-only`) e foco visível | P |
| ADM-009 | Alto | Rótulos de formulário | `contact/page.tsx:100-110`; `experience/page.tsx:120-155`; `education/page.tsx:110-137`; `skills/page.tsx:169-192`; `projects/page.tsx:394, 541-542, 586-587, 612-613, 399-447`; `cv-builder/page.tsx:795-840, 1065-1075, 1124-1134` | `<label>` e `<input>` são irmãos, sem `id`/`htmlFor`. Contagem de `htmlFor` no escopo: 0 | WCAG 1.3.1, 3.3.2, 4.1.2 | Leitor de tela anuncia campo sem nome; clicar no rótulo não foca o campo | Adicionar `id` e `htmlFor` em todos os pares (ou envolver o input no label) | M |
| ADM-010 | Alto | Nome acessível | `projects/page.tsx:730-732`; `cv-builder/page.tsx:1081-1083, 1405-1413`; `layout.tsx:54-57` | Botões só com ícone ou `×` sem `aria-label`. O único `aria-label` do escopo é o do tema (`layout.tsx:68`) | WCAG 4.1.2 | Leitor anuncia "botão" sem função | `aria-label` em excluir imagem, remover idioma, fechar histórico, menu | P |
| ADM-011 | Alto | Modal / teclado / foco | `cv-builder/page.tsx:1398-1465`; `components/admin/sidebar.tsx:86-99`; `layout.tsx:54-57` | Histórico é `div` fixa, sem `role="dialog"`, `aria-modal`, Escape, foco inicial ou retorno de foco. Drawer mobile fechado continua com links focáveis fora da tela (`sidebar.tsx:95-99`). Hambúrguer sem `aria-expanded` | WCAG 2.1.2, 2.4.3, 2.4.11, 4.1.2 | Teclado entra em conteúdo oculto; sem Escape, fica preso no modal | Usar `<dialog>` (ou Radix Dialog), `inert` no conteúdo de fundo e drawer fechado, `aria-expanded` no botão | M |
| ADM-012 | Alto | Status / live region | `contact/page.tsx:93`; `content/page.tsx:79`; `experience/page.tsx:112`; `education/page.tsx:103`; `skills/page.tsx:133`; `projects/page.tsx:381-385`; `cv-builder/page.tsx:731-735` | Mensagens de sucesso e erro são `div`s sem `role="status"` ou `aria-live`. Zero ocorrências de `aria-live` no escopo | WCAG 4.1.3 (mensagens de status) | Leitor de tela não anuncia "Salvo", "Erro ao salvar" | `role="status"` para sucesso e `role="alert"` para erro | P |
| ADM-013 | Alto | Prevenção de erros (N5) / controle (N3) | `experience/page.tsx:81`; `education/page.tsx:73`; `skills/page.tsx:95`; `projects/page.tsx:213` (e `:177` para imagens) | `confirm("Excluir?")` nativo, sem nome do item e sem desfazer | N5, N3 | Exclusão irreversível com texto genérico; confirmação "OK" reflexa | Diálogo próprio com nome do item e consequências; "Desfazer" por 5–10 s (exclusão lógica) | M |
| ADM-014 | Alto | Perda de dados (N5) | `content/page.tsx:54, 64-66, 45-52` | Trocar de seção refaz o fetch e descarta edições inline não salvas. Não há indicador de alteração nem race control no fetch | N5, N1 | Textos digitados desaparecem ao trocar de aba | Marcar item como "alterado", avisar ao sair, ou salvar tudo de uma vez; cancelar fetch antigo (`AbortController`) | M |
| ADM-015 | Alto | Contraste (texto) | `contact/page.tsx:93, 132`; `content/page.tsx:79`; `experience/page.tsx:112, 185`; `education/page.tsx:103, 166`; `skills/page.tsx:133, 232`; `projects/page.tsx:382`; `cv-builder/page.tsx:667-668, 732, 1081`; `cv-builder/page.tsx:619, 630` (`text-gray-400` sobre fundo claro) | Cores fixas `text-green-400`, `text-red-400`, `text-gray-400` sem variante do tema claro. Ex.: verde-400 (#4ade80) sobre branco fica em torno de 1,9:1 | WCAG 1.4.3 (4,5:1 texto) | Mensagens de sucesso/erro e status quase ilegíveis no tema claro (padrão atual é claro) | Variante por tema (ex.: `text-green-700`/`text-red-700` no claro) ou função de cor | P |
| ADM-016 | Alto | Contraste (seleção) | `projects/page.tsx:487`; `projects/page.tsx:665-681` | Chip selecionado `text-cyan-300` e badges de skill `text-cyan-400`/`bg-cyan-500/10` valem para os dois temas | WCAG 1.4.3 | No tema claro, a seleção de skill quase desaparece e as badges da tabela ficam sem contraste | Cores por tema (como em `cv-builder/page.tsx:159-160`, que já faz isso) | P |
| ADM-017 | Alto | Teclado (CV builder) | `cv-builder/page.tsx:1168-1185` | Cabeçalho de categoria é `div` com `onClick` (`:1169`), sem `button` nem `aria-expanded` | WCAG 2.1.1, 4.1.2 | Sem mouse, não dá para expandir categoria de skills | Envolver o título em `<button aria-expanded aria-controls>` | P |
| ADM-018 | Alto | Foco visível | `cv-builder/page.tsx:1189-1204` (checkbox `sr-only` em `:1201`) | Foco vai para o checkbox oculto. O `<label>` não tem `focus-within:ring` | WCAG 2.4.7 (foco visível), 2.4.11 | Usuário de teclado não vê qual skill está focada | `has-[:focus-visible]:ring-2` (ou `focus-within`) no label | P |
| ADM-019 | Alto | Hover-only / foco / toque | `projects/page.tsx:730` | Botão de excluir imagem com `opacity-0 group-hover:opacity-100`, sem `focus-visible:opacity-100` | WCAG 2.4.7, 2.1.1; N7 | Em telas de toque não há hover, e no teclado o botão some ao receber foco | Deixar visível sempre (ou ao foco e em `@media (hover:none)`) | P |
| ADM-020 | Alto | Prevenção de erros (N5) / efeitos colaterais | `projects/page.tsx:297-333`; `projects/page.tsx:277-292` | "Importar do GitHub" chama `setFormData` com dados do repo (apaga o texto digitado) e cria skills no banco (`POST /api/admin/skills`) sem confirmação | N5, N7 (flexibilidade) | Formulário em edição é sobrescrito; tags e skills são criadas sem o usuário ver | Aviso se houver edição em andamento; listar skills a criar e pedir confirmação | M |
| ADM-021 | Alto | Consistência / rótulos (N4, N2) | `projects/page.tsx:437-446` (rótulo "Destaque", checkbox "Cards Grandes") e `:620-623` ("Destaque"); `:399-432` ("Página", "Emenda (Home)", "Ver outros") | Dois controles alteram o mesmo campo `featured`, com nomes diferentes. Nomes internos (Spiral, Outros) aparecem como rótulo | N4 (consistência), N2 (linguagem do usuário) | Usuário não sabe qual marcar; dados podem ficar contraditórios na tela | Um único controle "Destaque (cards grandes)", com texto de ajuda que explique "Spiral" e "Outros" | P |
| ADM-022 | Alto | Dados / rótulo errado | `cv-builder/page.tsx:1432`; `api/admin/cv/save/route.ts:102, 125-126` | Histórico exibe `cv.template_id`, que é sempre `0` porque o INSERT grava literal `0` (`route.ts:126`) e ignora `templateId` do formulário (`:102`) | N1, N2 | Histórico mostra "0" como template; impossível saber qual template gerou cada PDF | Gravar `templateId` na coluna e exibir o nome do template | P |
| ADM-023 | Alto | Manutenção / repositório | `cv-builder/page.tsx:570, 586-596`; `api/admin/cv/save/route.ts:112-121`; `public/cv/` | Cada "Gerar PDF" cria 3 PDFs (pt/en/es) com `Date.now()` no nome, sem limpeza. 49 arquivos (748 KB) versionados no git em 5 commits | N7, N8 (manutenção) | Repositório cresce a cada geração; não há indicação de qual CV é o atual; histórico fica poluído | Guardar PDF no Blob (ou DB) com retenção; manter só o último por idioma/template; remover `public/cv/*.pdf` do git e adicionar ao `.gitignore` | M |
| ADM-024 | Alto | Teclado / alternativa (N7) | `projects/page.tsx:689-699` | Badges "P", "S", "O", "D" em `text-[10px]`, sem legenda visível; `-` para "não" (lido como traço) | WCAG 1.4.1 (cor), 1.3.1 | Usuário precisa adivinhar o que cada letra significa | Texto por extenso ou ícone com `aria-label`; legenda acima da tabela | P |
| ADM-025 | Alto | Segurança / operação | `api/admin/migrate/route.ts:4-11`; `api/admin/migrate-cv/route.ts:4-17` | `GET` e `POST` executam `runMigrations()`; `migrate-cv` roda `ALTER TABLE`. Não há autenticação própria (ver ADM-001) | N5, OWASP A01 | Migração de banco disparada por link ou prefetch | Restringir a POST autenticado, ou remover após aplicar | P |
| ADM-026 | Alto | Destrutivo / bug | `api/admin/projects/upload/route.ts:53-59` | `DELETE` com `fileName` usa `list({ prefix })` e apaga todo blob cujo nome começa com o valor. `project_app` apaga também `project_app2.png` | N5 | Excluir imagem de um projeto pode apagar imagens de outro | Exigir `url` exata; nunca usar prefixo para exclusão | P |
| ADM-027 | Alto | Feedback de upload (N1, N9) | `projects/page.tsx:167-172`; `projects/page.tsx:506`; `api/admin/projects/upload/route.ts:18-24` | Se `!res.ok`, não há mensagem (não existe `else`). O servidor responde o motivo (tipo, tamanho) e o cliente ignora. Só há spinner "Enviando..." sem percentual | N1, N9; WCAG 4.1.3 | Usuário não sabe por que o upload falhou nem quanto falta | Ler `error` da resposta; validar tipo e tamanho antes do envio; barra de progresso com `role="progressbar"` | M |

### ADM · Médio (32)

| ID | Severidade | Categoria | Arquivo:linha | Evidência | Critério | Impacto no usuário | Recomendação | Esforço |
|---|---|---|---|---|---|---|---|---|
| ADM-028 | Médio | Upload (cancelar) | `projects/page.tsx:155-158` | Cancelar o seletor de arquivo (`!file`) mostra "É preciso definir o src do projeto primeiro" | N9 (mensagem precisa) | Mensagem enganosa ao cancelar | Separar: `if (!file) return;` antes de checar `src` | P |
| ADM-029 | Médio | Upload / nomenclatura | `api/admin/projects/upload/route.ts:27-31`; `projects/page.tsx:393-394` | Nome do blob é `project_${projectSrc}${ext}` sem sufixo aleatório e sem validar o slug. `put` sem `allowOverwrite` explícito | N5 | Imagem nova pode substituir a anterior do mesmo projeto; slug com `/` vira pasta (a verificar com a SDK) | Validar slug (`^[a-z0-9-]+$`) e gravar com sufixo aleatório; trocar imagem é ação explícita | P |
| ADM-030 | Médio | Feedback / erro silencioso (N9) | `dashboard/page.tsx:40-57`; `projects/page.tsx:57-60`; `api/admin/projects/upload/route.ts:77-78` | Contagens do dashboard viram 0 se a API falhar (`Array.isArray` ? `:49-54`), sem mensagem. Lista de imagens retorna `[]` no erro (`upload/route.ts:77-78`) | N9, N1 | "Nenhuma imagem" ou "0 projetos" quando, na verdade, houve falha | Estado de erro com botão "tentar de novo" | P |
| ADM-031 | Médio | Feedback (N9) | `projects/page.tsx:126-127, 148-149, 568-570` | Falha na tradução só vai para `console.error`; o botão volta ao normal, sem mensagem | N9 | Usuário acha que traduziu e os campos seguem vazios | Mensagem de erro no campo, com opção de tentar de novo | P |
| ADM-033 | Médio | Rótulos repetidos (2.4.6, 2.4.4) | `contact/page.tsx:133`; `experience/page.tsx:184-185`; `education/page.tsx:165-166`; `skills/page.tsx:235-236`; `projects/page.tsx:703-704`; `content/page.tsx:112` | Vários "Editar" e "Excluir" iguais na mesma tela, sem nome do item | WCAG 2.4.4, 2.4.6 | Leitor de tela lista botões idênticos | `aria-label="Editar {nome}"` ou texto visualmente oculto com o nome | P |
| ADM-034 | Médio | Tabelas (1.3.1) | `skills/page.tsx:212-216`; `projects/page.tsx:643-650` | `<th>` sem `scope`; `<table>` sem `caption` | WCAG 1.3.1 | Leitor de tela não associa coluna e célula | `scope="col"` e `<caption class="sr-only">` | P |
| ADM-035 | Médio | Prevenção de duplo envio (N5) | `experience/page.tsx:158`; `education/page.tsx:140`; `skills/page.tsx:200`; `projects/page.tsx:631`; `contact/page.tsx:113` | Botão de salvar não é desabilitado durante a requisição | N5, N1 | Duplo clique cria registros duplicados | `disabled={saving}` e texto "Salvando…" | P |
| ADM-036 | Médio | Estados vazios (N1) | `contact/page.tsx:120-137`; `experience/page.tsx:170-190`; `education/page.tsx:152-171`; `skills/page.tsx:220-240`; `projects/page.tsx:654-708` | Sem mensagem nem CTA quando a lista está vazia (só o CV builder tem estado vazio) | N1, N6 | Tela em branco sem orientação | Ilustração curta com "Adicionar primeiro…" e botão | P |
| ADM-037 | Médio | Busca / filtro / paginação (N7) | `contact/page.tsx`; `experience/page.tsx`; `education/page.tsx`; `projects/page.tsx` (739 linhas, sem busca); `skills/page.tsx:135-161` (só filtro por categoria) | Apenas skills e o seletor de skills do CV têm filtro/busca (`cv-builder/page.tsx:1103-1110`) | N7 | Em listas longas (projetos), encontrar um item exige rolagem | Campo de busca em projetos e experiências | M |
| ADM-038 | Médio | Ordenação (N7) | `experience/page.tsx:155`; `education/page.tsx:137`; `skills/page.tsx:192`; `projects/page.tsx:450, 626`; `contact/page.tsx:110` | Ordem só por campo numérico digitado; não há setas nem arrastar. Teclado funciona, mas sem visão da ordem resultante | N7 | Ordenar exige adivinhar números | Setas "mover para cima/baixo" (acessíveis) ou arrastar com alternativa de teclado; mostrar ordem na lista | M |
| ADM-039 | Médio | Validação numérica | `contact/page.tsx:110`; `experience/page.tsx:155`; `education/page.tsx:137`; `skills/page.tsx:184, 192`; `projects/page.tsx:626` (`parseInt` sem fallback) vs `:450` (`\|\| 0`) | `parseInt("")` vira `NaN`, que o `JSON.stringify` transforma em `null` | N5, N4 | Campo vazio grava valor nulo sem aviso; comportamento difere entre telas | Fallback único (`Number.isFinite`) e `min`/`max` | P |
| ADM-040 | Médio | Truncamento (N6) | `projects/page.tsx:662` | `project.skill_ids.slice(0, 3)` sem indicador de "+N" | N6 (informação visível) | Tabela esconde skills sem avisar | Mostrar "+N" com tooltip/título | P |
| ADM-041 | Médio | Legibilidade | `skills/page.tsx:139, 151`; `projects/page.tsx:374, 665-681`; `cv-builder/page.tsx:1191` | Chips e badges em `text-[10px]` | WCAG 1.4.4 (texto redimensionável, legível); boa prática de tamanho mínimo | Texto mínimo 12 px | P |
| ADM-042 | Médio | Estado selecionado só por cor | `cv-builder/page.tsx:746-750` (template); `projects/page.tsx:485-489` (chips); `content/page.tsx:83-92` (seções); `layout.tsx` e `sidebar.tsx:108-116` (menu ativo sem `aria-current`) | Seleção diferenciada apenas por cor e fundo; sem `aria-pressed`/`aria-current` | WCAG 1.4.1, 4.1.2 | Leitor não anuncia qual está ativo | `aria-pressed` em botões de alternância, `aria-current="page"` no menu | P |
| ADM-043 | Médio | Classe Tailwind inválida (feedback visual) | `cv-builder/page.tsx:748` | `` `border-${colors.accentBorder.replace('/30','')}` `` gera `border-border-cyan-500`, classe inexistente. Só o fundo indica o template escolhido | WCAG 1.4.11 (contraste do indicador) | Borda de seleção do template não aparece | Usar a classe literal (`border-cyan-500` / `border-blue-400`) em um mapa | P |
| ADM-044 | Médio | Classes dinâmicas que o Tailwind não gera | `experience/page.tsx:172`; `content/page.tsx:87, 101`; `skills/page.tsx:221`; `projects/page.tsx:354, 372, 488, 529, 574, 600, 655`; `cv-builder/page.tsx:749`; `dashboard/page.tsx:119-140` (`hover:bg-gray-750`, cor inexistente no Tailwind padrão, `tailwind.config.ts:9-18`) | `hover:${...}` montado por template literal: o Tailwind só gera classes escritas por inteiro no código. Hover fica sem efeito | N8 (consistência), N4 | Sem feedback de hover em boa parte da UI (a verificar no navegador) | Mapear classes completas em objetos (como `getAdminThemeColors`) | M |
| ADM-045 | Médio | Ambiguidade de rótulo (N2) | `cv-builder/page.tsx:1434-1438` vs `:665-672` | Badge "Padrão" marca o item de índice 0 do histórico (o PDF mais recente), não o padrão salvo | N2 | Dois conceitos de "padrão" com nome igual | Rotular "Mais recente" no histórico | P |
| ADM-046 | Médio | Link enganoso / nova aba | `cv-builder/page.tsx:1444-1456` | "Baixar" abre PDF inline (`/cv/…pdf`) em nova aba (`target="_blank"`), sem indicar nova janela | WCAG 3.2.5 (AAA), 2.4.4; N2 | Usuário espera download e recebe visualização | Atributo `download` ou texto "Abrir PDF (nova aba)" | P |
| ADM-047 | Médio | Modelo mental (N4, N2) | `cv-builder/page.tsx:167, 598, 762-776, 782-793` | Um único estado `language` controla o idioma de edição dos dados **e** o idioma do PDF gerado. Dois seletores idênticos (PT-BR/EN-US/ES) em pontos diferentes | N4, N2 | Editar em PT e gerar em EN exige trocar o idioma de edição sem perceber | Separar "Editar em" de "Idioma do PDF" e mostrar o idioma no botão Gerar | M |
| ADM-048 | Médio | Idioma da interface (N4) | `cv-builder/page.tsx:619` ("Loading preview…"), `:122-128` (descrições dos templates em inglês, ex. "Traditional, ATS-friendly"), `:740, 762, 779, 1007, 1016, 1217, 1243, 1266, 1292, 1315, 1338, 1360` | Rótulos fixos em português (e um em inglês) mesmo com idioma EN/ES selecionado | N4 (consistência), WCAG 3.1.2 (idioma das partes) | Interface mistura três idiomas conforme a seleção | Mapa de textos por idioma, usado em todos os rótulos | M |
| ADM-049 | Médio | Dados pessoais no bundle (privacidade) | `cv-builder/page.tsx:238-266` | e-mail, telefone, WhatsApp, LinkedIn e GitHub são constantes no código cliente; a verificar se são só fallback | LGPD (minimização) | Dados de contato publicados no JS do painel, sem necessidade | Carregar apenas da API (`contact`) | P |
| ADM-050 | Médio | Acoplamento por rótulo | `cv-builder/page.tsx:506-509` | Dados do CV são buscados pelo texto do rótulo: `"Nome"`, `"Email"`, `"Telefone"`, `"WhatsApp"` | N4, manutenção | Renomear um contato no painel faz o CV usar o valor padrão sem aviso | Buscar por `id` ou campo fixo (`key`) | P |
| ADM-051 | Médio | Perda de edição (N5) | `cv-builder/page.tsx:189-216, 229-231` | Trocar de idioma refaz `fetchDefaultCV` e sobrescreve campos do estado atual com o config salvo | N5 | Edição não salva é substituída ao trocar de idioma | Mesclar só campos ausentes, ou pedir confirmação quando houver alteração | M |
| ADM-052 | Médio | Fallback silencioso | `api/cv/download/route.ts:38-50` | Se não houver PDF no idioma pedido, devolve o último PDF de qualquer idioma | N1, N9 | "Baixar CV em EN" pode entregar PDF em PT | Retornar 404 ou indicar o idioma real no cabeçalho | P |
| ADM-055 | Médio | Custo / exposição pública | `api/cv/generate/route.tsx:151-189`; `src/app/cv/page.tsx:11` | Endpoint público gera PDF a cada request (`Cache-Control: no-cache`), sem limite de uso. Template desconhecido cai em `ChronologicalCV` (`:170-171`) sem aviso | — | Qualquer um dispara geração de PDF no servidor; custo e latência | Cache com chave por config/idioma; limitar taxa; retornar erro para template inválido | M |
| ADM-056 | Médio | Localização incompleta (latente) | `api/cv/generate/route.tsx:72-73, 21-24` | `localizeField` só trata pt/en/es. Com `language=zh` ou `fr`, `getLocalizedValue` cai no português | N1, N4 | Pedido por `?language=zh` gera PDF em português. A UI do admin não oferece esses idiomas (`cv-builder/page.tsx:764`) | Retornar 400 para idiomas não suportados | P |
| ADM-057 | Médio | Consistência de idiomas | `content/page.tsx:29` (`lang` PT/EN) vs `experience/page.tsx:50-52` (PT, EN, ES, FR, ZH) | Conteúdo edita 2 idiomas; experiência, 5 | N4 (consistência) | Usuário não sabe por que o mesmo painel tem idiomas diferentes | Mesmo conjunto de idiomas em todo o painel | M |
| ADM-058 | Médio | Tema: duas fontes de verdade e código morto | `layout.tsx:18, 43-45`; `admin-theme-context.tsx:10, 15-29, 50-65` | Layout define `light` por padrão e renderiza placeholder escuro (`bg-gray-950`) antes do mount (flash). `AdminThemeProvider` (padrão `dark`, altera `documentElement`) não é importado por nenhum arquivo. `getAdminThemeColors` não é usado: cada tela repete o objeto `colors` | N4, N8 (manutenção) | Pisca escuro ao carregar no tema claro; mudanças de cor precisam ser feitas em 12 arquivos | Um provedor, um mapa de cores; remover o contexto não usado; validar o valor salvo (`layout.tsx:24`) | M |
| ADM-059 | Médio | Tema claro (controle nativo) | `projects/page.tsx:405, 417, 429, 443` | `border-gray-600 bg-gray-800` fixos nos checkboxes, mesmo no tema claro | WCAG 1.4.11 (contraste de componente de UI) | Checkboxes escuros em tela clara | Usar classes do tema, como nas outras telas | P |
| ADM-060 | Médio | Estado ativo do menu | `components/admin/sidebar.tsx:108-116` | Link ativo recebe só cor (`activeItem`), sem `aria-current="page"` | WCAG 1.4.1, 4.1.2 | Leitor não anuncia em qual seção está | `aria-current="page"` | P |
| ADM-061 | Médio | Estado de carregamento (N1, 4.1.3) | `dashboard/page.tsx:84-90`; `contact/page.tsx:69`; `experience/page.tsx:98`; `projects/page.tsx:335-341`; `cv-builder/page.tsx:651-657` | Spinner sem texto nem `role="status"` | WCAG 4.1.3 | Leitor não anuncia "Carregando"; tela só mostra um círculo girando | `role="status"` com texto oculto "Carregando…" | P |
| ADM-062 | Médio | Dados de formulário vs CV (consistência) | `experience/page.tsx:121, 125` (placeholders "May 2025", "Present"); `experience/page.tsx:121-125` (texto livre) | Datas em texto livre, com placeholder em inglês num painel em português. O CV concatena `"${start} - ${end || 'Atual'}"` (`cv-builder/page.tsx:522`; `route.tsx:118`) | N4; ATS (formato de data consistente) | Formatos de data inconsistentes entre entradas e no CV | Campos mês/ano com máscara ou seletor; placeholder em português | M |

### ADM · Baixo (9)

| ID | Severidade | Categoria | Arquivo:linha | Evidência | Critério | Impacto no usuário | Recomendação | Esforço |
|---|---|---|---|---|---|---|---|---|
| ADM-032 | Baixo | Bug (verificação de resposta) | `projects/page.tsx:72` | `const githubData = projectsRes.ok ? await githubRes.json() : [];` checa `projectsRes`, não `githubRes` | — | Se o GitHub falhar, `githubRes.json()` lança e o carregamento inteiro cai no `catch` | Usar `githubRes.ok` | P |
| ADM-053 | Baixo | Contrato de API | `api/cv/download/route.ts:75, 108` | `direct: \`api/cv/download?…\`` sem barra inicial (URL relativa) | — | Cliente que seguir o campo pode montar URL errada | Usar `/api/cv/download?…` | P |
| ADM-054 | Baixo | Desempenho | `api/cv/download/route.ts:6-21, 29` | `CREATE TABLE IF NOT EXISTS` executa em todo GET e engole erros (`catch {}`, `:20`) | — | Latência extra em cada download | Migrar uma vez; não executar DDL em GET | P |
| ADM-063 | Baixo | Login Basic | `api/auth/route.ts:3-10`; `middleware.ts:22-35` | Sem logout nem mensagem de senha errada; o navegador repete o prompt | N1, N9 | Usuário não consegue sair nem entende a falha | Página de login com logout; mensagem de erro | M |
| ADM-064 | Baixo | Robustez | `middleware.ts:10-11, 25-26` | `atob(authValue)` lança exceção com cabeçalho malformado; o middleware não captura | — | Resposta 500 em vez de 401 | `try/catch` e retorno 401 | P |
| ADM-065 | Baixo | Movimento | `dashboard/page.tsx:106` | `hover:scale-[1.02] transition-transform` sem `prefers-reduced-motion` (zero ocorrências no escopo) | WCAG 2.3.3 (AAA); boa prática | Animação para quem tem sensibilidade a movimento | `motion-safe:` | P |
| ADM-066 | Baixo | Manutenção | `api/admin/migrate-*` (11 rotas) | Rotas de migração de uma vez, ainda expostas e sem uso documentado no painel | N8 | Superfície de ataque e ruído | Remover após aplicar as migrações | P |
| ADM-067 | Baixo | Feedback de erro do PDF | `cv-builder/page.tsx:611` | "Erro ao gerar PDF" sem motivo nem ação | N9 | Usuário não sabe se o problema é dado ou servidor | Mostrar o erro e a seção afetada | P |
| ADM-068 | Baixo | Tipagem / manutenção | `projects/page.tsx:25, 52-53` (`any[]`); `cv-builder/page.tsx:171-172` (`any`) | Uso de `any` em dados de API e em listas | — | Erros de campo só aparecem em runtime | Tipar com os tipos de `lib/db/types` | M |

## CV — Geração de CV em PDF (templates e prévias)


### CV · Alto (6)

| ID | Severidade | Categoria | Arquivo:linha | Evidência | Critério | Impacto no usuário | Recomendação | Esforço |
|---|---|---|---|---|---|---|---|---|
| CV-001 | Alto | Metadados do PDF (ATS) | `templates/chronological.tsx:82`; `combination.tsx:75`; `creative.tsx:88`; `functional.tsx:85`; `minimal.tsx:75` | `<Document>` sem nenhuma prop (`title`, `author`, `subject`, `language`) nos 5 templates | PDF/UA e WCAG 2.4.2 (título), 3.1.1 (idioma da página) | Título do arquivo e idioma do documento ficam genéricos ou vazios para leitor de tela e ATS | Passar `title`, `author`, `subject` e `language` (conferir suporte na versão instalada de `@react-pdf/renderer`) | P |
| CV-002 | Alto | Links clicáveis | `templates/chronological.tsx:88-94`; `combination.tsx:81-87`; `creative.tsx:109-115`; `functional.tsx:91-97`; `minimal.tsx:81-87` | `<Link href={...}>`. O próprio projeto usa `src` em `project-title.tsx:19`. Os tipos aceitam ambos (`react-pdf.browser.d.ts`, `href?` e `src?`) | WCAG 2.4.4, 1.3.1; a verificar: anotações de link no PDF gerado | Email, telefone, LinkedIn, GitHub e portfólio podem não ser clicáveis no PDF | Padronizar em `src` como em `project-title.tsx`, e confirmar extraindo as anotações do PDF | P |
| CV-003 | Alto | Ordem de leitura / colunas | `templates/combination.tsx:103-199` (duas colunas); `creative.tsx:7, 88-123` (sidebar antes da experiência) | Layout com `flexDirection: "row"` e colunas paralelas | WCAG 1.3.2 (sequência significativa); ATS | Extratores misturam linhas de colunas diferentes; contato e formação aparecem antes da experiência | Template de coluna única para versão ATS; multi-coluna só como variante visual, com aviso na UI | G |
| CV-004 | Alto | Fidelidade às flags de seção | `templates/combination.tsx:107, 121, 137, 171, 180`; `creative.tsx:118, 127, 152, 166`; `minimal.tsx:104, 118, 177` (experiência, formação e idiomas; projetos e skills já são filtrados em `:132` e `:166`); `preview/chronological.tsx:89, 103, 119, 138, 145` | Seções renderizadas sem checar `includeExperience`, `includeEducation`, `includeLanguages` ou `includeProjects` (ex.: `combination.tsx:107` faz `data.experience.map` direto) | N1, consistência: o que o usuário vê é o que sai | Desmarcar "Experiência" no painel não remove a seção do PDF | Aplicar o mesmo gate em todos os templates e prévias, com helper compartilhado | M |
| CV-005 | Alto | Idioma do conteúdo | `templates/combination.tsx:189, 191-193` ("Additional Data", "Willingness to travel", "Driver's License", "Vehicle"); `preview/functional.tsx:91` ("Key Projects") | Texto fixo em inglês, ignorando `t.additionalData` e similares que já existem no objeto `t` | WCAG 3.1.2 (idioma das partes) | CV em português ou espanhol com seção em inglês | Trocar por `t.additionalData`, `t.willingnessToTravel`, `t.driverLicense`, `t.vehicle` (já definidos) e por `t.projects` | P |
| CV-006 | Alto | Dado preenchido não sai | `templates/chronological.tsx:196-201` é o único que renderiza `additionalInfo`; `combination`, `creative`, `functional`, `minimal` e nenhuma prévia leem o campo. Campo existe em `cv-builder/page.tsx:889-897` | `data.additionalInfo` ausente nos outros 4 templates e em 5 prévias | Consistência entre painel e saída | "Certificações, cursos, prêmios" digitados no painel somem de 4 de 5 CVs | Renderizar em todos os templates e prévias, ou ocultar o campo para os que não usam | M |

### CV · Médio (11)

| ID | Severidade | Categoria | Arquivo:linha | Evidência | Critério | Impacto no usuário | Recomendação | Esforço |
|---|---|---|---|---|---|---|---|---|
| CV-007 | Médio | Idioma do conteúdo | `templates/minimal.tsx:135` ("Projetos" fixo); `preview/minimal.tsx:106` | Título de seção em português sem `t.projects` | WCAG 3.1.2 | Seção de projetos em PT dentro de CV em inglês | Usar `t.projects` | P |
| CV-008 | Médio | Fidelidade prévia x PDF (fonte) | PDF: `fontFamily: "Helvetica"` em `chronological.tsx:5`, `combination.tsx:5`, `creative.tsx:7`, `functional.tsx:6`, `minimal.tsx:5`. Prévia: `fontFamily: "Inter, sans-serif"` em `preview/chronological.tsx:60`, `combination.tsx:59`, `creative.tsx:61`, `functional.tsx:63` | Família de fonte diferente entre prévia e PDF | Consistência | Quebras de linha e largura de texto na prévia não correspondem ao PDF; ajustes visuais feitos pela prévia não valem | Usar Helvetica na prévia, ou registrar Inter nos PDFs (ver CV-011) | M |
| CV-009 | Médio | Tamanho mínimo de fonte | Tags 7 pt: `chronological.tsx:155, 169`; `combination.tsx:148, 162`; `creative.tsx:177, 191`; `minimal.tsx:143, 157`. Skill 7 pt: `chronological.tsx:21`. Sidebar 7,5 pt: `creative.tsx:16, 134`. Prévia 7 px: `preview/chronological.tsx:129` | Tamanhos abaixo de 8 pt para texto impresso | WCAG 1.4.4 (boa prática de legibilidade impressa; ≥ 8 pt) | Tags e skills ilegíveis para quem imprime ou tem baixa visão | Mínimo de 8 pt para qualquer texto; tags em 8 pt | P |
| CV-010 | Médio | Contraste | `chronological.tsx:155` (tag `#64748b` sobre `#f1f5f9`, 7 pt: ≈ 4,3:1); `preview/chronological.tsx:129` (`text-gray-500` sobre `bg-gray-100`, 7 px) | Tags de texto pequeno abaixo de 4,5:1 | WCAG 1.4.3 | Tags de projeto difíceis de ler | Escurecer para `#475569` ou `#334155` | P |
| CV-011 | Médio | Fontes embutidas / caracteres | Os 5 templates usam fontes padrão (`fontFamily: "Helvetica"`) e não há `Font.register` em nenhum arquivo do escopo | Helvetica padrão não é embutida no PDF; sem suporte a chinês | PDF/UA (fontes embutidas); a verificar com CV em zh | Fonte pode ser substituída pelo leitor; idiomas fora de WinAnsi não saem corretamente | Registrar uma TTF com subset embutido (ex.: Inter ou Noto Sans) | M |
| CV-012 | Médio | Quebra de página | Todos os templates: `wrap: false` dentro de `StyleSheet.create` (ex.: `chronological.tsx:6-21`, `creative.tsx:12-30`, `minimal.tsx:7-17`) | `wrap` é prop de componente (`<View wrap={false}>`, usada corretamente em `chronological.tsx:146`), não propriedade de estilo | Layout (a verificar gerando PDF com várias experiências) | Entradas podem ser cortadas entre páginas, achatando a leitura | Passar `wrap={false}` como prop e remover de `styles`; testar CV longo | P |
| CV-013 | Médio | Estrutura semântica (seções) | `templates/functional.tsx:101` (resumo sem título); `minimal.tsx:93` (sem título); `creative.tsx:96` (sidebar sem título); `preview/functional.tsx:79` mostra "Resumo Profissional" | Resumo sem cabeçalho no PDF, com cabeçalho na prévia | ATS (reconhecimento de seções); consistência | Recrutador e ATS não identificam o resumo; prévia e PDF diferem | Cabeçalho "Resumo Profissional" (`t.professionalSummary`) em todos os templates | P |
| CV-014 | Médio | Terminologia (ATS) | `templates/functional.tsx:73` ("Linguagens"), usado em `functional.tsx:192` para idiomas humanos | "Linguagens" é o termo de linguagens de programação; a chave correta `languagesList` (idiomas) existe em `functional.tsx:75` mas não é usada | Clareza e palavras-chave | Recrutador ou ATS lê idiomas falados como linguagens de programação | Usar `t.languagesList` | P |
| CV-015 | Médio | Conteúdo cortado sem aviso | `templates/combination.tsx:141, 155` (`slice(0,1)` e `slice(1,3)`); `creative.tsx:170, 184` (`slice(0,1)` e `slice(1,4)`); `chronological.tsx:148, 162` e `minimal.tsx:136, 150` (sem limite) | Limite de projetos diferente por template, sem aviso | N1, N9 | Projetos desaparecem do CV sem explicação; a prévia (ex.: `preview/combination.tsx:123`) mostra o mesmo corte, sem aviso | Mostrar "+N projetos omitidos" na prévia, ou limitar pelo espaço medido | M |
| CV-016 | Médio | Duplicação de código | `interface CVData` em 10 arquivos (ex.: `templates/chronological.tsx:30-60`, `preview/chronological.tsx:7-36`); `cleanPhone` em 10; bloco de contato em 5 templates (`chronological.tsx:88-94`); mapa de templates em `cv-builder/page.tsx:561-567` e `:620-626` e em `api/cv/generate/route.tsx:11-17` | Mesma lógica repetida em 10 arquivos e 3 rotas/telas | N8 (manutenção) | Correções (CV-004, 005, 013, 019) já precisam ser feitas em vários lugares e estão divergindo | Um tipo de dados, um renderizador de contato e um mapa de templates compartilhados | G |
| CV-017 | Médio | Layout multipágina | `templates/creative.tsx:7-8` (`flexDirection: "row"`, sidebar com `minHeight: 770`) | Página extra de conteúdo principal repete a página sem sidebar (a verificar gerando PDF com 3+ experiências) | Layout | Página 2 sem sidebar, com ordem e design quebrados | Sidebar com altura fixa por página, ou evitar overflow com limite de conteúdo | M |

### CV · Baixo (5)

| ID | Severidade | Categoria | Arquivo:linha | Evidência | Critério | Impacto no usuário | Recomendação | Esforço |
|---|---|---|---|---|---|---|---|---|
| CV-018 | Baixo | Texto extraído (ATS) | `templates/chronological.tsx:13`; `creative.tsx:23`; `minimal.tsx:11` (`textTransform: "uppercase"` com `letterSpacing`) | Títulos de seção em caixa alta e espaçados (a verificar: extração pode trazer "EXPERIÊNCIA" ou letras separadas) | ATS | Palavras-chave de seção podem não casar | Manter texto em caixa normal e deixar uppercase só visual; testar extração | P |
| CV-019 | Baixo | Consistência de rótulos | "Disponibilidade para mudar" em `templates/functional.tsx:78` e `minimal.tsx:70`; "...de residência" em `chronological.tsx:76`, `preview/chronological.tsx:52`, `preview/combination.tsx:51`, `preview/functional.tsx:55`, `preview/minimal.tsx:47` | Mesmo campo com dois rótulos | Consistência (N4) | Rótulo muda conforme o template | Um único `t` compartilhado | P |
| CV-020 | Baixo | Consistência prévia x PDF (rótulo) | `preview/combination.tsx:43` ("Habilidades Principais") x `templates/combination.tsx:70` ("Habilidades"); `preview/minimal.tsx:41` ("Experiência") x `templates/minimal.tsx:64` ("Experiência Profissional") | Título de seção diferente entre prévia e PDF | Consistência (N4) | Prévia promete um título que o PDF não usa | Unificar o `t` (ver CV-016) | P |
| CV-021 | Baixo | Código morto | `forcePageBreak: "no"` em `chronological.tsx:5`, `combination.tsx:5`, `creative.tsx:7`, `functional.tsx:6`, `minimal.tsx:5` (chave não usada pelo react-pdf: a verificar); `t.complementaryCourses` não usado (`chronological.tsx:69`, `combination.tsx:69`, `functional.tsx:75`) | Chaves e rótulos sem uso | Manutenção | Ruído; falsa sensação de controle de quebra | Remover | P |
| CV-022 | Baixo | Formato de telefone | `templates/chronological.tsx:89` (`tel:${data.phone}`); mesmo padrão em todos os templates | `tel:+55 41 9XXXX-XXXX` contém espaços; o formato correto do esquema `tel:` não tem espaços | Interoperabilidade de link | Link `tel:` com `cleanPhone`, mantendo o `+` | P |
