/**
 * Regulação em Saúde — Prefeitura Municipal de Iguaba Grande
 * Repositório simulado em localStorage (sem back-end real).
 * Popula dados fictícios realistas na primeira abertura.
 */
(function (global) {
  'use strict';

  const STORAGE_KEY = 'regulacao_igr_pedidos_v1';

  const TIPO_LABELS = {
    consulta_especializada: 'Consulta Especializada',
    exame_imagem: 'Exame de Imagem',
    exame_laboratorial: 'Exame Laboratorial',
    cirurgia: 'Cirurgia / Procedimento',
    internacao: 'Internação',
    transferencia: 'Transferência',
    outro: 'Outro',
  };

  const PRIORIDADE_META = {
    emergencia: {
      label: 'Emergência (Vermelho)',
      short: 'Emergência',
      colorName: 'Vermelho',
      badgeClass: 'badge-prio--emergencia',
      weight: 1,
    },
    urgencia: {
      label: 'Urgência (Laranja)',
      short: 'Urgência',
      colorName: 'Laranja',
      badgeClass: 'badge-prio--urgencia',
      weight: 2,
    },
    prioritario: {
      label: 'Prioritário (Amarelo)',
      short: 'Prioritário',
      colorName: 'Amarelo',
      badgeClass: 'badge-prio--prioritario',
      weight: 3,
    },
    eletivo: {
      label: 'Eletivo / Rotina (Verde)',
      short: 'Eletivo',
      colorName: 'Verde',
      badgeClass: 'badge-prio--eletivo',
      weight: 4,
    },
  };

  const STATUS_META = {
    pendente: {
      label: 'Pendente',
      badgeClass: 'badge-status--pendente',
    },
    em_analise: {
      label: 'Em Análise',
      badgeClass: 'badge-status--analise',
    },
    aprovado: {
      label: 'Aprovado / Agendado',
      badgeClass: 'badge-status--aprovado',
    },
    concluido: {
      label: 'Concluído',
      badgeClass: 'badge-status--concluido',
    },
    negado: {
      label: 'Indeferido / Negado',
      badgeClass: 'badge-status--negado',
    },
  };

  const PRIORIDADE_ORDER = ['emergencia', 'urgencia', 'prioritario', 'eletivo'];

  function buildSeedOrders() {
    const calcAge = global.RegulacaoMasks && global.RegulacaoMasks.calculateAge
      ? global.RegulacaoMasks.calculateAge
      : function () { return ''; };

    return [
      {
        protocolo: 'REG-2026-0001',
        cpf: '128.459.732-10',
        nome_paciente: 'José Carlos Oliveira da Silva',
        data_nascimento: '1958-04-12',
        idade: calcAge('1958-04-12'),
        cartao_sus: '700 4012 8893 1142',
        telefone: '(22) 99812-3401',
        tipo_pedido: 'internacao',
        prioridade: 'emergencia',
        data_pedido: '2026-12-21',
        data_entrada: '2026-12-21',
        responsavel_entrada: 'Mariana Souza',
        anexo_nome: 'encaminhamento_upa_iguaba_cardio.pdf',
        anexo_tamanho: '412,6 KB',
        anexo_tipo: 'application/pdf',
        status: 'pendente',
        parecer_regulacao: '',
        regulado_por: '',
        criado_em: '2026-12-21T08:15:00-03:00',
        atualizado_em: '2026-12-21T08:15:00-03:00',
      },
      {
        protocolo: 'REG-2026-0002',
        cpf: '349.812.065-44',
        nome_paciente: 'Helena Ribeiro Vasconcelos',
        data_nascimento: '1971-09-27',
        idade: calcAge('1971-09-27'),
        cartao_sus: '898 0023 4411 7820',
        telefone: '(22) 99745-6180',
        tipo_pedido: 'exame_imagem',
        prioridade: 'urgencia',
        data_pedido: '2026-12-19',
        data_entrada: '2026-12-20',
        responsavel_entrada: 'Mariana Souza',
        anexo_nome: 'pedido_tomografia_cranio.jpg',
        anexo_tamanho: '845,2 KB',
        anexo_tipo: 'image/jpeg',
        status: 'em_analise',
        parecer_regulacao: 'Solicitação encaminhada ao hospital de referência para verificação de vaga em tomografia com contraste.',
        regulado_por: 'Dr. Ricardo Alencar',
        criado_em: '2026-12-20T10:30:00-03:00',
        atualizado_em: '2026-12-20T15:12:00-03:00',
      },
      {
        protocolo: 'REG-2026-0003',
        cpf: '562.904.118-92',
        nome_paciente: 'Pedro Henrique Santos Costa',
        data_nascimento: '2016-02-08',
        idade: calcAge('2016-02-08'),
        cartao_sus: '702 8831 0045 9213',
        telefone: '(22) 98109-2274',
        tipo_pedido: 'consulta_especializada',
        prioridade: 'prioritario',
        data_pedido: '2026-12-17',
        data_entrada: '2026-12-18',
        responsavel_entrada: 'Carla Menezes',
        anexo_nome: 'guia_neuropediatria_ubs_centro.pdf',
        anexo_tamanho: '268,4 KB',
        anexo_tipo: 'application/pdf',
        status: 'pendente',
        parecer_regulacao: '',
        regulado_por: '',
        criado_em: '2026-12-18T14:05:00-03:00',
        atualizado_em: '2026-12-18T14:05:00-03:00',
      },
      {
        protocolo: 'REG-2026-0004',
        cpf: '215.673.490-07',
        nome_paciente: 'Ana Lúcia Ferreira Gomes',
        data_nascimento: '1986-11-15',
        idade: calcAge('1986-11-15'),
        cartao_sus: '704 1190 3328 6541',
        telefone: '(22) 2624-1845',
        tipo_pedido: 'exame_laboratorial',
        prioridade: 'eletivo',
        data_pedido: '2026-12-12',
        data_entrada: '2026-12-14',
        responsavel_entrada: 'Mariana Souza',
        anexo_nome: 'rotina_laboratorial_pre_op.pdf',
        anexo_tamanho: '194,0 KB',
        anexo_tipo: 'application/pdf',
        status: 'concluido',
        parecer_regulacao: 'Exames realizados no Laboratório Municipal e resultados disponibilizados à UBS de origem.',
        regulado_por: 'Dr. Ricardo Alencar',
        criado_em: '2026-12-14T09:40:00-03:00',
        atualizado_em: '2026-12-19T16:20:00-03:00',
      },
      {
        protocolo: 'REG-2026-0005',
        cpf: '784.221.536-58',
        nome_paciente: 'Antônio Marcos Almeida',
        data_nascimento: '1965-07-03',
        idade: calcAge('1965-07-03'),
        cartao_sus: '706 5520 7781 3309',
        telefone: '(22) 99603-7712',
        tipo_pedido: 'cirurgia',
        prioridade: 'urgencia',
        data_pedido: '2026-12-15',
        data_entrada: '2026-12-16',
        responsavel_entrada: 'Carla Menezes',
        anexo_nome: 'avaliacao_cirurgica_ortopedia.png',
        anexo_tamanho: '612,9 KB',
        anexo_tipo: 'image/png',
        status: 'aprovado',
        parecer_regulacao: 'Procedimento autorizado pela coordenação. Paciente agendado para avaliação pré-anestésica.',
        regulado_por: 'Dr. Ricardo Alencar',
        criado_em: '2026-12-16T11:20:00-03:00',
        atualizado_em: '2026-12-18T17:05:00-03:00',
      },
    ];
  }

  function saveAll(orders) {
    try {
      global.localStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
      return true;
    } catch (err) {
      console.error('[RegulacaoStorage] Erro ao persistir pedidos:', err);
      return false;
    }
  }

  function ensureSeedData() {
    try {
      const existing = global.localStorage.getItem(STORAGE_KEY);
      if (existing === null) {
        const seed = buildSeedOrders();
        saveAll(seed);
        return seed;
      }
      const parsed = JSON.parse(existing);
      if (!Array.isArray(parsed)) {
        const seed = buildSeedOrders();
        saveAll(seed);
        return seed;
      }
      return parsed;
    } catch (_) {
      const seed = buildSeedOrders();
      saveAll(seed);
      return seed;
    }
  }

  function getAll() {
    return ensureSeedData();
  }

  function getByProtocol(protocolo) {
    const orders = getAll();
    return orders.find(function (item) { return item.protocolo === protocolo; }) || null;
  }

  function generateProtocol(orders) {
    const year = new Date().getFullYear();
    const prefix = 'REG-' + year + '-';
    let maxSeq = 0;
    orders.forEach(function (item) {
      if (item && typeof item.protocolo === 'string' && item.protocolo.indexOf(prefix) === 0) {
        const num = parseInt(item.protocolo.slice(prefix.length), 10);
        if (!Number.isNaN(num) && num > maxSeq) {
          maxSeq = num;
        }
      }
    });
    return prefix + String(maxSeq + 1).padStart(4, '0');
  }

  function createOrder(data) {
    const orders = getAll();
    const nowIso = new Date().toISOString();
    const protocol = generateProtocol(orders);
    const record = {
      protocolo: protocol,
      cpf: String(data.cpf || '').trim(),
      nome_paciente: String(data.nome_paciente || '').trim(),
      data_nascimento: String(data.data_nascimento || '').trim(),
      idade: String(data.idade || '').trim(),
      cartao_sus: String(data.cartao_sus || '').trim(),
      telefone: String(data.telefone || '').trim(),
      tipo_pedido: String(data.tipo_pedido || '').trim(),
      prioridade: String(data.prioridade || '').trim(),
      data_pedido: String(data.data_pedido || '').trim(),
      data_entrada: String(data.data_entrada || '').trim(),
      responsavel_entrada: String(data.responsavel_entrada || '').trim(),
      // Apenas metadados do arquivo anexado (sem binário no localStorage)
      anexo_nome: String(data.anexo_nome || '').trim(),
      anexo_tamanho: String(data.anexo_tamanho || '').trim(),
      anexo_tipo: String(data.anexo_tipo || '').trim(),
      status: 'pendente',
      parecer_regulacao: '',
      regulado_por: '',
      criado_em: nowIso,
      atualizado_em: nowIso,
    };

    orders.unshift(record);
    saveAll(orders);
    return record;
  }

  function updateOrder(protocolo, patch) {
    const orders = getAll();
    const idx = orders.findIndex(function (item) { return item.protocolo === protocolo; });
    if (idx === -1) return null;

    const current = orders[idx];
    const updated = Object.assign({}, current, {
      status: patch.status !== undefined ? String(patch.status) : current.status,
      prioridade: patch.prioridade !== undefined ? String(patch.prioridade) : current.prioridade,
      parecer_regulacao: patch.parecer_regulacao !== undefined ? String(patch.parecer_regulacao).trim() : current.parecer_regulacao,
      regulado_por: patch.regulado_por !== undefined ? String(patch.regulado_por) : current.regulado_por,
      atualizado_em: new Date().toISOString(),
    });

    orders[idx] = updated;
    saveAll(orders);
    return updated;
  }

  function deleteOrder(protocolo) {
    const orders = getAll();
    const filtered = orders.filter(function (item) { return item.protocolo !== protocolo; });
    if (filtered.length === orders.length) return false;
    saveAll(filtered);
    return true;
  }

  function resetDemoData() {
    const seed = buildSeedOrders();
    saveAll(seed);
    return seed;
  }

  function getStats() {
    const orders = getAll();
    const stats = {
      total: orders.length,
      pendentes: 0,
      emAnalise: 0,
      aguardando: 0,
      aprovados: 0,
      concluidos: 0,
      negados: 0,
      emergencia: 0,
      urgencia: 0,
      prioritario: 0,
      eletivo: 0,
      prioritariosCriticos: 0,
      prioritariosTodos: 0,
    };

    orders.forEach(function (item) {
      if (item.status === 'pendente') stats.pendentes++;
      else if (item.status === 'em_analise') stats.emAnalise++;
      else if (item.status === 'aprovado') stats.aprovados++;
      else if (item.status === 'concluido') stats.concluidos++;
      else if (item.status === 'negado') stats.negados++;

      const isActive = item.status !== 'concluido' && item.status !== 'negado';
      if (item.prioridade === 'emergencia') {
        stats.emergencia++;
        if (isActive) stats.prioritariosCriticos++;
      } else if (item.prioridade === 'urgencia') {
        stats.urgencia++;
        if (isActive) stats.prioritariosCriticos++;
      } else if (item.prioridade === 'prioritario') {
        stats.prioritario++;
      } else if (item.prioridade === 'eletivo') {
        stats.eletivo++;
      }
    });

    stats.aguardando = stats.pendentes + stats.emAnalise;
    stats.prioritariosTodos = stats.emergencia + stats.urgencia + stats.prioritario;
    return stats;
  }

  function sortByPriorityAndDate(orders) {
    return orders.slice().sort(function (a, b) {
      const wa = (PRIORIDADE_META[a.prioridade] && PRIORIDADE_META[a.prioridade].weight) || 99;
      const wb = (PRIORIDADE_META[b.prioridade] && PRIORIDADE_META[b.prioridade].weight) || 99;
      if (wa !== wb) return wa - wb;
      return String(b.criado_em || '').localeCompare(String(a.criado_em || ''));
    });
  }

  global.RegulacaoStorage = {
    STORAGE_KEY: STORAGE_KEY,
    TIPO_LABELS: TIPO_LABELS,
    PRIORIDADE_META: PRIORIDADE_META,
    STATUS_META: STATUS_META,
    PRIORIDADE_ORDER: PRIORIDADE_ORDER,
    ensureSeedData: ensureSeedData,
    getAll: getAll,
    getByProtocol: getByProtocol,
    generateProtocol: generateProtocol,
    createOrder: createOrder,
    updateOrder: updateOrder,
    deleteOrder: deleteOrder,
    resetDemoData: resetDemoData,
    getStats: getStats,
    sortByPriorityAndDate: sortByPriorityAndDate,
  };
})(window);
