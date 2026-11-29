import { daysAgoISO } from '../utils.js';
import { getExerciseById } from './exercises.js';

function makePrescriptions(ids, notes = {}) {
  return ids.map(id => {
    const ex = getExerciseById(id);
    return {
      exerciseId: id,
      sets: ex ? ex.defaultSets : 3,
      reps: ex ? ex.defaultReps : '10 repetições',
      restSec: ex ? ex.restSec : 45,
      note: notes[id] || ''
    };
  });
}

export function buildDefaultPatients() {
  return [
    {
      id: 'maria',
      name: 'Maria Silva',
      condition: 'Gonartrose (osteoartrose de joelho)',
      conditionCategory: 'joelho',
      objective: 'Melhorar a mobilidade do joelho, reduzir o desconforto e fortalecer as pernas para as atividades do dia a dia.',
      guidelines: 'Evitar impacto repetitivo em pisos duros. Fazer os exercícios em dias alternados ou conforme o conforto, sem ultrapassar dor leve (até 3/10).',
      exercises: ['isometria_quadriceps', 'slr', 'sentar_levantar', 'ponte', 'joelho_extensao'],
      prescriptions: makePrescriptions(
        ['isometria_quadriceps', 'slr', 'sentar_levantar', 'ponte', 'joelho_extensao'],
        { sentar_levantar: 'Usar cadeira firme com encosto na parede.' }
      ),
      targetPerWeek: 3,
      obs: 'Paciente apresentou melhora no controle ao sentar e levantar, com menos desconforto no joelho.',
      history: [
        { date: daysAgoISO(0), exerciseId: 'isometria_quadriceps', label: 'Contração isométrica do quadríceps', rating: 'Tranquilo', pain: 2, completedAll: 'sim', durationMin: 3, note: 'Consegui segurar os 6 segundos sem dor' },
        { date: daysAgoISO(2), exerciseId: 'sentar_levantar', label: 'Sentar e levantar da cadeira', rating: 'Tranquilo', pain: 2, completedAll: 'sim', durationMin: 4, note: 'Descida bem controlada' },
        { date: daysAgoISO(4), exerciseId: 'slr', label: 'Elevação da perna estendida (SLR)', rating: 'Moderado', pain: 3, completedAll: 'sim', durationMin: 4, note: 'Leve cansaço na coxa na última série' },
        { date: daysAgoISO(8), exerciseId: 'ponte', label: 'Ponte de glúteo', rating: 'Tranquilo', pain: 2, completedAll: 'sim', durationMin: 4, note: 'Sem desconforto' },
        { date: daysAgoISO(10), exerciseId: 'joelho_extensao', label: 'Extensão de joelho sentada', rating: 'Tranquilo', pain: 3, completedAll: 'sim', durationMin: 3, note: '' },
        { date: daysAgoISO(12), exerciseId: 'sentar_levantar', label: 'Sentar e levantar da cadeira', rating: 'Moderado', pain: 3, completedAll: 'sim', durationMin: 4, note: '' },
        { date: daysAgoISO(16), exerciseId: 'isometria_quadriceps', label: 'Contração isométrica do quadríceps', rating: 'Tranquilo', pain: 3, completedAll: 'sim', durationMin: 3, note: '' },
        { date: daysAgoISO(18), exerciseId: 'ponte', label: 'Ponte de glúteo', rating: 'Moderado', pain: 4, completedAll: 'sim', durationMin: 4, note: '' },
        { date: daysAgoISO(23), exerciseId: 'slr', label: 'Elevação da perna estendida (SLR)', rating: 'Moderado', pain: 4, completedAll: 'sim', durationMin: 4, note: '' },
        { date: daysAgoISO(25), exerciseId: 'joelho_extensao', label: 'Extensão de joelho sentada', rating: 'Tranquilo', pain: 3, completedAll: 'sim', durationMin: 3, note: '' }
      ]
    },
    {
      id: 'joao',
      name: 'João Pereira',
      condition: 'Lombalgia crônica',
      conditionCategory: 'coluna',
      objective: 'Dar mais estabilidade para a coluna, aliviar a rigidez das costas e fortalecer a musculatura abdominal.',
      guidelines: 'Evitar dobrar e girar o tronco ao mesmo tempo. Levantar e caminhar por 2 minutos a cada 50 minutos sentado. Interromper se houver dor irradiada para a perna.',
      exercises: ['ponte', 'bird_dog', 'gato_vaca', 'contracao_abdominal', 'mobilidade_pelvica'],
      prescriptions: makePrescriptions(['ponte', 'bird_dog', 'gato_vaca', 'contracao_abdominal', 'mobilidade_pelvica']),
      targetPerWeek: 3,
      obs: 'Refere alívio após a mobilidade pélvica; orientado a não arquear a lombar no Bird Dog.',
      history: [
        { date: daysAgoISO(4), exerciseId: 'bird_dog', label: 'Bird Dog (quatro apoios contralateral)', rating: 'Moderado', pain: 4, completedAll: 'parcial', durationMin: 4, note: 'Semana corrida no trabalho, fiz 2 séries' },
        { date: daysAgoISO(9), exerciseId: 'gato_vaca', label: 'Gato-vaca (mobilidade da coluna)', rating: 'Tranquilo', pain: 3, completedAll: 'sim', durationMin: 3, note: 'Alívio da rigidez nas costas' },
        { date: daysAgoISO(11), exerciseId: 'contracao_abdominal', label: 'Contração abdominal (ativação do transverso)', rating: 'Tranquilo', pain: 3, completedAll: 'sim', durationMin: 3, note: 'Respiração coordenada' },
        { date: daysAgoISO(16), exerciseId: 'mobilidade_pelvica', label: 'Mobilidade pélvica (báscula de quadril)', rating: 'Tranquilo', pain: 4, completedAll: 'sim', durationMin: 3, note: '' },
        { date: daysAgoISO(19), exerciseId: 'ponte', label: 'Ponte de glúteo', rating: 'Moderado', pain: 4, completedAll: 'sim', durationMin: 4, note: '' },
        { date: daysAgoISO(24), exerciseId: 'gato_vaca', label: 'Gato-vaca (mobilidade da coluna)', rating: 'Tranquilo', pain: 5, completedAll: 'sim', durationMin: 3, note: '' }
      ]
    },
    {
      id: 'antonio',
      name: 'Antônio Costa',
      condition: 'Risco de queda e alteração do equilíbrio',
      conditionCategory: 'equilibrio',
      objective: 'Melhorar o equilíbrio parado e caminhando, aumentar a firmeza das pernas e prevenir quedas em casa.',
      guidelines: 'Fazer sempre perto de uma cadeira firme, mesa ou parede para apoio rápido. Usar calçado fechado e antiderrapante, em ambiente iluminado e sem tapetes soltos.',
      exercises: ['sentar_levantar', 'tandem', 'marcha', 'panturrilha', 'caminhada_lateral'],
      prescriptions: makePrescriptions(
        ['sentar_levantar', 'tandem', 'marcha', 'panturrilha', 'caminhada_lateral'],
        { tandem: 'Manter a ponta dos dedos próxima ao encosto da cadeira.' }
      ),
      targetPerWeek: 3,
      obs: 'Maior confiança ao sentar e levantar. Manter apoio próximo no equilíbrio em tandem.',
      history: [
        { date: daysAgoISO(1), exerciseId: 'tandem', label: 'Equilíbrio em tandem', rating: 'Tranquilo', pain: 1, completedAll: 'sim', durationMin: 3, note: 'Consegui 20s com apoio leve de um dedo' },
        { date: daysAgoISO(2), exerciseId: 'marcha', label: 'Marcha estacionária', rating: 'Tranquilo', pain: 0, completedAll: 'sim', durationMin: 4, note: 'Ritmo constante' },
        { date: daysAgoISO(4), exerciseId: 'panturrilha', label: 'Elevação dos calcanhares (panturrilha)', rating: 'Tranquilo', pain: 1, completedAll: 'sim', durationMin: 3, note: 'Equilíbrio firme' },
        { date: daysAgoISO(8), exerciseId: 'caminhada_lateral', label: 'Caminhada lateral', rating: 'Tranquilo', pain: 1, completedAll: 'sim', durationMin: 3, note: '' },
        { date: daysAgoISO(10), exerciseId: 'sentar_levantar', label: 'Sentar e levantar da cadeira', rating: 'Tranquilo', pain: 1, completedAll: 'sim', durationMin: 4, note: '' },
        { date: daysAgoISO(12), exerciseId: 'marcha', label: 'Marcha estacionária', rating: 'Tranquilo', pain: 1, completedAll: 'sim', durationMin: 4, note: '' },
        { date: daysAgoISO(16), exerciseId: 'tandem', label: 'Equilíbrio em tandem', rating: 'Moderado', pain: 1, completedAll: 'sim', durationMin: 3, note: '' },
        { date: daysAgoISO(19), exerciseId: 'panturrilha', label: 'Elevação dos calcanhares (panturrilha)', rating: 'Tranquilo', pain: 1, completedAll: 'sim', durationMin: 3, note: '' },
        { date: daysAgoISO(22), exerciseId: 'sentar_levantar', label: 'Sentar e levantar da cadeira', rating: 'Moderado', pain: 2, completedAll: 'sim', durationMin: 4, note: '' },
        { date: daysAgoISO(25), exerciseId: 'caminhada_lateral', label: 'Caminhada lateral', rating: 'Tranquilo', pain: 1, completedAll: 'sim', durationMin: 3, note: '' }
      ]
    },
    {
      id: 'beatriz',
      name: 'Beatriz Nunes',
      condition: 'Tendinopatia do manguito rotador',
      conditionCategory: 'ombro',
      objective: 'Aliviar a dor no ombro, recuperar a mobilidade e fortalecer os músculos que estabilizam o braço.',
      guidelines: 'Evitar carregar peso acima da linha dos ombros. Não dormir sobre o ombro dolorido. Começar pelo exercício pendular e aliviar a faixa elástica se houver fisgada.',
      exercises: ['rotacao_externa_ombro', 'retracao_escapular', 'remada_elastico', 'pendular_codman', 'elevacao_assistida_braco'],
      prescriptions: makePrescriptions(
        ['rotacao_externa_ombro', 'retracao_escapular', 'remada_elastico', 'pendular_codman', 'elevacao_assistida_braco'],
        { rotacao_externa_ombro: 'Usar faixa elástica leve com toalha dobrada entre o cotovelo e o tronco.' }
      ),
      targetPerWeek: 3,
      obs: 'Avaliar redução da carga na rotação externa devido ao relato de dor 7/10 ontem.',
      history: [
        { date: daysAgoISO(1), exerciseId: 'rotacao_externa_ombro', label: 'Rotação externa com faixa elástica', rating: 'Difícil', pain: 7, completedAll: 'parcial', durationMin: 4, note: 'Senti fisgada na ponta do ombro na 3ª série e parei' },
        { date: daysAgoISO(3), exerciseId: 'pendular_codman', label: 'Exercício pendular de Codman', rating: 'Tranquilo', pain: 3, completedAll: 'sim', durationMin: 3, note: 'Alívio imediato no ombro' },
        { date: daysAgoISO(8), exerciseId: 'retracao_escapular', label: 'Retração escapular', rating: 'Tranquilo', pain: 3, completedAll: 'sim', durationMin: 3, note: 'Postura bem alinhada' },
        { date: daysAgoISO(11), exerciseId: 'remada_elastico', label: 'Remada com elástico', rating: 'Moderado', pain: 4, completedAll: 'sim', durationMin: 4, note: 'Usei elástico mais leve como orientado' },
        { date: daysAgoISO(17), exerciseId: 'elevacao_assistida_braco', label: 'Elevação assistida do braço', rating: 'Moderado', pain: 4, completedAll: 'sim', durationMin: 3, note: '' },
        { date: daysAgoISO(24), exerciseId: 'pendular_codman', label: 'Exercício pendular de Codman', rating: 'Tranquilo', pain: 3, completedAll: 'sim', durationMin: 3, note: '' }
      ]
    },
    {
      id: 'carla',
      name: 'Carla Mendes',
      condition: 'Pós-operatório de reconstrução do LCA',
      conditionCategory: 'joelho',
      objective: 'Recuperar a dobra e a extensão do joelho, fortalecer a coxa e retomar o controle seguro do movimento.',
      guidelines: 'A liberação e progressão de cada exercício dependem do tempo pós-cirúrgico e da avaliação do fisioterapeuta. Não forçar além do limite orientado e evitar torções no joelho.',
      exercises: ['isometria_quadriceps', 'deslizamento_calcanhar', 'slr', 'ponte', 'step_up'],
      prescriptions: makePrescriptions(
        ['isometria_quadriceps', 'deslizamento_calcanhar', 'slr', 'ponte', 'step_up'],
        { step_up: 'Degrau baixo (~10 cm), mantendo o joelho alinhado com a ponta do pé.' }
      ),
      targetPerWeek: 3,
      obs: 'Boa ativação na isometria e controle seguro no SLR. Step-up autorizado apenas em degrau baixo.',
      history: [
        { date: daysAgoISO(1), exerciseId: 'deslizamento_calcanhar', label: 'Deslizamento do calcanhar (Heel slide)', rating: 'Tranquilo', pain: 2, completedAll: 'sim', durationMin: 4, note: 'Joelho dobrou com facilidade sem inchaço' },
        { date: daysAgoISO(2), exerciseId: 'isometria_quadriceps', label: 'Contração isométrica do quadríceps', rating: 'Tranquilo', pain: 2, completedAll: 'sim', durationMin: 3, note: 'Força firme na toalha' },
        { date: daysAgoISO(5), exerciseId: 'slr', label: 'Elevação da perna estendida (SLR)', rating: 'Moderado', pain: 3, completedAll: 'sim', durationMin: 4, note: 'Joelho bem travado' },
        { date: daysAgoISO(9), exerciseId: 'ponte', label: 'Ponte de glúteo', rating: 'Tranquilo', pain: 2, completedAll: 'sim', durationMin: 4, note: '' },
        { date: daysAgoISO(11), exerciseId: 'step_up', label: 'Subida no degrau (Step-up)', rating: 'Moderado', pain: 3, completedAll: 'sim', durationMin: 4, note: 'Degrau baixo com apoio no corrimão' },
        { date: daysAgoISO(16), exerciseId: 'deslizamento_calcanhar', label: 'Deslizamento do calcanhar (Heel slide)', rating: 'Moderado', pain: 3, completedAll: 'sim', durationMin: 4, note: '' },
        { date: daysAgoISO(23), exerciseId: 'isometria_quadriceps', label: 'Contração isométrica do quadríceps', rating: 'Tranquilo', pain: 3, completedAll: 'sim', durationMin: 3, note: '' }
      ]
    }
  ];
}
