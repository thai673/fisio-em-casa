# Fisio em Casa — Fisioterapia Domiciliar Orientada

Plataforma web estática de apoio à realização de exercícios fisioterapêuticos domiciliares para adultos e idosos.  
**Projeto A3 — Unidade Curricular: Movimento Humano** · Universidade São Judas Tadeu (USJT) · Profa. Dra. Patrícia M. Franciulli.

- **Aplicação online (GitHub Pages):** [https://thai673.github.io/fisio-em-casa/](https://thai673.github.io/fisio-em-casa/)
- **Página de QA das 20 ilustrações:** [`illustrations.html`](https://thai673.github.io/fisio-em-casa/illustrations.html)

---

## Fluxo central do produto

1. **Prescrição pelo fisioterapeuta:** o profissional seleciona exercícios na biblioteca (com filtro por região: joelho, coluna, ombro e equilíbrio), define séries, repetições, tempo de descanso e observações personalizadas para cada paciente.
2. **Execução guiada em casa pelo paciente:** o paciente abre seu treino do dia, consulta as instruções em linguagem simples e acompanha o **Modo Treino Guiado** com contador de séries, timer circular de descanso (com alerta sonoro opcional e vibração) e ilustrações animadas padronizadas.
3. **Autoavaliação estruturada:** ao finalizar cada exercício, o paciente registra esforço (*Tranquilo / Moderado / Difícil*), **escala visual de dor EVA 0–10** com rostinhos SVG, conclusão das séries (*Sim / Parcial / Não*) e observações.
4. **Triagem e acompanhamento clínico:** o painel do fisioterapeuta calcula automaticamente a aderência semanal, dor média e dias sem treinar a partir do histórico real, destacando na triagem pacientes que relataram dor ≥ 6/10, sessão difícil, 3+ dias sem treinar ou adesão semanal < 50%.

> **Aviso clínico:** o aplicativo tem caráter educativo e de apoio. Ele **não realiza diagnóstico** e **não substitui** a avaliação presencial, a prescrição nem o acompanhamento do fisioterapeuta.

---

## Decisão sobre câmera e análise por IA

O grupo decidiu **remover a análise de movimento por câmera/IA do fluxo do paciente** para manter a proposta honesta, acessível para idosos e livre de métricas simuladas apresentadas como resultados clínicos reais.  
O estudo conceitual (integração futura com *Google MediaPipe Pose Landmarker* e o *Ciclo de Controle Motor em Alça Fechada* de Schmidt & Wrisberg) foi mantido exclusivamente na seção **"Proposta futura (conceito)"** da tela **Sobre**.

---

## Perfis de demonstração (senha padrão: `1234`)

Na tela de login, abra o acordeão **"Contas de demonstração (acesso em 1 clique)"**:

| Perfil | E-mail | Condição / Função |
| :--- | :--- | :--- |
| **Maria Silva** | `maria@fisioemcasa.com` | Gonartrose (osteoartrose de joelho) — 5 exercícios |
| **João Pereira** | `joao@fisioemcasa.com` | Lombalgia crônica — 5 exercícios *(entra na triagem por dias sem treinar e adesão semanal)* |
| **Antônio Costa** | `antonio@fisioemcasa.com` | Risco de queda e equilíbrio — 5 exercícios |
| **Beatriz Nunes** | `beatriz@fisioemcasa.com` | Tendinopatia do manguito rotador — 5 exercícios *(entra na triagem por dor 7/10 ontem e sessão difícil)* |
| **Carla Mendes** | `carla@fisioemcasa.com` | Pós-operatório de reconstrução de LCA — 5 exercícios |
| **Dra. Ana Ribeiro** | `ana@fisioemcasa.com` | **Fisioterapeuta** — Painel de triagem, diretório, prescrição, evolução geral e perfil profissional |

---

## Ilustrações paramétricas SVG (padronização)

Os 20 exercícios utilizam um **único motor vetorial paramétrico** (`js/illustrations/figure.js` + `js/illustrations/player.js`, total **~26 KB**, substituindo ~8,5 MB de GIFs heterogêneos de terceiros):

- Mesmo personagem articulado em `viewBox="0 0 320 240"` (4:3) e linha do chão fixa (`y = 210`).
- Cores 100% controladas por tokens CSS, adaptando-se automaticamente ao modo claro e ao modo escuro.
- Apenas equipamentos domésticos (cadeira comum, colchonete, toalha enrolada, mesa, faixa elástica na porta, bastão e degrau baixo).
- Destaque pulsante em coral no músculo-alvo sincronizado com a fase de esforço.
- Controles padronizados em HTML (pausar/reproduzir, velocidade `0,5× / 1×`, legenda de fase), `IntersectionObserver` para pausar fora da tela e modo acessível `prefers-reduced-motion` com 2 quadros estáticos lado a lado (`Início → Final`).

---

## Arquitetura do projeto (HTML + CSS + ES Modules puros)

Sem frameworks e sem etapa de build — roda diretamente como site estático no GitHub Pages:

```text
.
├── index.html                   # Aplicação principal (SPA acessível)
├── illustrations.html           # Página de QA com os 20 exercícios lado a lado
├── assets/
│   ├── favicon.svg              # Logo oficial em SVG
│   └── og-image.svg             # Imagem de compartilhamento Open Graph
├── css/
│   └── style.css                # Design system (tokens, temas claro/escuro, responsivo)
├── js/
│   ├── main.js                  # Inicialização e delegação global de eventos
│   ├── store.js                 # Estado, localStorage (v6), migração, backup JSON e tema
│   ├── router.js                # Troca de telas, sidebar desktop e navbar mobile
│   ├── utils.js                 # escapeHTML, datas, métricas dinâmicas e triagem
│   ├── data/
│   │   ├── exercises.js         # 20 exercícios (linguagem simples + ficha biomecânica + keyframes)
│   │   ├── patients.js          # 5 pacientes com histórico datado e prescrições
│   │   └── users.js             # Credenciais de demonstração
│   ├── illustrations/
│   │   ├── figure.js            # Boneco paramétrico articulado (vistas lateral, frontal e posterior)
│   │   └── player.js            # Player unificado (rAF, IntersectionObserver, reduced-motion)
│   └── ui/                      # Um módulo por tela (auth, patientDash, guidedWorkout, checkin, physioPrescribe...)
├── docs/                        # Diário de bordo, roteiro de testes e referências
├── README.md
└── CHANGELOG.md
```

---

## Como rodar localmente

Como o projeto usa **ES Modules** (`<script type="module">`), abra-o através de um servidor HTTP estático local (não diretamente via `file://`):

```bash
# Usando Python 3
python -m http.server 8000

# Ou usando Node.js (npx)
npx serve .
```

Em seguida, acesse `http://localhost:8000/` (aplicativo) ou `http://localhost:8000/illustrations.html` (QA das ilustrações).

---

## Acessibilidade e design system

- **Tipografia:** títulos em *Fraunces* e texto/interface em *Atkinson Hyperlegible* (criada para máxima legibilidade e baixa visão), com corpo mínimo de `16px`, apoio `14px` e botões com altura mínima de `48px`.
- **Paleta:** verde-azulado sóbrio (`#0F766E`), fundo off-white quente (`#FAF8F4`), coral suave (`#E8775A`) e modo escuro com contraste AA.
- **Teclado e leitores de tela:** todos os elementos clicáveis são `<button>` ou `<a>` semânticos, com foco visível, `aria-label`, `aria-live` no toast e atalho `Esc` para voltar.
- **Privacidade:** os dados ficam salvos apenas no navegador (`localStorage`), com opção de exportação/backup em JSON e restauração dos dados iniciais.
