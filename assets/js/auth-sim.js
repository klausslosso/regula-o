/**
 * Regulação em Saúde — Prefeitura Municipal de Iguaba Grande
 * Simulador de Autenticação e RBAC Front-End (100% localStorage).
 *
 * ATENÇÃO: Uso exclusivo para demonstração/piloto estático no navegador.
 * Não possui ligação com back-end real ou Supabase.
 */
(function (global) {
  'use strict';

  const SESSION_KEY = 'regulacao_igr_session_v1';

  const PROFILES = [
    {
      id: 'admin',
      name: 'Carla Menezes',
      email: 'coordenacao@saude.iguaba.rj.gov.br',
      password: 'admin123',
      roleLabel: 'Admin / Coordenação',
      roleShort: 'Coordenação',
      department: 'Coordenação da Central de Regulação',
      badgeClass: 'role-badge--admin',
      lightBadgeClass: 'role-badge-light--admin',
      description: 'Acesso total: novo pedido, fila, alteração de status, exclusão de teste e visão de indicadores.',
      permissions: {
        canCreateOrder: true,
        canViewQueue: true,
        canRegulate: true,
        canDelete: true,
        canResetDemo: true,
      },
    },
    {
      id: 'atendente',
      name: 'Mariana Souza',
      email: 'recepcao@saude.iguaba.rj.gov.br',
      password: 'recepcao123',
      roleLabel: 'Atendente / Recepção',
      roleShort: 'Recepção',
      department: 'Recepção e Protocolo — SMS',
      badgeClass: 'role-badge--atendente',
      lightBadgeClass: 'role-badge-light--atendente',
      description: 'Acesso ao formulário de novo pedido e consulta básica da fila de solicitações.',
      permissions: {
        canCreateOrder: true,
        canViewQueue: true,
        canRegulate: false,
        canDelete: false,
        canResetDemo: false,
      },
    },
    {
      id: 'medico',
      name: 'Dr. Ricardo Alencar',
      email: 'regulador@saude.iguaba.rj.gov.br',
      password: 'medico123',
      roleLabel: 'Médico Regulador',
      roleShort: 'Regulador',
      department: 'Médico Regulador — CRM/RJ 52.84921-0',
      badgeClass: 'role-badge--medico',
      lightBadgeClass: 'role-badge-light--medico',
      description: 'Acesso à fila para classificar prioridade, aprovar/indeferir e atualizar status dos pedidos.',
      permissions: {
        canCreateOrder: false,
        canViewQueue: true,
        canRegulate: true,
        canDelete: false,
        canResetDemo: false,
      },
    },
  ];

  function cloneProfile(profile) {
    return {
      id: profile.id,
      name: profile.name,
      email: profile.email,
      roleLabel: profile.roleLabel,
      roleShort: profile.roleShort,
      department: profile.department,
      badgeClass: profile.badgeClass,
      lightBadgeClass: profile.lightBadgeClass,
      permissions: Object.assign({}, profile.permissions),
    };
  }

  function getProfiles() {
    return PROFILES.map(function (p) {
      return Object.assign(cloneProfile(p), {
        password: p.password,
        description: p.description,
      });
    });
  }

  function getSession() {
    try {
      const raw = global.localStorage.getItem(SESSION_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!parsed || !parsed.id) return null;
      const base = PROFILES.find(function (p) { return p.id === parsed.id; });
      if (!base) return null;
      return Object.assign(cloneProfile(base), {
        loggedInAt: parsed.loggedInAt || new Date().toISOString(),
      });
    } catch (_) {
      return null;
    }
  }

  function saveSessionForProfile(profile) {
    const session = Object.assign(cloneProfile(profile), {
      loggedInAt: new Date().toISOString(),
    });
    try {
      global.localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    } catch (err) {
      console.error('[RegulacaoAuth] Erro ao salvar sessão simulada:', err);
    }
    return session;
  }

  function loginAsProfile(profileId) {
    const profile = PROFILES.find(function (p) { return p.id === profileId; });
    if (!profile) return null;
    return saveSessionForProfile(profile);
  }

  function loginWithCredentials(email, password) {
    const normalizedEmail = String(email || '').trim().toLowerCase();
    const rawPass = String(password || '');
    if (!normalizedEmail || !rawPass) {
      return { ok: false, error: 'Informe e-mail institucional e senha de teste.' };
    }
    const profile = PROFILES.find(function (p) {
      return p.email.toLowerCase() === normalizedEmail && p.password === rawPass;
    });
    if (!profile) {
      return { ok: false, error: 'Credenciais inválidas. Utilize um dos perfis de teste listados ao lado.' };
    }
    return { ok: true, session: saveSessionForProfile(profile) };
  }

  function logout(reason) {
    try {
      global.localStorage.removeItem(SESSION_KEY);
    } catch (_) {
      // Ignora erro de acesso ao localStorage
    }
    const target = reason ? 'index.html?reason=' + encodeURIComponent(reason) : 'index.html';
    global.location.replace(target);
  }

  function hasPermission(permKey, sessionOverride) {
    const session = sessionOverride || getSession();
    if (!session || !session.permissions) return false;
    return Boolean(session.permissions[permKey]);
  }

  function requireAuth(options) {
    const opts = options || {};
    const session = getSession();
    if (!session) {
      global.location.replace('index.html?reason=auth_required');
      return null;
    }
    if (opts.requiredPermission && !hasPermission(opts.requiredPermission, session)) {
      global.location.replace('dashboard.html?notice=acesso_restrito');
      return null;
    }
    return session;
  }

  global.RegulacaoAuth = {
    SESSION_KEY: SESSION_KEY,
    getProfiles: getProfiles,
    getSession: getSession,
    loginAsProfile: loginAsProfile,
    loginWithCredentials: loginWithCredentials,
    logout: logout,
    hasPermission: hasPermission,
    requireAuth: requireAuth,
  };
})(window);
