/**
 * Regulação em Saúde — Prefeitura Municipal de Iguaba Grande
 * Utilitários de máscaras, formatação, sanitização e cálculo de idade.
 */
(function (global) {
  'use strict';

  function digitsOnly(value) {
    return String(value || '').replace(/\D/g, '');
  }

  // Máscara CPF: 000.000.000-00
  function formatCPF(value) {
    let v = digitsOnly(value).slice(0, 11);
    v = v.replace(/(\d{3})(\d)/, '$1.$2');
    v = v.replace(/(\d{3})(\d)/, '$1.$2');
    v = v.replace(/(\d{3})(\d{1,2})$/, '$1-$2');
    return v;
  }

  // Máscara Cartão SUS (CNS): 000 0000 0000 0000
  function formatCNS(value) {
    let v = digitsOnly(value).slice(0, 15);
    v = v.replace(/(\d{3})(\d)/, '$1 $2');
    v = v.replace(/(\d{3}\s\d{4})(\d)/, '$1 $2');
    v = v.replace(/(\d{3}\s\d{4}\s\d{4})(\d)/, '$1 $2');
    return v;
  }

  // Máscara Telefone: (00) 0000-0000 ou (00) 00000-0000
  function formatPhone(value) {
    let v = digitsOnly(value).slice(0, 11);
    if (v.length > 10) {
      v = v.replace(/^(\d{2})(\d{5})(\d{4}).*/, '($1) $2-$3');
    } else if (v.length > 6) {
      v = v.replace(/^(\d{2})(\d{4})(\d{0,4}).*/, '($1) $2-$3');
    } else if (v.length > 2) {
      v = v.replace(/^(\d{2})(\d{0,5})/, '($1) $2');
    } else if (v.length > 0) {
      v = v.replace(/^(\d*)/, '($1');
    }
    return v;
  }

  // Cálculo automático de idade (preserva regra do v2)
  function calculateAge(dateStr) {
    if (!dateStr) return '';
    const parts = String(dateStr).split('-').map(Number);
    if (parts.length !== 3 || parts.some(Number.isNaN)) return '';
    const ano = parts[0];
    const mes = parts[1];
    const dia = parts[2];
    const hoje = new Date();
    let idade = hoje.getFullYear() - ano;
    const mesAtual = hoje.getMonth() + 1;
    const diaAtual = hoje.getDate();
    if (mesAtual < mes || (mesAtual === mes && diaAtual < dia)) {
      idade--;
    }
    return idade >= 0 ? idade + (idade === 1 ? ' ano' : ' anos') : '';
  }

  function formatDateBR(isoDate) {
    if (!isoDate) return '—';
    const match = String(isoDate).match(/^(\d{4})-(\d{2})-(\d{2})/);
    if (!match) return String(isoDate);
    return match[3] + '/' + match[2] + '/' + match[1];
  }

  function formatDateTimeBR(isoTimestamp) {
    if (!isoTimestamp) return '—';
    const d = new Date(isoTimestamp);
    if (Number.isNaN(d.getTime())) return String(isoTimestamp);
    const pad = function (n) { return String(n).padStart(2, '0'); };
    return (
      pad(d.getDate()) + '/' +
      pad(d.getMonth() + 1) + '/' +
      d.getFullYear() + ' ' +
      pad(d.getHours()) + ':' +
      pad(d.getMinutes())
    );
  }

  function getTodayISO() {
    const hoje = new Date();
    const pad = function (n) { return String(n).padStart(2, '0'); };
    return hoje.getFullYear() + '-' + pad(hoje.getMonth() + 1) + '-' + pad(hoje.getDate());
  }

  function formatFileSize(bytes) {
    const size = Number(bytes) || 0;
    if (size < 1024) return size + ' B';
    if (size < 1024 * 1024) return (size / 1024).toFixed(1).replace('.', ',') + ' KB';
    return (size / (1024 * 1024)).toFixed(2).replace('.', ',') + ' MB';
  }

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function attachFormMasks(refs) {
    if (!refs) return;
    if (refs.cpfEl) {
      refs.cpfEl.addEventListener('input', function (e) {
        e.target.value = formatCPF(e.target.value);
      });
    }
    if (refs.cnsEl) {
      refs.cnsEl.addEventListener('input', function (e) {
        e.target.value = formatCNS(e.target.value);
      });
    }
    if (refs.phoneEl) {
      refs.phoneEl.addEventListener('input', function (e) {
        e.target.value = formatPhone(e.target.value);
      });
    }
    if (refs.dobEl && refs.ageEl) {
      const syncAge = function () {
        refs.ageEl.value = calculateAge(refs.dobEl.value);
      };
      refs.dobEl.addEventListener('change', syncAge);
      refs.dobEl.addEventListener('input', syncAge);
    }
  }

  global.RegulacaoMasks = {
    digitsOnly: digitsOnly,
    formatCPF: formatCPF,
    formatCNS: formatCNS,
    formatPhone: formatPhone,
    calculateAge: calculateAge,
    formatDateBR: formatDateBR,
    formatDateTimeBR: formatDateTimeBR,
    getTodayISO: getTodayISO,
    formatFileSize: formatFileSize,
    escapeHtml: escapeHtml,
    attachFormMasks: attachFormMasks,
  };
})(window);
