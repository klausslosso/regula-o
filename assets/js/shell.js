/**
 * Regulação em Saúde — Prefeitura Municipal de Iguaba Grande
 * Shell compartilhado: Topbar fixa, Sidebar recolhível, Tema e Toasts.
 */
(function (global) {
  'use strict';

  const THEME_KEY = 'regulacao_igr_theme';
  const SIDEBAR_KEY = 'regulacao_igr_sidebar_collapsed';

  const NAV_ITEMS = [
    {
      id: 'dashboard',
      label: 'Painel Principal',
      href: 'dashboard.html',
      icon: '<svg class="app-nav-link__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/></svg>',
    },
    {
      id: 'novo-pedido',
      label: 'Novo Pedido',
      href: 'novo-pedido.html',
      permission: 'canCreateOrder',
      icon: '<svg class="app-nav-link__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="12" y1="18" x2="12" y2="12"/><line x1="9" y1="15" x2="15" y2="15"/></svg>',
    },
    {
      id: 'fila',
      label: 'Fila de Regulação',
      href: 'fila.html',
      showPendingBadge: true,
      icon: '<svg class="app-nav-link__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>',
    },
  ];

  function esc(str) {
    return global.RegulacaoMasks && global.RegulacaoMasks.escapeHtml
      ? global.RegulacaoMasks.escapeHtml(str)
      : String(str || '');
  }

  function getSavedTheme() {
    try {
      const saved = global.localStorage.getItem(THEME_KEY);
      if (saved === 'dark' || saved === 'light') return saved;
    } catch (_) {}
    return 'light';
  }

  function applyTheme(theme) {
    const normalized = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', normalized);
    try {
      global.localStorage.setItem(THEME_KEY, normalized);
    } catch (_) {}
    syncThemeButtons(normalized);
    return normalized;
  }

  function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    return applyTheme(current === 'dark' ? 'light' : 'dark');
  }

  function syncThemeButtons(theme) {
    const isDark = theme === 'dark';
    const buttons = document.querySelectorAll('[data-theme-toggle]');
    buttons.forEach(function (btn) {
      btn.setAttribute('aria-pressed', String(isDark));
      btn.setAttribute('title', isDark ? 'Alternar para tema claro' : 'Alternar para tema escuro');
      btn.innerHTML = isDark
        ? '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg><span class="app-topbar__btn-label">Claro</span>'
        : '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg><span class="app-topbar__btn-label">Escuro</span>';
    });
  }

  function isSidebarCollapsedSaved() {
    try {
      return global.localStorage.getItem(SIDEBAR_KEY) === '1';
    } catch (_) {
      return false;
    }
  }

  function toggleSidebar() {
    if (global.innerWidth <= 960) {
      document.body.classList.toggle('sidebar-open');
      return;
    }
    const collapsed = document.body.classList.toggle('sidebar-collapsed');
    try {
      global.localStorage.setItem(SIDEBAR_KEY, collapsed ? '1' : '0');
    } catch (_) {}
  }

  function closeMobileSidebar() {
    document.body.classList.remove('sidebar-open');
  }

  function updateNavCounters() {
    const badge = document.getElementById('nav-pending-badge');
    if (!badge || !global.RegulacaoStorage) return;
    const stats = global.RegulacaoStorage.getStats();
    const count = stats.pendentes;
    badge.textContent = String(count);
    badge.hidden = count <= 0;
  }

  function ensureToastContainer() {
    let container = document.getElementById('app-toast-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'app-toast-container';
      container.className = 'toast-container no-print';
      container.setAttribute('aria-live', 'polite');
      container.setAttribute('aria-atomic', 'false');
      document.body.appendChild(container);
    }
    return container;
  }

  function showToast(message, type) {
    const container = ensureToastContainer();
    const toast = document.createElement('div');
    const variant = type || 'info';
    toast.className = 'toast toast--' + variant;
    toast.setAttribute('role', 'status');
    toast.textContent = String(message || '');
    container.appendChild(toast);

    setTimeout(function () {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(8px)';
      toast.style.transition = 'opacity 180ms ease, transform 180ms ease';
      setTimeout(function () {
        if (toast.parentNode) toast.parentNode.removeChild(toast);
      }, 220);
    }, 3800);
  }

  function buildEmblemSvg() {
    return (
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M12 2L4 5v6.09c0 5.05 3.41 9.76 8 10.91 4.59-1.15 8-5.86 8-10.91V5l-8-3z"/>' +
      '<line x1="12" y1="8" x2="12" y2="16"/>' +
      '<line x1="8" y1="12" x2="16" y2="12"/>' +
      '</svg>'
    );
  }

  function init(options) {
    const opts = options || {};
    applyTheme(getSavedTheme());

    if (!global.RegulacaoAuth) {
      console.error('[RegulacaoShell] auth-sim.js não foi carregado.');
      return null;
    }

    const session = global.RegulacaoAuth.requireAuth({
      requiredPermission: opts.requiredPermission || null,
    });
    if (!session) return null;

    if (global.RegulacaoStorage) {
      global.RegulacaoStorage.ensureSeedData();
    }

    // Preserva conteúdo principal declarado na página
    let mainEl = document.getElementById('app-main-content');
    if (!mainEl) {
      mainEl = document.querySelector('main');
    }

    document.body.classList.add('has-app-shell');
    if (isSidebarCollapsedSaved() && global.innerWidth > 960) {
      document.body.classList.add('sidebar-collapsed');
    }

    const navHtml = NAV_ITEMS.filter(function (item) {
      if (item.permission && !global.RegulacaoAuth.hasPermission(item.permission, session)) {
        return false;
      }
      return true;
    }).map(function (item) {
      const isActive = item.id === opts.activePage;
      const badgeHtml = item.showPendingBadge
        ? '<span id="nav-pending-badge" class="app-nav-link__badge" hidden>0</span>'
        : '';
      return (
        '<a href="' + item.href + '" class="app-nav-link' + (isActive ? ' app-nav-link--active' : '') + '"' +
        (isActive ? ' aria-current="page"' : '') + ' title="' + esc(item.label) + '">' +
        item.icon +
        '<span class="app-nav-link__text">' + esc(item.label) + '</span>' +
        badgeHtml +
        '</a>'
      );
    }).join('');

    const topbar = document.createElement('header');
    topbar.className = 'app-topbar no-print';
    topbar.setAttribute('role', 'banner');
    topbar.innerHTML =
      '<div class="app-topbar__left">' +
      '  <button type="button" id="app-sidebar-toggle" class="app-sidebar-toggle" aria-label="Alternar menu lateral" title="Recolher ou expandir menu">' +
      '    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>' +
      '  </button>' +
      '  <a href="dashboard.html" class="app-topbar__brand">' +
      '    <span class="app-topbar__emblem">' + buildEmblemSvg() + '</span>' +
      '    <span class="app-topbar__brand-text">' +
      '      <span class="app-topbar__title">Regulação em Saúde &bull; Iguaba Grande</span>' +
      '      <span class="app-topbar__subtitle">Prefeitura Municipal &bull; Secretaria Municipal de Saúde</span>' +
      '    </span>' +
      '  </a>' +
      '</div>' +
      '<div class="app-topbar__right">' +
      '  <div class="app-session-chip" title="' + esc(session.name + ' — ' + session.roleLabel) + '">' +
      '    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>' +
      '    <span class="app-session-chip__name">' + esc(session.name) + '</span>' +
      '    <span class="role-badge ' + esc(session.badgeClass) + '">' + esc(session.roleShort) + '</span>' +
      '  </div>' +
      '  <button type="button" class="app-topbar__btn" data-theme-toggle aria-label="Alternar tema claro ou escuro"></button>' +
      '  <button type="button" id="app-topbar-logout" class="app-topbar__btn app-topbar__btn--logout" title="Encerrar sessão simulada">' +
      '    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>' +
      '    <span class="app-topbar__btn-label">Sair</span>' +
      '  </button>' +
      '</div>';

    const sidebar = document.createElement('aside');
    sidebar.className = 'app-sidebar no-print';
    sidebar.setAttribute('aria-label', 'Menu principal');
    sidebar.innerHTML =
      '<div class="app-sidebar__section-label">Navegação</div>' +
      '<nav class="app-sidebar__nav">' + navHtml + '</nav>' +
      '<div class="app-sidebar__footer">' +
      '  <div class="app-sidebar__user-card">' +
      '    <div class="app-sidebar__user-name">' + esc(session.name) + '</div>' +
      '    <div class="app-sidebar__user-dept">' + esc(session.roleLabel) + '</div>' +
      '    <div class="app-sidebar__user-dept" style="margin-top:0.2rem;opacity:0.85;">' + esc(session.department) + '</div>' +
      '  </div>' +
      '  <button type="button" id="app-sidebar-logout" class="app-sidebar__logout-btn" title="Sair do sistema">' +
      '    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>' +
      '    <span class="app-sidebar__logout-label">Sair da Sessão</span>' +
      '  </button>' +
      '</div>';

    const backdrop = document.createElement('div');
    backdrop.className = 'app-sidebar-backdrop no-print';
    backdrop.addEventListener('click', closeMobileSidebar);

    const footer = document.createElement('footer');
    footer.className = 'app-footer no-print';
    footer.innerHTML =
      '<span><strong>Prefeitura Municipal de Iguaba Grande</strong> &bull; Secretaria Municipal de Saúde</span>' +
      '<span>Piloto Front-End &bull; Simulação local (sem back-end) &bull; Base visual Kitsune</span>';

    document.body.insertBefore(topbar, document.body.firstChild);
    document.body.insertBefore(sidebar, topbar.nextSibling);
    document.body.insertBefore(backdrop, sidebar.nextSibling);
    document.body.appendChild(footer);

    if (mainEl) {
      mainEl.classList.add('app-main');
    }

    syncThemeButtons(getSavedTheme());
    updateNavCounters();

    const toggleBtn = document.getElementById('app-sidebar-toggle');
    if (toggleBtn) toggleBtn.addEventListener('click', toggleSidebar);

    const themeBtns = document.querySelectorAll('[data-theme-toggle]');
    themeBtns.forEach(function (btn) {
      btn.addEventListener('click', toggleTheme);
    });

    const handleLogout = function () {
      global.RegulacaoAuth.logout('logout');
    };
    const topLogout = document.getElementById('app-topbar-logout');
    const sideLogout = document.getElementById('app-sidebar-logout');
    if (topLogout) topLogout.addEventListener('click', handleLogout);
    if (sideLogout) sideLogout.addEventListener('click', handleLogout);

    // Fecha drawer mobile ao clicar em um link
    sidebar.querySelectorAll('.app-nav-link').forEach(function (link) {
      link.addEventListener('click', closeMobileSidebar);
    });

    document.body.classList.remove('auth-pending');
    return session;
  }

  // Aplica tema salvo imediatamente
  applyTheme(getSavedTheme());

  global.RegulacaoShell = {
    init: init,
    toggleTheme: toggleTheme,
    applyTheme: applyTheme,
    updateNavCounters: updateNavCounters,
    showToast: showToast,
  };
})(window);
