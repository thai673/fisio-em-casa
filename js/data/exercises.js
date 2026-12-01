/**
 * Biblioteca dos 20 exercícios fisioterapêuticos domiciliares
 * Contém instruções simples para o paciente, configuração da ilustração paramétrica SVG e ficha biomecânica completa.
 */

export const REGION_LABELS = {
  todos: 'Todas as regiões',
  joelho: 'Joelho e perna',
  coluna: 'Coluna e abdômen',
  ombro: 'Ombro e postura',
  equilibrio: 'Equilíbrio e marcha'
};

export const EXERCISES = [
  {
    "id": "isometria_quadriceps",
    "name": "Contração isométrica do quadríceps",
    "region": "joelho",
    "patientObjective": "Acordar e fortalecer a musculatura da frente da coxa sem dobrar nem forçar o joelho.",
    "objective": "Ativar e recrutar o quadríceps femoral sem sobrecarga ou cisalhamento articular, prevenindo a inibição muscular artrogênica.",
    "defaultSets": 3,
    "defaultReps": "10 contrações de 6 s",
    "sets": "3× 10 contrações de 6 s",
    "restSec": 30,
    "durationMin": 3,
    "time": "~3 min",
    "isIsometric": true,
    "caption": "Perna estendida com toalha sob o joelho ↔ Pressão para baixo",
    "steps": [
      "Sente-se com as costas apoiadas e a perna estendida à frente sobre a cama ou tapete.",
      "Coloque uma pequena toalha enrolada logo abaixo da parte posterior do joelho.",
      "Pressione a parte de trás do joelho firmemente contra a toalha, 'esmagando-a' contra o chão.",
      "Sustente a contração firme da coxa por 5 a 6 segundos.",
      "Relaxe por 3 segundos e repita o ciclo conforme prescrito."
    ],
    "precautions": [
      "Não prenda a respiração (evite a manobra de Valsalva); expire suavemente durante a contração.",
      "Não force se houver dor em pontada na patela; mantenha a pressão moderada e confortável.",
      "Mantenha o tornozelo relaxado ou em leve dorsiflexão, focando a força na coxa."
    ],
    "joints": "Femorotibial e Femoropatelar (em extensão mantida a 0°)",
    "planes": "Isométrico (sem deslocamento angular de planos)",
    "moves": "Contração estática voluntária máxima sustentada (isometria)",
    "muscles": "Quadríceps femoral (Vasto medial oblíquo/VMO, Vasto lateral, Vasto intermédio e Reto femoral)",
    "antagonistsSynergists": "Antagonistas: Isquiotibiais (relaxamento recíproco). Estabilizadores: Tensor da fáscia lata.",
    "contraction": "Isométrica (tensão muscular contínua sem alteração no comprimento da fibra).",
    "lever": "3ª Classe em equilíbrio isométrico contra resistência da superfície.",
    "why": "Fundamental nas fases iniciais de gonartrose e pós-operatório imediato de LCA. Mantém o tônus da coxa sem gerar atrito na cartilagem articular.",
    "illustration": {
      "view": "side",
      "viewReason": "Vista lateral mostra a perna estendida com a toalha sob o joelho.",
      "props": [
        "mat",
        "towel_knee"
      ],
      "targetMuscle": "quadriceps",
      "isometricHold": "Segure 6 s",
      "phaseLabels": [
        "Pressione contra a toalha",
        "Mantenha a coxa firme",
        "Relaxe devagar"
      ],
      "ariaDescription": "Pessoa sentada no colchonete com a perna esticada e toalha enrolada sob o joelho, contraindo a frente da coxa.",
      "keyframes": [
        {
          "px": 152,
          "py": 191,
          "torso": -136,
          "headTilt": 10,
          "hipL": -3,
          "kneeL": 2,
          "footL": -75,
          "hipR": -4,
          "kneeR": 2,
          "footR": -75,
          "armL": 114,
          "elbowL": 68,
          "armR": 108,
          "elbowR": 64,
          "towelPress": 0
        },
        {
          "px": 152,
          "py": 191,
          "torso": -136,
          "headTilt": 10,
          "hipL": -3,
          "kneeL": 2,
          "footL": -75,
          "hipR": 0,
          "kneeR": 0,
          "footR": -94,
          "armL": 114,
          "elbowL": 68,
          "armR": 108,
          "elbowR": 64,
          "towelPress": 3.5
        }
      ]
    }
  },
  {
    "id": "slr",
    "name": "Elevação da perna estendida (SLR)",
    "region": "joelho",
    "patientObjective": "Fortalecer a frente da coxa e o quadril mantendo o joelho esticado e protegido.",
    "objective": "Fortalecer o reto femoral e flexores de quadril mantendo o joelho travado, sem estresse femoropatelar por atrito articular.",
    "defaultSets": 3,
    "defaultReps": "10 repetições",
    "sets": "3× 10 repetições",
    "restSec": 45,
    "durationMin": 4,
    "time": "~4 min",
    "isIsometric": false,
    "caption": "Deitado ↔ Elevação com joelho estendido até 45°",
    "steps": [
      "Deite-se de costas em uma superfície firme, com uma perna flexionada e a outra esticada.",
      "Contraia a coxa da perna estendida, travando firmemente o joelho em linha reta.",
      "Eleve a perna reta até a altura do joelho oposto (cerca de 40° a 45° de inclinação).",
      "Mantenha por 1 a 2 segundos no topo de forma controlada.",
      "Desça lentamente, tocando o calcanhar suavemente no chão antes da próxima repetição."
    ],
    "precautions": [
      "Não arqueie a coluna lombar ao erguer a perna; mantenha o abdômen ativo.",
      "Não deixe o joelho dobrar durante o movimento; a perna deve subir como uma haste rígida.",
      "A perna oposta deve permanecer flexionada com o pé apoiado para proteger a região lombar."
    ],
    "joints": "Coxofemoral (móvel) e Femorotibial (estabilizada em 0° de extensão)",
    "planes": "Plano Sagital em torno do Eixo Látero-Lateral",
    "moves": "Flexão de quadril com joelho estendido mantido em isometria",
    "muscles": "Quadríceps femoral (Reto femoral, vastos), Iliopsoas e Tensor da fáscia lata",
    "antagonistsSynergists": "Antagonistas: Glúteo máximo e Isquiotibiais. Estabilizadores: Core abdominal e pelve.",
    "contraction": "Concêntrica no quadril com isometria contínua do quadríceps na extensão do joelho.",
    "lever": "3ª Classe (Interpotente) com braço de resistência longo, exigindo torque motor estável.",
    "why": "Padrão de ouro na reabilitação de LCA e artrose femoropatelar: estimula o quadríceps sem permitir o deslizamento patelar sob carga flexionada.",
    "illustration": {
      "view": "side",
      "viewReason": "Vista lateral evidencia o joelho esticado subindo até 45° sem tirar a lombar do colchonete.",
      "props": [
        "mat"
      ],
      "targetMuscle": "quadriceps",
      "phaseLabels": [
        "Eleve a perna reta",
        "Segure no alto",
        "Desça devagar",
        "Respire e prepare"
      ],
      "ariaDescription": "Pessoa deitada de costas no colchonete com uma perna dobrada e a outra subindo esticada até 45 graus.",
      "keyframes": [
        {
          "px": 162,
          "py": 192,
          "torso": 180,
          "headTilt": 0,
          "hipL": -44,
          "kneeL": 54,
          "footL": 0,
          "hipR": 0,
          "kneeR": 0,
          "footR": -88,
          "armL": 8,
          "elbowL": 4,
          "armR": 8,
          "elbowR": 4
        },
        {
          "px": 162,
          "py": 192,
          "torso": 180,
          "headTilt": 0,
          "hipL": -44,
          "kneeL": 54,
          "footL": 0,
          "hipR": -43,
          "kneeR": -43,
          "footR": -131,
          "armL": 8,
          "elbowL": 4,
          "armR": 8,
          "elbowR": 4
        }
      ]
    }
  },
  {
    "id": "sentar_levantar",
    "name": "Sentar e levantar da cadeira",
    "region": "joelho",
    "patientObjective": "Ganhar força nas pernas para levantar da cadeira, caminhar e subir escadas com mais firmeza.",
    "objective": "Fortalecer a musculatura extensora dos membros inferiores em cadeia cinética fechada funcional, essencial para a autonomia e marcha.",
    "defaultSets": 3,
    "defaultReps": "10 repetições",
    "sets": "3× 10 repetições",
    "restSec": 60,
    "durationMin": 4,
    "time": "~4 min",
    "isIsometric": false,
    "caption": "Posição sentada com tronco ereto ↔ Extensão completa em pé",
    "steps": [
      "Sente-se no terço anterior de uma cadeira firme e estável, com pés apoiados na largura dos quadris.",
      "Incline o tronco levemente à frente a partir do quadril, mantendo as costas retas.",
      "Empurre o solo com os calcanhares e estenda quadris e joelhos até ficar totalmente de pé.",
      "Faça uma pausa de 1 segundo em pé com postura alinhada.",
      "Flexione quadris e joelhos descendo de forma lenta e amortecida até encostar no assento."
    ],
    "precautions": [
      "Não impulsione o corpo projetando os joelhos para dentro (evite o valgo dinâmico).",
      "Não 'despenque' na cadeira; controle o peso até tocar suavemente o assento.",
      "Mantenha os pés totalmente apoiados no chão, sem elevar os calcanhares."
    ],
    "joints": "Coxofemoral (esferoide), Femorotibial/Femoropatelar (gínglimo bicondilar) e Talocrural (gínglimo)",
    "planes": "Plano Sagital em torno do Eixo Látero-Lateral",
    "moves": "Flexão e extensão combinada de quadril e joelho com dorsiflexão",
    "muscles": "Quadríceps femoral, Glúteo máximo, Isquiotibiais e Tríceps sural",
    "antagonistsSynergists": "Estabilizadores: Glúteo médio (anti-valgo), Eretor da espinha e Core abdominal.",
    "contraction": "Concêntrica na subida (vencendo a gravidade); Excêntrica na descida controlada.",
    "lever": "3ª Classe (Interpotente) — Potência muscular aplicada entre o fulcro e a carga corporal.",
    "why": "Exercício de transferência funcional primordial em gonartrose e geriatria. Promove força de quadríceps com segurança contra quedas.",
    "illustration": {
      "view": "side",
      "viewReason": "Vista lateral mostra a inclinação do tronco à frente ao levantar da cadeira.",
      "props": [
        "chair"
      ],
      "targetMuscle": "quadriceps",
      "phaseLabels": [
        "Levante com firmeza",
        "Fique ereto",
        "Sente devagar",
        "Apoie na cadeira"
      ],
      "ariaDescription": "Pessoa levantando e sentando devagar em uma cadeira comum de casa.",
      "keyframes": [
        {
          "px": 134,
          "py": 156,
          "torso": -88,
          "headTilt": 2,
          "hipL": 11,
          "kneeL": 88,
          "footL": 0,
          "hipR": 11,
          "kneeR": 88,
          "footR": 0,
          "armL": 62,
          "elbowL": 16,
          "armR": 58,
          "elbowR": 14
        },
        {
          "px": 154,
          "py": 140,
          "torso": -64,
          "headTilt": -14,
          "hipL": 42,
          "kneeL": 94,
          "footL": 0,
          "hipR": 42,
          "kneeR": 94,
          "footR": 0,
          "armL": 36,
          "elbowL": 10,
          "armR": 32,
          "elbowR": 8
        },
        {
          "px": 176,
          "py": 122,
          "torso": -90,
          "headTilt": 0,
          "hipL": 90,
          "kneeL": 90,
          "footL": 0,
          "hipR": 90,
          "kneeR": 90,
          "footR": 0,
          "armL": 90,
          "elbowL": 86,
          "armR": 88,
          "elbowR": 84
        }
      ]
    }
  },
  {
    "id": "ponte",
    "name": "Ponte de glúteo",
    "region": "coluna",
    "patientObjective": "Fortalecer os glúteos e dar mais sustentação para a região lombar e o quadril.",
    "objective": "Fortalecer a cadeia posterior (glúteos e isquiotibiais) e estabilizar o complexo lombo-pélvico.",
    "defaultSets": 3,
    "defaultReps": "12 repetições",
    "sets": "3× 12 repetições",
    "restSec": 45,
    "durationMin": 4,
    "time": "~4 min",
    "isIsometric": false,
    "caption": "Pelve no solo ↔ Elevação alinhada com joelhos e ombros",
    "steps": [
      "Deite-se de barriga para cima com os joelhos flexionados a 90° e os pés bem apoiados no solo.",
      "Ative o abdômen puxando suavemente o umbigo em direção às costas.",
      "Contraia os glúteos e eleve a pelve até formar uma linha reta entre ombros, quadril e joelhos.",
      "Sustente a posição no topo por 2 segundos sentindo a força nos glúteos.",
      "Desça a pelve devagar até quase tocar o chão e repita."
    ],
    "precautions": [
      "Não hiperestenda a coluna lombar; o movimento deve vir da contração do glúteo e não do arqueamento das costas.",
      "Mantenha os joelhos paralelos na largura do quadril, sem deixá-los abrir ou fechar.",
      "Apoie toda a sola dos pés no chão de maneira uniforme."
    ],
    "joints": "Coxofemoral bilateral (esferoide) e articulações da coluna lombar/sacroilíaca",
    "planes": "Plano Sagital em torno do Eixo Látero-Lateral",
    "moves": "Extensão pura de quadril com estabilização isométrica do tronco",
    "muscles": "Glúteo máximo, Isquiotibiais, Eretores da espinha e Multífidos",
    "antagonistsSynergists": "Antagonistas: Iliopsoas e Reto femoral. Estabilizadores: Transverso do abdômen e Assoalho pélvico.",
    "contraction": "Concêntrica na elevação; Isométrica no pico; Excêntrica no retorno lento.",
    "lever": "3ª Classe com apoio escápulo-torácico e pés, elevando a massa pélvica.",
    "why": "Indispensável na lombalgia crônica, artrose de joelho e pós-op de LCA: ativa os glúteos sem compressão anterior no joelho ou hiperlordose lombar.",
    "illustration": {
      "view": "side",
      "viewReason": "Vista lateral mostra a elevação do quadril até alinhar ombros, pelve e joelhos.",
      "props": [
        "mat"
      ],
      "targetMuscle": "glutes",
      "phaseLabels": [
        "Eleve o quadril",
        "Contraia os glúteos",
        "Desça vértebra por vértebra",
        "Apoie e respire"
      ],
      "ariaDescription": "Pessoa deitada de costas no colchonete com joelhos dobrados elevando o quadril em ponte.",
      "keyframes": [
        {
          "px": 162,
          "py": 192,
          "torso": 180,
          "headTilt": 0,
          "hipL": -42,
          "kneeL": 52,
          "footL": 0,
          "hipR": -42,
          "kneeR": 52,
          "footR": 0,
          "armL": 8,
          "elbowL": 4,
          "armR": 8,
          "elbowR": 4
        },
        {
          "px": 164,
          "py": 162,
          "torso": 148,
          "headTilt": 26,
          "hipL": 2,
          "kneeL": 74,
          "footL": 0,
          "hipR": 2,
          "kneeR": 74,
          "footR": 0,
          "armL": 8,
          "elbowL": 4,
          "armR": 8,
          "elbowR": 4
        }
      ]
    }
  },
  {
    "id": "joelho_extensao",
    "name": "Extensão de joelho sentada",
    "region": "joelho",
    "patientObjective": "Fortalecer a coxa de forma suave e controlada, sentado em uma cadeira comum.",
    "objective": "Fortalecer analiticamente o quadríceps femoral e melhorar o arco de extensão ativa da articulação do joelho.",
    "defaultSets": 3,
    "defaultReps": "10 repetições",
    "sets": "3× 10 repetições",
    "restSec": 45,
    "durationMin": 3,
    "time": "~3 min",
    "isIsometric": false,
    "caption": "Joelho a 90° sentado ↔ Extensão controlada",
    "steps": [
      "Sente-se com as costas apoiadas na cadeira e os pés apoiados no chão.",
      "Estenda o joelho lentamente até que a perna fique esticada à frente, paralela ao chão.",
      "Segure por 1 a 2 segundos contraindo a parte superior da coxa.",
      "Retorne devagar à posição inicial, controlando a descida em 3 segundos."
    ],
    "precautions": [
      "Não incline o tronco para trás para compensar fraqueza na perna; mantenha as costas no encosto.",
      "Não dê chutes rápidos; o movimento deve ser lento e contínuo.",
      "Em dor femoropatelar, evite os últimos 15° se houver atrito doloroso, conforme orientar o fisioterapeuta."
    ],
    "joints": "Femorotibial e Femoropatelar em Cadeia Cinética Aberta (CCA)",
    "planes": "Plano Sagital em torno do Eixo Látero-Lateral",
    "moves": "Extensão de perna com retorno em flexão excêntrica",
    "muscles": "Quadríceps femoral (Vasto lateral, Vasto medial/VMO, Vasto intermédio e Reto femoral)",
    "antagonistsSynergists": "Antagonistas: Bíceps femoral e Semitendíneo. Estabilizadores: Core e flexores contralaterais.",
    "contraction": "Concêntrica na subida; Isométrica no topo; Excêntrica na descida resistindo à gravidade.",
    "lever": "3ª Classe (Interpotente) com fulcro no joelho e resistência distal da perna.",
    "why": "Permite isolamento do quadríceps com controle milimétrico de amplitude, fundamental na artrose e no ganho de extensão pós-LCA.",
    "illustration": {
      "view": "side",
      "viewReason": "Vista lateral mostra o joelho esticando completamente sentado na cadeira comum.",
      "props": [
        "chair"
      ],
      "targetMuscle": "quadriceps",
      "phaseLabels": [
        "Estique a perna",
        "Segure esticado",
        "Dobre devagar",
        "Relaxe no chão"
      ],
      "ariaDescription": "Pessoa sentada em uma cadeira doméstica esticando um joelho para frente até alinhar a perna.",
      "keyframes": [
        {
          "px": 134,
          "py": 156,
          "torso": -90,
          "headTilt": 0,
          "hipL": 11,
          "kneeL": 88,
          "footL": 0,
          "hipR": 11,
          "kneeR": 88,
          "footR": 0,
          "armL": 78,
          "elbowL": 22,
          "armR": 74,
          "elbowR": 20
        },
        {
          "px": 134,
          "py": 156,
          "torso": -90,
          "headTilt": 0,
          "hipL": 11,
          "kneeL": 88,
          "footL": 0,
          "hipR": 4,
          "kneeR": 2,
          "footR": -88,
          "armL": 78,
          "elbowL": 22,
          "armR": 74,
          "elbowR": 20
        }
      ]
    }
  },
  {
    "id": "bird_dog",
    "name": "Bird Dog (quatro apoios contralateral)",
    "region": "coluna",
    "patientObjective": "Melhorar o equilíbrio do tronco e a estabilidade da coluna lombar.",
    "objective": "Aprimorar a estabilidade rotacional e sagital do core lombar através da coativação cruzada de membros.",
    "defaultSets": 3,
    "defaultReps": "10 repetições alternadas",
    "sets": "3× 10 repetições alternadas",
    "restSec": 45,
    "durationMin": 4,
    "time": "~4 min",
    "isIsometric": false,
    "caption": "Quatro apoios ↔ Extensão simultânea de braço e perna opostos",
    "steps": [
      "Fique em quatro apoios, com as mãos sob os ombros e os joelhos sob os quadris.",
      "Ative o abdômen, mantendo as curvaturas naturais da coluna neutras.",
      "Estenda o braço direito à frente e a perna esquerda para trás até alinhá-los com o tronco.",
      "Sustente a posição por 2 segundos respirando normalmente, sem rodar o quadril.",
      "Retorne com controle à posição inicial e alterne os membros opostos."
    ],
    "precautions": [
      "Não gire a bacia para o lado; mantenha os dois ossos do quadril apontando retilíneos para o solo.",
      "Não hiperestenda o pescoço; mantenha o olhar voltado para o tapete.",
      "Não eleve a perna acima da linha do tronco para evitar estresse facetário lombar."
    ],
    "joints": "Glenoumeral, Coxofemoral e coluna vertebral inteira",
    "planes": "Plano Sagital com estabilização anti-rotacional no Plano Transversal",
    "moves": "Flexão glenoumeral associada a extensão coxofemoral contralateral",
    "muscles": "Multífidos, Transverso abdominal, Glúteo máximo, Deltoide e Grande dorsal",
    "antagonistsSynergists": "Estabilizadores profundos: Oblíquos interno e externo, Quadrado lombar.",
    "contraction": "Isométrica no tronco com dinâmica nas extremidades.",
    "lever": "Sistema composto de alavancas com base de apoio reduzida em dois pontos diagonais.",
    "why": "Exercício de padrão ouro de McGill para coluna: gera alto recrutamento muscular dos estabilizadores com compressão axial mínima nos discos intervertebrais.",
    "illustration": {
      "view": "side",
      "viewReason": "Vista lateral evidencia a coluna neutra enquanto braço e perna opostos se estendem.",
      "props": [
        "mat"
      ],
      "targetMuscle": "core",
      "phaseLabels": [
        "Estenda braço e perna opostos",
        "Mantenha o tronco firme",
        "Volte ao apoio",
        "Troque o lado"
      ],
      "ariaDescription": "Pessoa em quatro apoios no colchonete estendendo um braço para frente e a perna oposta para trás.",
      "keyframes": [
        {
          "px": 130,
          "py": 147,
          "torso": 0,
          "headTilt": -6,
          "hipL": 94,
          "kneeL": 168,
          "footL": 176,
          "hipR": 90,
          "kneeR": 168,
          "footR": 176,
          "armL": 92,
          "elbowL": 90,
          "armR": 88,
          "elbowR": 90
        },
        {
          "px": 130,
          "py": 147,
          "torso": 0,
          "headTilt": -6,
          "hipL": 176,
          "kneeL": 178,
          "footL": 100,
          "hipR": 90,
          "kneeR": 168,
          "footR": 176,
          "armL": 92,
          "elbowL": 90,
          "armR": -4,
          "elbowR": -4
        }
      ]
    }
  },
  {
    "id": "gato_vaca",
    "name": "Gato-vaca (mobilidade da coluna)",
    "region": "coluna",
    "patientObjective": "Aliviar a rigidez das costas movimentando a coluna com suavidade e respiração tranquila.",
    "objective": "Promover mobilidade segmentar e lubrificação articular em toda a extensão da coluna vertebral, aliviando a rigidez lombar.",
    "defaultSets": 3,
    "defaultReps": "8 ciclos lentos",
    "sets": "3× 8 ciclos lentos",
    "restSec": 30,
    "durationMin": 3,
    "time": "~3 min",
    "isIsometric": false,
    "caption": "Flexão global da coluna (gato) ↔ Extensão suave controlada (vaca)",
    "steps": [
      "Posicione-se em quatro apoios com pulsos abaixo dos ombros e joelhos abaixo dos quadris.",
      "Inspire profundamente enquanto projeta o abdômen suavemente em direção ao chão, elevando o peito e o olhar (posição da vaca).",
      "Expire lentamente enquanto curva as costas para o teto, recolhendo a pelve e aproximando o queixo do peito (posição do gato).",
      "Alterne suavemente entre as duas posturas ao ritmo da sua respiração."
    ],
    "precautions": [
      "Não force o pescoço em hiperextensão ao olhar para cima; o movimento deve ser fluido e suave.",
      "Evite movimentos bruscos; sincronize a subida e descida com a sua respiração.",
      "Em caso de crise aguda de dor ciática, realize apenas na amplitude confortável sem dor."
    ],
    "joints": "Articulações intervertebrais (cervical, torácica e lombar) e sacroilíacas",
    "planes": "Plano Sagital em torno do Eixo Látero-Lateral",
    "moves": "Flexão e extensão rítmica da coluna associada à báscula pélvica",
    "muscles": "Eretores da espinha, Reto abdominal, Oblíquos, Iliopsoas e Multífidos",
    "antagonistsSynergists": "Ação recíproca entre a cadeia anterior e posterior do tronco.",
    "contraction": "Alternância dinâmica entre contração excêntrica e concêntrica suave.",
    "lever": "Cadeia intersegmentar de alavancas da coluna vertebral.",
    "why": "Restaura o ritmo lombo-pélvico e estimula mecanorreceptores discais sem carga axial pesada, reduzindo a dor crônica por hipomobilidade.",
    "illustration": {
      "view": "side",
      "viewReason": "Vista lateral mostra a flexão e a extensão suave de toda a coluna vertebral.",
      "props": [
        "mat"
      ],
      "targetMuscle": "spine",
      "phaseLabels": [
        "Arredonde as costas (Gato)",
        "Mantenha respirando",
        "Relaxe e olhe à frente (Vaca)",
        "Respire devagar"
      ],
      "ariaDescription": "Pessoa em quatro apoios no colchonete alternando entre arredondar e estender suavemente as costas.",
      "keyframes": [
        {
          "px": 130,
          "py": 147,
          "torso": 0,
          "spineCurve": 14,
          "headTilt": -18,
          "hipL": 94,
          "kneeL": 168,
          "footL": 176,
          "hipR": 90,
          "kneeR": 168,
          "footR": 176,
          "armL": 92,
          "elbowL": 90,
          "armR": 88,
          "elbowR": 90
        },
        {
          "px": 130,
          "py": 147,
          "torso": 0,
          "spineCurve": -20,
          "headTilt": 26,
          "hipL": 94,
          "kneeL": 168,
          "footL": 176,
          "hipR": 90,
          "kneeR": 168,
          "footR": 176,
          "armL": 92,
          "elbowL": 90,
          "armR": 88,
          "elbowR": 90
        }
      ]
    }
  },
  {
    "id": "contracao_abdominal",
    "name": "Contração abdominal (ativação do transverso)",
    "region": "coluna",
    "patientObjective": "Ativar a musculatura profunda da barriga para proteger a coluna no dia a dia.",
    "objective": "Recrutar o músculo transverso do abdômen ('cinta natural da coluna'), gerando estabilidade e pressão intra-abdominal protetora.",
    "defaultSets": 3,
    "defaultReps": "10 contrações de 8 s",
    "sets": "3× 10 contrações de 8 s",
    "restSec": 30,
    "durationMin": 3,
    "time": "~3 min",
    "isIsometric": true,
    "caption": "Deitado de costas ↔ Puxar o umbigo em direção à coluna",
    "steps": [
      "Deite-se de costas com joelhos dobrados e pés apoiados no chão.",
      "Coloque a ponta dos dedos 2 cm para dentro dos ossos da bacia para sentir o músculo contrair.",
      "Solte o ar suavemente e imagine que está puxando o umbigo em direção às costas, sem mexer a coluna.",
      "Sustente essa leve contração profunda por 6 a 8 segundos enquanto respira suavemente.",
      "Relaxe por 4 segundos e repita o ciclo."
    ],
    "precautions": [
      "Não estufe a barriga nem trave a respiração; continue respirando normalmente enquanto mantém a barriga encolhida.",
      "Não esmague a coluna contra o chão com excesso de força; mantenha uma leve folga natural nas costas.",
      "Evite contrair ombros ou fechar o peito; mantenha a parte superior do corpo relaxada."
    ],
    "joints": "Articulações lombo-sacrais e sacroilíacas estabilizadas isometricamente",
    "planes": "Plano Transversal com suporte sagital",
    "moves": "Manobra de encolhimento abdominal (Abdominal Drawing-in Maneuver)",
    "muscles": "Transverso do abdômen, Oblíquos internos, Multífidos e Assoalho pélvico",
    "antagonistsSynergists": "Estabilizadores sinérgicos: Diafragma e musculatura perineal profunda.",
    "contraction": "Isométrica sustentada dos músculos estabilizadores profundos.",
    "lever": "Sistema hidrostático tóraco-lombar de contenção de cargas espinhais.",
    "why": "O transverso abdominal cria uma cinta de contenção que reduz em até 40% a sobrecarga nos discos lombares, sendo a base do tratamento da lombalgia.",
    "illustration": {
      "view": "side",
      "viewReason": "Vista lateral mostra a postura deitada com joelhos dobrados e ativação suave do abdômen.",
      "props": [
        "mat"
      ],
      "targetMuscle": "core",
      "isometricHold": "Segure 8 s",
      "phaseLabels": [
        "Recolha suavemente o umbigo",
        "Respire sem prender o ar",
        "Relaxe o abdômen"
      ],
      "ariaDescription": "Pessoa deitada no colchonete com joelhos dobrados e mãos sobre a barriga ativando o abdômen profundo.",
      "keyframes": [
        {
          "px": 162,
          "py": 192,
          "torso": 180,
          "spineCurve": -4,
          "headTilt": 0,
          "hipL": -42,
          "kneeL": 52,
          "footL": 0,
          "hipR": -42,
          "kneeR": 52,
          "footR": 0,
          "armL": 18,
          "elbowL": -18,
          "armR": 20,
          "elbowR": -16
        },
        {
          "px": 162,
          "py": 192,
          "torso": 180,
          "spineCurve": 5,
          "headTilt": 0,
          "hipL": -42,
          "kneeL": 52,
          "footL": 0,
          "hipR": -42,
          "kneeR": 52,
          "footR": 0,
          "armL": 18,
          "elbowL": -12,
          "armR": 20,
          "elbowR": -10
        }
      ]
    }
  },
  {
    "id": "mobilidade_pelvica",
    "name": "Mobilidade pélvica (báscula de quadril)",
    "region": "coluna",
    "patientObjective": "Soltar a tensão da lombar e melhorar o controle do movimento do quadril.",
    "objective": "Desenvolver a consciência cinestésica e a dissociação articular entre a pelve e a coluna lombar (antiversão e retroversão).",
    "defaultSets": 3,
    "defaultReps": "10 ciclos suaves",
    "sets": "3× 10 ciclos suaves",
    "restSec": 30,
    "durationMin": 3,
    "time": "~3 min",
    "isIsometric": false,
    "caption": "Achatamento lombar (retroversão) ↔ Curvatura suave (antiversão)",
    "steps": [
      "Deite-se de barriga para cima com os joelhos dobrados e os pés apoiados no chão.",
      "Aplane a coluna lombar suavemente contra o chão, encolhendo o abdômen (retroversão pélvica).",
      "Em seguida, faça o movimento contrário: empurre o umbigo para cima, criando um pequeno espaço sob a lombar (antiversão pélvica).",
      "Alterne suavemente entre essas duas posições de forma ritmada e indolor."
    ],
    "precautions": [
      "Não tire os quadris do chão; o movimento é um rolar sutil da bacia sobre a superfície.",
      "Não force a retroversão a ponto de causar dor ou choque no cóccix.",
      "Mantenha pés e ombros completamente relaxados."
    ],
    "joints": "Sacroilíacas, L5-S1 e articulações da cintura pélvica",
    "planes": "Plano Sagital em torno do Eixo Látero-Lateral",
    "moves": "Antiversão (aumento da lordose) e retroversão pélvica (retificação lombar)",
    "muscles": "Reto abdominal, Glúteos, Iliopsoas e Eretores da espinha",
    "antagonistsSynergists": "Coordenação agonista-antagonista do par de forças pélvico anterior e posterior.",
    "contraction": "Dinâmica isotônica suave de baixa carga.",
    "lever": "1ª Classe funcional (gangorra pélvica sobre as cabeças femorais).",
    "why": "Alivia a pressão nos forames intervertebrais, desativa espasmos reflexos paravertebrais e melhora o controle proprioceptivo postural.",
    "illustration": {
      "view": "side",
      "viewReason": "Vista lateral evidencia a báscula suave do quadril aproximando e afastando a lombar do colchonete.",
      "props": [
        "mat"
      ],
      "targetMuscle": "core",
      "phaseLabels": [
        "Encoste a lombar no chão",
        "Segure suave",
        "Volte à curva natural",
        "Relaxe o quadril"
      ],
      "ariaDescription": "Pessoa deitada no colchonete com joelhos dobrados fazendo leve báscula pélvica.",
      "keyframes": [
        {
          "px": 162,
          "py": 192,
          "torso": 180,
          "spineCurve": -10,
          "headTilt": 0,
          "hipL": -42,
          "kneeL": 52,
          "footL": 0,
          "hipR": -42,
          "kneeR": 52,
          "footR": 0,
          "armL": 8,
          "elbowL": 4,
          "armR": 8,
          "elbowR": 4
        },
        {
          "px": 162,
          "py": 188,
          "torso": 176,
          "spineCurve": 6,
          "headTilt": 0,
          "hipL": -38,
          "kneeL": 54,
          "footL": 0,
          "hipR": -38,
          "kneeR": 54,
          "footR": 0,
          "armL": 8,
          "elbowL": 4,
          "armR": 8,
          "elbowR": 4
        }
      ]
    }
  },
  {
    "id": "tandem",
    "name": "Equilíbrio em tandem",
    "region": "equilibrio",
    "patientObjective": "Treinar o equilíbrio parado com os pés alinhados para caminhar com mais segurança.",
    "objective": "Desafiar e treinar o equilíbrio estático, a propriocepção dos tornozelos e a integração vestibular e visual em idosos.",
    "defaultSets": 3,
    "defaultReps": "20 s cada pé à frente",
    "sets": "3× 20 s cada pé à frente",
    "restSec": 30,
    "durationMin": 3,
    "time": "~3 min",
    "isIsometric": true,
    "caption": "Pés alinhados pé ante pé ↔ Manutenção do equilíbrio vertical",
    "steps": [
      "Fique em pé próximo a um suporte seguro (parede ou encosto de cadeira).",
      "Posicione um pé diretamente à frente do outro, encostando o calcanhar da frente nos dedos do pé de trás.",
      "Distribua o peso igualmente entre os dois pés e olhe para frente com o tronco ereto.",
      "Tente equilibrar-se por 20 segundos mantendo as mãos próximas ao apoio.",
      "Troque a posição dos pés e repita com o outro pé à frente."
    ],
    "precautions": [
      "Realize sempre próximo a uma parede, mesa ou corrimão para apoiar caso sinta desequilíbrio.",
      "Fixe o olhar em um ponto fixo à frente para auxiliar a estabilidade visual.",
      "Se sentir tontura, apoie as mãos imediatamente e desfaça a posição."
    ],
    "joints": "Talocrural, Subtalar, Joelhos, Quadris e Coluna",
    "planes": "Plano Frontal e Sagital com alta oscilação no centro de gravidade",
    "moves": "Manutenção estática em base de sustentação estreita (pé ante pé)",
    "muscles": "Tibial anterior, Tríceps sural, Fibulares, Glúteo médio e Core postural",
    "antagonistsSynergists": "Estratégia de tornozelo e de quadril para recuperação do equilíbrio.",
    "contraction": "Isométrica reflexa de unidades motoras estabilizadoras.",
    "lever": "Pêndulo invertido com fulcro na base estreita dos pés.",
    "why": "Exercício de alta evidência científica para redução do risco de quedas. Estimula as estratégias de tornozelo e quadril essenciais na geriatria.",
    "illustration": {
      "view": "side",
      "viewReason": "Vista lateral mostra um pé exatamente à frente do outro (calcanhar encostado nos dedos) com apoio seguro na cadeira.",
      "props": [
        "chair_support_right"
      ],
      "targetMuscle": "calves",
      "isometricHold": "Mantenha 20 s",
      "phaseLabels": [
        "Alinhe um pé na frente do outro",
        "Olhe para um ponto fixo",
        "Relaxe o apoio"
      ],
      "ariaDescription": "Pessoa em pé de lado apoiando a mão no encosto da cadeira com o calcanhar do pé da frente encostado nos dedos do pé de trás.",
      "keyframes": [
        {
          "px": 152,
          "py": 121,
          "torso": -89,
          "headTilt": 0,
          "hipL": 97,
          "kneeL": 94,
          "footL": 0,
          "hipR": 83,
          "kneeR": 83,
          "footR": 0,
          "armL": 94,
          "elbowL": 90,
          "armR": 46,
          "elbowR": 24,
          "solidFarLeg": true
        },
        {
          "px": 152,
          "py": 121,
          "torso": -91,
          "headTilt": 0,
          "hipL": 97,
          "kneeL": 94,
          "footL": 0,
          "hipR": 83,
          "kneeR": 83,
          "footR": 0,
          "armL": 92,
          "elbowL": 88,
          "armR": 48,
          "elbowR": 22,
          "solidFarLeg": true
        }
      ]
    }
  },
  {
    "id": "marcha",
    "name": "Marcha estacionária",
    "region": "equilibrio",
    "patientObjective": "Melhorar a coordenação, o ritmo das passadas e o equilíbrio ao levantar cada perna.",
    "objective": "Treinar o equilíbrio dinâmico, a cadência da marcha e a força de sustentação unipodal em idosos.",
    "defaultSets": 3,
    "defaultReps": "30 segundos",
    "sets": "3× 30 segundos",
    "restSec": 45,
    "durationMin": 4,
    "time": "~4 min",
    "isIsometric": false,
    "caption": "Apoio no solo ↔ Elevação alternada dos joelhos",
    "steps": [
      "Fique em pé próximo a um suporte fixo se precisar de equilíbrio.",
      "Eleve um joelho até a altura aproximada do quadril mantendo o tronco firme.",
      "Abaixe o pé suavemente e eleve imediatamente o joelho oposto, simulando caminhar no mesmo lugar.",
      "Mantenha um ritmo constante e respire com tranquilidade durante todo o exercício."
    ],
    "precautions": [
      "Tenha um ponto de apoio fixo ao alcance das mãos para garantir total segurança.",
      "Não incline o tronco para os lados ao levantar a perna; mantenha o corpo reto.",
      "Use sapatos firmes antiderrapantes ou realize sobre piso seco e seguro."
    ],
    "joints": "Coxofemoral, Femorotibial e Talocrural em ciclos de apoio e balanço",
    "planes": "Plano Sagital com controle anti-Trendelenburg no Plano Frontal",
    "moves": "Flexão alternada de quadril e joelho com dorsiflexão",
    "muscles": "Iliopsoas, Reto femoral, Tríceps sural, Tibial anterior e Glúteo médio",
    "antagonistsSynergists": "Glúteo médio contralateral no membro de apoio, prevenindo a queda da pelve.",
    "contraction": "Alternância dinâmica concêntrica e excêntrica entre membros.",
    "lever": "1ª e 3ª classes combinadas nos ciclos de marcha.",
    "why": "Essencial para prevenir o 'arrastar dos pés' e quedas em idosos, fortalecendo a fase de balanço da deambulação.",
    "illustration": {
      "view": "side",
      "viewReason": "Vista lateral evidencia a altura confortável do joelho com apoio seguro no encosto da cadeira.",
      "props": [
        "chair_support_right"
      ],
      "targetMuscle": "quadriceps",
      "phaseLabels": [
        "Eleve o joelho devagar",
        "Equilibre por um instante",
        "Apoie o pé no chão",
        "Prepare a outra perna"
      ],
      "ariaDescription": "Pessoa em pé apoiando a mão no encosto de uma cadeira e elevando o joelho na marcha estacionária.",
      "keyframes": [
        {
          "px": 152,
          "py": 121,
          "torso": -90,
          "headTilt": 0,
          "hipL": 90,
          "kneeL": 90,
          "footL": 0,
          "hipR": 90,
          "kneeR": 90,
          "footR": 0,
          "armL": 44,
          "elbowL": 20,
          "armR": 44,
          "elbowR": 20
        },
        {
          "px": 152,
          "py": 121,
          "torso": -90,
          "headTilt": 0,
          "hipL": 90,
          "kneeL": 90,
          "footL": 0,
          "hipR": 14,
          "kneeR": 92,
          "footR": 4,
          "armL": 44,
          "elbowL": 20,
          "armR": 44,
          "elbowR": 20
        }
      ]
    }
  },
  {
    "id": "panturrilha",
    "name": "Elevação dos calcanhares (panturrilha)",
    "region": "equilibrio",
    "patientObjective": "Fortalecer as panturrilhas para dar mais estabilidade aos tornozelos e impulso ao andar.",
    "objective": "Fortalecer a musculatura da panturrilha para propulsão da marcha e estabilidade articular do tornozelo.",
    "defaultSets": 3,
    "defaultReps": "12 repetições",
    "sets": "3× 12 repetições",
    "restSec": 45,
    "durationMin": 3,
    "time": "~3 min",
    "isIsometric": false,
    "caption": "Calcanhares no chão ↔ Elevação na ponta dos pés",
    "steps": [
      "Fique em pé próximo a uma parede ou cadeira para apoio com pés paralelos.",
      "Eleve os calcanhares lentamente, ficando na ponta dos pés.",
      "Sustente a altura máxima por 1 segundo sentindo a contração da panturrilha.",
      "Desça de forma suave e controlada até tocar suavemente os calcanhares no chão."
    ],
    "precautions": [
      "Não jogue o peso apenas nos dedos de fora; distribua a força até o dedão (primeiro metatarso).",
      "Desça lentamente sem despencar os calcanhares no chão.",
      "Apoie as mãos na parede ou cadeira para não desequilibrar."
    ],
    "joints": "Talocrural (gínglimo) e Subtalar (sinovial plana)",
    "planes": "Plano Sagital em torno do Eixo Látero-Lateral",
    "moves": "Flexão plantar concêntrica e dorsiflexão excêntrica",
    "muscles": "Tríceps sural: Gastrocnêmio medial, Gastrocnêmio lateral e Sóleo",
    "antagonistsSynergists": "Antagonistas: Tibial anterior. Sinergistas: Tibial posterior e Fibulares.",
    "contraction": "Concêntrica na subida; Excêntrica no retorno lento ao chão.",
    "lever": "2ª Classe (Inter-resistente) — Apoio nos metatarsos, resistência no tornozelo e força no tendão calcâneo. Alta vantagem de força.",
    "why": "A panturrilha é a principal responsável pelo impulso para caminhar e pelo equilíbrio em pé contra a força da gravidade.",
    "illustration": {
      "view": "side",
      "viewReason": "Vista lateral evidencia a elevação dos calcanhares com apoio leve no encosto da cadeira.",
      "props": [
        "chair_support_right"
      ],
      "targetMuscle": "calves",
      "phaseLabels": [
        "Suba na ponta dos pés",
        "Segure no alto",
        "Desça os calcanhares devagar",
        "Apoie por completo"
      ],
      "ariaDescription": "Pessoa em pé segurando no encosto de uma cadeira enquanto eleva os calcanhares trabalhando as panturrilhas.",
      "keyframes": [
        {
          "px": 152,
          "py": 121,
          "torso": -90,
          "headTilt": 0,
          "hipL": 90,
          "kneeL": 90,
          "footL": 0,
          "hipR": 90,
          "kneeR": 90,
          "footR": 0,
          "armL": 44,
          "elbowL": 20,
          "armR": 44,
          "elbowR": 20
        },
        {
          "px": 152,
          "py": 110,
          "torso": -90,
          "headTilt": 0,
          "hipL": 90,
          "kneeL": 90,
          "footL": 28,
          "hipR": 90,
          "kneeR": 90,
          "footR": 28,
          "armL": 52,
          "elbowL": 32,
          "armR": 52,
          "elbowR": 32
        }
      ]
    }
  },
  {
    "id": "caminhada_lateral",
    "name": "Caminhada lateral",
    "region": "equilibrio",
    "patientObjective": "Fortalecer a lateral do quadril para manter o equilíbrio em desvios e caminhadas.",
    "objective": "Fortalecer os abdutores de quadril (glúteo médio) e estabilizadores pélvicos no plano frontal para evitar tropeços e quedas.",
    "defaultSets": 3,
    "defaultReps": "10 passos para cada lado",
    "sets": "3× 10 passos para cada lado",
    "restSec": 45,
    "durationMin": 3,
    "time": "~3 min",
    "isIsometric": false,
    "caption": "Passos laterais com joelhos semiflexionados mantendo o alinhamento",
    "steps": [
      "Fique em pé com os pés na largura dos ombros e joelhos levemente destravados.",
      "Dê um passo lateral para a direita com controle, afastando os pés.",
      "Aproxime o pé esquerdo mantendo a distância natural entre os quadris.",
      "Repita 5 a 10 passos para a direita e retorne os passos para a esquerda.",
      "Mantenha o olhar para frente e a postura ereta durante todo o percurso."
    ],
    "precautions": [
      "Não arraste os pés no chão; levante o pé suavemente a cada passo lateral.",
      "Mantenha as pontas dos pés apontadas para a frente, não deixe os pés virarem para fora.",
      "Mantenha um leve semi-agachamento estável, sem oscilar a altura do tronco."
    ],
    "joints": "Coxofemoral bilateral (abdução/adução) e Femorotibial",
    "planes": "Plano Frontal em torno do Eixo Ântero-Posterior",
    "moves": "Abdução ativa e adução controlada de quadril",
    "muscles": "Glúteo médio, Glúteo mínimo, Tensor da fáscia lata e Quadríceps",
    "antagonistsSynergists": "Antagonistas: Adutores (magno, longo e curto). Estabilizadores: Core e pelve.",
    "contraction": "Alternância dinâmica no plano frontal.",
    "lever": "3ª Classe nas coxofemorais.",
    "why": "O glúteo médio é o guardião do equilíbrio frontal. Seu fortalecimento previne o colapso do joelho e quedas laterais em idosos.",
    "illustration": {
      "view": "front",
      "viewReason": "Vista frontal evidencia a abdução lateral do quadril (~25°) e o deslocamento lateral do corpo (~42px) com a outra perna acompanhando.",
      "props": [],
      "targetMuscle": "hip_abductors",
      "staticProgress": 0.5,
      "phaseLabels": [
        "Abra a perna para o lado",
        "Estabilize o passo",
        "Aproxime a outra perna",
        "Volte controlando"
      ],
      "ariaDescription": "Pessoa vista de frente abrindo uma perna para o lado em cerca de 25 graus de abdução e deslocando o corpo para o lado enquanto a outra perna acompanha.",
      "keyframes": [
        {
          "px": 136,
          "py": 123,
          "hipL": 92,
          "kneeL": 90,
          "hipR": 88,
          "kneeR": 90,
          "armL": 108,
          "elbowL": 82,
          "armR": 72,
          "elbowR": 98
        },
        {
          "px": 152,
          "py": 125,
          "hipL": 104,
          "kneeL": 100,
          "hipR": 64,
          "kneeR": 66,
          "armL": 118,
          "elbowL": 88,
          "armR": 60,
          "elbowR": 92
        },
        {
          "px": 178,
          "py": 123,
          "hipL": 92,
          "kneeL": 90,
          "hipR": 88,
          "kneeR": 90,
          "armL": 108,
          "elbowL": 82,
          "armR": 72,
          "elbowR": 98
        }
      ]
    }
  },
  {
    "id": "rotacao_externa_ombro",
    "name": "Rotação externa com faixa elástica",
    "region": "ombro",
    "patientObjective": "Fortalecer a musculatura profunda que estabiliza o ombro em movimentos do dia a dia.",
    "objective": "Fortalecer a musculatura do manguito rotador posterior, essencial para a centralização da cabeça umeral e estabilidade glenoumeral.",
    "defaultSets": 3,
    "defaultReps": "12 repetições",
    "sets": "3× 12 repetições",
    "restSec": 45,
    "durationMin": 4,
    "time": "~4 min",
    "isIsometric": false,
    "caption": "Cotovelo colado a 90° ↔ Rotação externa do antebraço",
    "steps": [
      "Fique em pé com postura alinhada e escápulas suavemente encaixadas para trás e para baixo.",
      "Mantenha o cotovelo dobrado a 90° e encostado na lateral do tronco.",
      "Segure a faixa elástica (ou realize o movimento livre se estiver no início).",
      "Gire o antebraço para fora lentamente, afastando a mão do abdômen sem desencostar o cotovelo da costela.",
      "Segure 1 segundo no limite confortável e retorne devagar em 3 segundos."
    ],
    "precautions": [
      "Não afaste o cotovelo da costela; coloque uma pequena toalha enrolada entre o cotovelo e o corpo se necessário.",
      "Não gire o tronco para compensar o movimento do ombro; o corpo deve ficar estático.",
      "Não insista na presença de dor em pontada na ponta do ombro; diminua a tensão do elástico."
    ],
    "joints": "Glenoumeral (esferoide, triaxial) e Cíngulo Escapulotorácico",
    "planes": "Plano Transversal em torno do Eixo Longitudinal/Vertical",
    "moves": "Rotação externa (lateral) da cabeça umeral na fossa glenoide",
    "muscles": "Manguito rotador posterior: Infraespinal e Redondo menor",
    "antagonistsSynergists": "Antagonistas: Subescapular e Peitoral maior. Estabilizadores escapulares: Trapézio inferior, Romboides e Serrátil anterior.",
    "contraction": "Concêntrica na rotação externa; Excêntrica no retorno lento à posição inicial.",
    "lever": "3ª Classe com fulcro na cabeça umeral e potência na fossa infraespinal.",
    "why": "Fundamental na tendinopatia do manguito rotador: descomprime o espaço subacromial ao puxar a cabeça do úmero para baixo e para trás durante movimentos do braço.",
    "illustration": {
      "view": "side",
      "viewReason": "Vista lateral mostra o cotovelo fixo junto ao corpo com toalha e a faixa elástica presa na porta.",
      "props": [
        "door_band",
        "towel_elbow"
      ],
      "targetMuscle": "rotator_cuff",
      "phaseLabels": [
        "Abra o antebraço para fora",
        "Segure mantendo o cotovelo junto",
        "Volte controlando a faixa",
        "Relaxe o ombro"
      ],
      "ariaDescription": "Pessoa em pé com toalha dobrada sob o braço puxando faixa elástica presa na maçaneta em rotação externa.",
      "keyframes": [
        {
          "px": 164,
          "py": 121,
          "torso": -90,
          "headTilt": 0,
          "hipL": 90,
          "kneeL": 90,
          "footL": 0,
          "hipR": 90,
          "kneeR": 90,
          "footR": 0,
          "armL": 92,
          "elbowL": 92,
          "armR": 90,
          "elbowR": 176
        },
        {
          "px": 164,
          "py": 121,
          "torso": -90,
          "headTilt": 0,
          "hipL": 90,
          "kneeL": 90,
          "footL": 0,
          "hipR": 90,
          "kneeR": 90,
          "footR": 0,
          "armL": 92,
          "elbowL": 92,
          "armR": 90,
          "elbowR": 12
        }
      ]
    }
  },
  {
    "id": "retracao_escapular",
    "name": "Retração escapular",
    "region": "ombro",
    "patientObjective": "Melhorar a postura dos ombros e aliviar a sobrecarga na parte superior das costas.",
    "objective": "Fortalecer os fixadores da escápula e corrigir a postura de ombros caídos para a frente (protrusão escapular), aliviando o impacto no manguito rotador.",
    "defaultSets": 3,
    "defaultReps": "12 repetições",
    "sets": "3× 12 repetições",
    "restSec": 30,
    "durationMin": 3,
    "time": "~3 min",
    "isIsometric": false,
    "caption": "Ombros neutros ↔ Adução e retração ativa das escápulas",
    "steps": [
      "Sente-se ou fique em pé com a coluna ereta e braços soltos ao lado do corpo.",
      "Imagine que deseja segurar uma caneta entre as duas 'asas' (escápulas) no meio das costas.",
      "Puxe as escápulas para trás e suavemente para baixo, abrindo o peito.",
      "Segure a contração firme por 3 segundos sem elevar os ombros.",
      "Relaxe suavemente e repita o movimento de forma harmoniosa."
    ],
    "precautions": [
      "Não encolha os ombros em direção às orelhas; mantenha o pescoço longo e ombros longe das orelhas.",
      "Não arqueie a coluna lombar; o movimento deve acontecer nas escápulas e não na bacia.",
      "Respire livremente durante a contração de sustentação."
    ],
    "joints": "Escapulotorácica e Esternoclavicular / Acromioclavicular",
    "planes": "Plano Transversal / Frontal com deslizamento escapular",
    "moves": "Retração (adução) e depressão suave das escápulas",
    "muscles": "Romboides maior e menor, Trapézio médio e inferior, e Latíssimo do dorso",
    "antagonistsSynergists": "Antagonistas: Peitoral menor e Serrátil anterior (na fase concêntrica).",
    "contraction": "Concêntrica com sustentação isométrica no pico de contração.",
    "lever": "1ª e 3ª classes no cíngulo escapular.",
    "why": "A escápula é a base anatômica do braço. Reposicioná-la aumenta o espaço subacromial, impedindo o pinçamento dos tendões do manguito.",
    "illustration": {
      "view": "back",
      "viewReason": "Vista posterior permite ver os cotovelos dobrados a 90° puxando para trás e as escápulas se aproximando.",
      "props": [],
      "targetMuscle": "scapular",
      "phaseLabels": [
        "Puxe os cotovelos e junte as escápulas",
        "Segure com os ombros baixos",
        "Volte devagar",
        "Respire tranquilo"
      ],
      "ariaDescription": "Pessoa vista de costas com cotovelos dobrados a 90 graus levando os braços para trás e aproximando as escápulas.",
      "keyframes": [
        {
          "px": 160,
          "py": 123,
          "hipL": 92,
          "kneeL": 90,
          "hipR": 88,
          "kneeR": 90,
          "armL": 118,
          "elbowL": 164,
          "armR": 62,
          "elbowR": 16,
          "scapulaSqueeze": 0
        },
        {
          "px": 160,
          "py": 123,
          "hipL": 92,
          "kneeL": 90,
          "hipR": 88,
          "kneeR": 90,
          "armL": 102,
          "elbowL": 132,
          "armR": 78,
          "elbowR": 48,
          "scapulaSqueeze": 1
        }
      ]
    }
  },
  {
    "id": "remada_elastico",
    "name": "Remada com elástico",
    "region": "ombro",
    "patientObjective": "Fortalecer as costas e dar mais suporte para levantar e puxar objetos sem dor no ombro.",
    "objective": "Fortalecer a musculatura dorsal, retratores escapulares e estabilizadores do tronco sob resistência elástica progressiva.",
    "defaultSets": 3,
    "defaultReps": "10 repetições",
    "sets": "3× 10 repetições",
    "restSec": 45,
    "durationMin": 4,
    "time": "~4 min",
    "isIsometric": false,
    "caption": "Braços estendidos à frente ↔ Tração dos cotovelos para trás",
    "steps": [
      "Sente-se com as pernas estendidas e passe o elástico ao redor dos pés (ou prenda em um ponto firme à sua frente).",
      "Segure as extremidades da faixa com as costas bem retas e peito aberto.",
      "Puxe o elástico em direção às costelas, levando os cotovelos para trás junto ao corpo.",
      "Aperte as escápulas no final da puxada por 1 a 2 segundos.",
      "Retorne devagar estendendo os braços com controle completo."
    ],
    "precautions": [
      "Não projete a cabeça para a frente durante a puxada; mantenha o queixo alinhado.",
      "Não curve a coluna lombar; mantenha o tronco ereto e o abdômen firme.",
      "Não permita que o elástico 'puxe' seus braços bruscamente de volta; controle o retorno."
    ],
    "joints": "Glenoumeral, Escapulotorácica e Úmero-ulnar (cotovelo)",
    "planes": "Plano Sagital em torno do Eixo Látero-Lateral",
    "moves": "Extensão glenoumeral associada a flexão de cotovelos e adução escapular",
    "muscles": "Latíssimo do dorso, Trapézio médio, Romboides, Deltoide posterior e Bíceps braquial",
    "antagonistsSynergists": "Antagonistas: Peitoral maior e Deltoide anterior. Estabilizadores: Core e eretores da coluna.",
    "contraction": "Concêntrica na tração elástica; Excêntrica no retorno alongado sob controle.",
    "lever": "3ª Classe com braços de resistência atuando sobre o membro superior.",
    "why": "Promove o reequilíbrio muscular anterior/posterior do tórax, essencial para reduzir a tensão nos tendões do manguito rotador.",
    "illustration": {
      "view": "side",
      "viewReason": "Vista lateral mostra a puxada horizontal dos cotovelos para trás com faixa presa na porta.",
      "props": [
        "door_band"
      ],
      "targetMuscle": "back_lats",
      "phaseLabels": [
        "Puxe os cotovelos para trás",
        "Aperte suavemente as costas",
        "Estenda devagar",
        "Mantenha o tronco firme"
      ],
      "ariaDescription": "Pessoa em pé puxando uma faixa elástica presa na maçaneta da porta com os cotovelos junto ao tronco.",
      "keyframes": [
        {
          "px": 192,
          "py": 121,
          "torso": -90,
          "headTilt": 0,
          "hipL": 90,
          "kneeL": 90,
          "footL": 180,
          "hipR": 90,
          "kneeR": 90,
          "footR": 180,
          "armL": 152,
          "elbowL": 176,
          "armR": 148,
          "elbowR": 176
        },
        {
          "px": 192,
          "py": 121,
          "torso": -90,
          "headTilt": 0,
          "hipL": 90,
          "kneeL": 90,
          "footL": 180,
          "hipR": 90,
          "kneeR": 90,
          "footR": 180,
          "armL": 70,
          "elbowL": 172,
          "armR": 64,
          "elbowR": 172
        }
      ]
    }
  },
  {
    "id": "pendular_codman",
    "name": "Exercício pendular de Codman",
    "region": "ombro",
    "patientObjective": "Relaxar a articulação do ombro e aliviar a tensão com balanços bem leves e soltos.",
    "objective": "Promover tração e decoaptação articular suave da cabeça umeral, aliviando a dor aguda e mobilizando o ombro sem contração ativa do manguito.",
    "defaultSets": 3,
    "defaultReps": "30 segundos",
    "sets": "3× 30 segundos",
    "restSec": 30,
    "durationMin": 3,
    "time": "~3 min",
    "isIsometric": false,
    "caption": "Tronco inclinado apoiado ↔ Braço solto oscilando por gravidade",
    "steps": [
      "Incline o tronco para a frente e apoie a mão saudável sobre uma mesa ou cadeira firme.",
      "Deixe o braço lesionado pender completamente solto para baixo, em direção ao chão.",
      "Balance suavemente o corpo para frente e para trás, permitindo que o braço oscile sozinho pelo embalo.",
      "Faça pequenos movimentos circulares no sentido horário e anti-horário, deixando o braço relaxado.",
      "Mantenha por 30 segundos respirando calmamente e sinta o alívio articular."
    ],
    "precautions": [
      "Não faça força com os músculos do ombro; o braço deve balançar solto como um pêndulo de relógio impulsionado pelo tronco.",
      "Apoie-se firmemente em uma mesa ou cadeira com a mão saudável para não sobrecarregar as costas.",
      "Não faça círculos grandes que causem estalos ou dor; mantenha o movimento pequeno e relaxante."
    ],
    "joints": "Glenoumeral em tração por gravidade e descompressão subacromial",
    "planes": "Circundução em múltiplos planos (Sagital, Frontal e Horizontal)",
    "moves": "Oscilações pendulares passivas guiadas pelo embalo do tronco",
    "muscles": "Relaxamento voluntário dos músculos do ombro; trabalho postural do membro de apoio",
    "antagonistsSynergists": "O membro afetado deve permanecer completamente passivo.",
    "contraction": "Sem contração ativa do ombro afetado (movimento cinético puramente inercial).",
    "lever": "Pêndulo simples gravitacional suspenso.",
    "why": "O exercício pendular de Codman é clássico e indispensável em fases dolorosas de tendinite do ombro: afasta a cabeça do úmero do acrômio, estimula o líquido sinovial e alivia a dor sem exigir força do tendão machucado.",
    "illustration": {
      "view": "side",
      "viewReason": "Vista lateral mostra o tronco inclinado ~70° com a mão de apoio na mesa e o outro braço pendurado reto na vertical à frente do tronco balançando ±15°.",
      "props": [
        "table",
        "pendulum_arc"
      ],
      "targetMuscle": "shoulder",
      "staticProgress": 0.5,
      "phaseLabels": [
        "Deixe o braço balançar para frente",
        "Movimento bem solto",
        "Balanço suave para trás",
        "Relaxe o ombro"
      ],
      "ariaDescription": "Pessoa com tronco inclinado a cerca de 70 graus, uma mão apoiada na mesa e o outro braço pendurado reto na vertical à frente do tronco balançando em pêndulo ±15 graus.",
      "keyframes": [
        {
          "px": 112,
          "py": 123,
          "torso": -20,
          "headTilt": -2,
          "hipL": 96,
          "kneeL": 90,
          "footL": 0,
          "hipR": 82,
          "kneeR": 92,
          "footR": 0,
          "armL": 34,
          "elbowL": 38,
          "armR": 105,
          "elbowR": 105
        },
        {
          "px": 112,
          "py": 123,
          "torso": -20,
          "headTilt": -2,
          "hipL": 96,
          "kneeL": 90,
          "footL": 0,
          "hipR": 82,
          "kneeR": 92,
          "footR": 0,
          "armL": 34,
          "elbowL": 38,
          "armR": 75,
          "elbowR": 75
        }
      ]
    }
  },
  {
    "id": "elevacao_assistida_braco",
    "name": "Elevação assistida do braço",
    "region": "ombro",
    "patientObjective": "Recuperar a altura do movimento do braço aos poucos, com ajuda do outro braço.",
    "objective": "Recuperar a amplitude de flexão do ombro em plano seguro com assistência do membro contralateral saudável ou bastão.",
    "defaultSets": 3,
    "defaultReps": "10 repetições",
    "sets": "3× 10 repetições",
    "restSec": 30,
    "durationMin": 3,
    "time": "~3 min",
    "isIsometric": false,
    "caption": "Braço apoiado/segurado ↔ Elevação assistida até o limite confortável",
    "steps": [
      "Sente-se com boa postura segurando um bastão com as duas mãos (ou segure o punho do braço lesionado com a mão saudável).",
      "Mantenha os cotovelos suavemente esticados.",
      "Utilize a força do braço saudável para empurrar e conduzir o braço lesionado para cima, à sua frente.",
      "Suba até onde for confortável, mantendo o movimento indolor.",
      "Faça uma pausa de 2 segundos no ponto mais alto e desça lentamente com a ajuda do braço são."
    ],
    "precautions": [
      "Não force o braço além do ponto de desconforto; pare assim que sentir o limite seguro.",
      "Não eleve os ombros perto das orelhas ao subir; mantenha as escápulas estáveis.",
      "Se puder, utilize um bastão leve de madeira ou segure com a mão oposta."
    ],
    "joints": "Glenoumeral e Cíngulo Escapulotorácico no plano da escápula (escapular plane - scaption)",
    "planes": "Plano Escapular (aproximadamente 30° a 40° anterior ao Plano Frontal)",
    "moves": "Flexão e elevação do membro superior com tração assistida",
    "muscles": "Deltoide e Serrátil anterior (com assistência do braço oposto e alívio do supraespinal)",
    "antagonistsSynergists": "Latíssimo do dorso e Peitoral maior (como antagonistas suaves).",
    "contraction": "Ativo-assistida (o braço são auxilia a erguer o braço lesionado).",
    "lever": "3ª Classe com assistência externa reduzindo o braço de força resistente.",
    "why": "O plano da escápula alinha a cabeça umeral sem atrito contra o acrômio, permitindo ganho de amplitude de movimento mesmo em fases inflamatórias.",
    "illustration": {
      "view": "side",
      "viewReason": "Vista lateral evidencia o arco suave de elevação dos braços com ajuda de um bastão.",
      "props": [
        "stick"
      ],
      "targetMuscle": "shoulder",
      "phaseLabels": [
        "Eleve os braços juntos",
        "Segure na altura confortável",
        "Desça bem devagar",
        "Relaxe os ombros"
      ],
      "ariaDescription": "Pessoa em pé segurando um bastão doméstico com as duas mãos e elevando os braços até altura confortável.",
      "keyframes": [
        {
          "px": 152,
          "py": 121,
          "torso": -90,
          "headTilt": 0,
          "hipL": 90,
          "kneeL": 90,
          "footL": 0,
          "hipR": 90,
          "kneeR": 90,
          "footR": 0,
          "armL": 76,
          "elbowL": 62,
          "armR": 74,
          "elbowR": 60
        },
        {
          "px": 152,
          "py": 121,
          "torso": -90,
          "headTilt": 0,
          "hipL": 90,
          "kneeL": 90,
          "footL": 0,
          "hipR": 90,
          "kneeR": 90,
          "footR": 0,
          "armL": -52,
          "elbowL": -52,
          "armR": -54,
          "elbowR": -54
        }
      ]
    }
  },
  {
    "id": "deslizamento_calcanhar",
    "name": "Deslizamento do calcanhar (Heel slide)",
    "region": "joelho",
    "patientObjective": "Recuperar a dobra suave do joelho deslizando o pé sem impacto.",
    "objective": "Recuperar a amplitude de flexão do joelho de forma controlada e sem estresse rotacional, crucial no pós-operatório de LCA.",
    "defaultSets": 3,
    "defaultReps": "10 repetições",
    "sets": "3× 10 repetições",
    "restSec": 30,
    "durationMin": 4,
    "time": "~4 min",
    "isIsometric": false,
    "caption": "Perna estendida ↔ Deslizamento do calcanhar em direção aos glúteos",
    "steps": [
      "Deite-se de barriga para cima com as pernas estendidas sobre uma superfície lisa (ou use uma meia).",
      "Deslize lentamente o calcanhar em direção aos glúteos, dobrando o joelho em linha reta.",
      "Vá até o ponto onde sentir uma leve pressão ou alongamento seguro, sem dor aguda.",
      "Mantenha por 2 a 3 segundos na posição flexionada.",
      "Deslize o calcanhar de volta para a frente até esticar totalmente a perna."
    ],
    "precautions": [
      "Não puxe o joelho em direção ao peito com força excessiva; respeite o limite de flexão permitido pelo cirurgião e fisioterapeuta.",
      "Não deixe o pé girar para fora ao puxar; o calcanhar deve deslizar em linha reta.",
      "Pode usar uma toalha ou meia escorregadia no chão para facilitar o deslizamento sem atrito."
    ],
    "joints": "Femorotibial e Coxofemoral em flexão controlada",
    "planes": "Plano Sagital em torno do Eixo Látero-Lateral",
    "moves": "Flexão combinada de joelho e quadril com apoio contínuo do calcanhar",
    "muscles": "Isquiotibiais (semitendíneo, semimembranoso e bíceps femoral) e Quadríceps excêntrico",
    "antagonistsSynergists": "O quadríceps atua controlando a extensão no retorno.",
    "contraction": "Concêntrica dos isquiotibiais com suporte de contato da superfície.",
    "lever": "3ª Classe com eliminação da gravidade pelo deslizamento na maca ou solo.",
    "why": "O pós-operatório de LCA exige ganho precoce e seguro de flexão. O deslizamento do calcanhar elimina forças gravitacionais bruscas e protege o enxerto recém-implantado.",
    "illustration": {
      "view": "side",
      "viewReason": "Vista lateral evidencia o calcanhar deslizando rente ao colchonete dobrando o joelho sem impacto.",
      "props": [
        "mat"
      ],
      "targetMuscle": "hamstrings_knee",
      "phaseLabels": [
        "Deslize o calcanhar para perto",
        "Segure no limite confortável",
        "Estique devagar",
        "Relaxe a perna"
      ],
      "ariaDescription": "Pessoa deitada no colchonete deslizando o calcanhar em direção ao quadril para dobrar suavemente o joelho.",
      "keyframes": [
        {
          "px": 160,
          "py": 192,
          "torso": 180,
          "headTilt": 0,
          "hipL": 0,
          "kneeL": 0,
          "footL": -86,
          "hipR": 0,
          "kneeR": 0,
          "footR": -86,
          "armL": 8,
          "elbowL": 4,
          "armR": 8,
          "elbowR": 4
        },
        {
          "px": 160,
          "py": 192,
          "torso": 180,
          "headTilt": 0,
          "hipL": 0,
          "kneeL": 0,
          "footL": -86,
          "hipR": -48,
          "kneeR": 54,
          "footR": 0,
          "armL": 8,
          "elbowL": 4,
          "armR": 8,
          "elbowR": 4
        }
      ]
    }
  },
  {
    "id": "step_up",
    "name": "Subida no degrau (Step-up)",
    "region": "joelho",
    "patientObjective": "Treinar a força e o controle do joelho para subir degraus com firmeza e alinhamento.",
    "objective": "Treinar o controle neuromuscular, força concêntrica do quadríceps e estabilização unipodal em cadeia cinética fechada funcional.",
    "defaultSets": 3,
    "defaultReps": "10 repetições por perna",
    "sets": "3× 10 repetições por perna",
    "restSec": 60,
    "durationMin": 4,
    "time": "~4 min",
    "isIsometric": false,
    "caption": "Pé apoiado no degrau ↔ Elevação corporal até extensão completa",
    "steps": [
      "Fique em pé de frente para um degrau baixo e estável, com as mãos livres ou próximas a um apoio.",
      "Coloque todo o pé da perna operada sobre o degrau.",
      "Transfira o peso para a perna do degrau e suba empurrando o chão com o calcanhar, até estender a perna completamente.",
      "Apoie o outro pé suavemente ao lado no degrau.",
      "Desça lentamente com a perna de trás primeiro, amortecendo a descida com a perna do degrau."
    ],
    "precautions": [
      "Comece com um degrau baixo (10 a 15 cm) e apenas evolua com autorização do fisioterapeuta.",
      "Não deixe o joelho da perna de apoio 'entrar' para dentro (valgo dinâmico); mantenha-o alinhado com o segundo dedo do pé.",
      "Não impulsione com o pé de trás; quem deve fazer toda a força de subida é a perna que está em cima do degrau."
    ],
    "joints": "Coxofemoral, Femorotibial/Femoropatelar e Talocrural em CCF",
    "planes": "Plano Sagital com alto controle anti-valgo no Plano Frontal",
    "moves": "Extensão concêntrica completa de joelho e quadril contra a gravidade",
    "muscles": "Quadríceps femoral, Glúteo máximo, Glúteo médio, Tríceps sural e Core",
    "antagonistsSynergists": "Estabilizadores: Glúteo médio e mínimo (essenciais contra o valgo dinâmico).",
    "contraction": "Concêntrica vigorosa na subida; Excêntrica amortecida na descida.",
    "lever": "3ª Classe em cadeia fechada monopodal.",
    "why": "Exercício avançado e funcional para pós-op de LCA: restaura a força da perna necessária para subir escadas e saltar com estabilização ligamentar.",
    "illustration": {
      "view": "side",
      "viewReason": "Vista lateral evidencia a subida controlada no degrau baixo com tronco estável.",
      "props": [
        "step"
      ],
      "targetMuscle": "quadriceps",
      "phaseLabels": [
        "Suba no degrau com controle",
        "Estenda a perna no alto",
        "Desça devagar sem impacto",
        "Apoie no chão"
      ],
      "ariaDescription": "Pessoa subindo e descendo de um degrau baixo doméstico com controle do joelho.",
      "keyframes": [
        {
          "px": 146,
          "py": 123,
          "torso": -84,
          "headTilt": 0,
          "hipL": 92,
          "kneeL": 90,
          "footL": 0,
          "hipR": 40,
          "kneeR": 88,
          "footR": 0,
          "armL": 80,
          "elbowL": 62,
          "armR": 76,
          "elbowR": 58
        },
        {
          "px": 196,
          "py": 107,
          "torso": -90,
          "headTilt": 0,
          "hipL": 94,
          "kneeL": 96,
          "footL": 0,
          "hipR": 88,
          "kneeR": 90,
          "footR": 0,
          "armL": 90,
          "elbowL": 84,
          "armR": 88,
          "elbowR": 82
        }
      ]
    }
  }
];

export function getExerciseById(id) {
  return EXERCISES.find(e => e.id === id) || null;
}
