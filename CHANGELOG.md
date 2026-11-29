# Changelog — Fisio em Casa

Registro das melhorias implementadas na refatoração e redesenho completo do projeto.

---

## Fase 5 — Verificação Final e Documentação
- Atualização completa do `README.md` documentando as novas telas, arquitetura modular, decisões de produto (remoção da câmera/IA do fluxo) e instruções de execução local.
- Criação deste `CHANGELOG.md` resumindo todas as fases.
- Verificação end-to-end em desktop (`1366px`), tablet (`768px`) e celular (`390px`), nos modos claro e escuro, navegação por teclado e zero erros no console.

## Fase 4 — Padronização das 20 Ilustrações Paramétricas SVG (`e0bae18`)
- Criado o motor vetorial articulado `js/illustrations/figure.js` e o player unificado `js/illustrations/player.js` (**26,2 KB no total**, eliminando ~8,5 MB de GIFs heterogêneos).
- Padronizados todos os 20 exercícios em `viewBox="0 0 320 240"`, linha do chão fixa em `y = 210`, estilo flat com cores via tokens CSS (suporte nativo a modo escuro), destaque pulsante no músculo-alvo e apenas equipamentos domésticos.
- Adicionados controles padronizados em HTML (pausar/reproduzir, velocidade `0,5× / 1×` e legenda de fase), `IntersectionObserver` e modo acessível `prefers-reduced-motion` com 2 quadros estáticos lado a lado.
- Removidos `assets/gifs/` e `js/data/legacySvgs.js`, bem como campos legados `visualType`/`gif`/`svgId`.
- Criada a página de QA `illustrations.html` exibindo todos os 20 exercícios lado a lado com controles de tema, guia do chão e simulação de movimento reduzido.

## Fase 3 — Nova Identidade Visual, Treino Guiado, EVA e Prescrição (`b3ff487`)
- Nova identidade visual voltada para adultos e idosos: tipografia *Fraunces* + *Atkinson Hyperlegible* (corpo ≥ 16px, botões ≥ 48px), fundo off-white quente (`#FAF8F4`), verde-azulado sóbrio (`#0F766E`) e coral suave (`#E8775A`), logo próprio em SVG e conjunto único de ícones SVG (sem emojis).
- **Modo Treino Guiado (`s-guided`):** tela cheia focada com contador de séries, navegação de passos, pausar/retomar, timer circular de descanso com sinal sonoro opcional (Web Audio API) e vibração (`navigator.vibrate`).
- **Autoavaliação enriquecida (`s-checkin`):** percepção de esforço, escala visual de dor EVA 0–10 com 5 rostinhos SVG, conclusão das séries (*Sim / Parcial / Não*) e avanço direto ao próximo exercício.
- **Editor de Prescrição do Fisioterapeuta (`s-physio-prescribe`):** biblioteca dos 20 exercícios com filtro por região e busca, permitindo adicionar, remover e personalizar séries, repetições, descanso e observações por paciente com atualização imediata.
- Busca e filtros por condição na lista de pacientes e mini-cards de resumo no painel do fisioterapeuta.

## Fase 2 — Arquitetura Modular e Acessibilidade (`e799906`)
- Separação do antigo `js/app.js` (3.112 linhas) em ES Modules: `js/data/*`, `js/store.js`, `js/router.js`, `js/utils.js`, `js/ui/*` e `js/main.js`.
- Remoção total de atributos `style="..."` e `onclick="..."` inline do HTML e templates JS.
- Conversão de todos os elementos clicáveis em `<button>` e `<a>` semânticos com foco visível, `aria-label`, `aria-live` no toast e atalhos de teclado (`Esc`).
- Adição de `<meta name="description">`, `assets/favicon.svg` e `assets/og-image.svg`.

## Fase 1 — Correção de Bugs Críticos e Fluxos (`d95e948`)
- Corrigida entidade literal `&rarr;` no botão principal do painel do paciente.
- Implementada triagem clínica real (`evaluateTriage`) com critérios de dor ≥ 6/10, sessão difícil, 3+ dias sem treinar e adesão semanal < 50%, com dados de demonstração datados (Beatriz e João em alerta).
- Criadas telas dedicadas para o fisioterapeuta: `s-physio-evolucao` (visão geral da clínica) e `s-physio-perfil` (perfil profissional).
- Corrigida manutenção da aba ativa conforme a tela de origem ao abrir exercícios e fichas.
- Removido o arquivo duplicado `fisio-em-casa.html`.
- Adicionada sanitização `escapeHTML()` contra XSS em todo dado inserido pelo usuário.
- Validação completa por campo no cadastro (com escolha de perfil Paciente/Fisioterapeuta, e-mail único e senha mínima de 4 caracteres).
- Cálculos de evolução, adesão semanal, frequência e tempo total da rotina derivados dinamicamente do histórico salvo.
- Removida a tela simulada de análise por câmera/IA do fluxo do paciente e movido o conceito para "Proposta futura" em **Sobre**.
