/**
 * GotPOS Pure Tailwind UI Core (Two-Column Sidebar + Interactive Modules)
 * Zero Bootstrap, zero external tracking/CDN dependencies.
 */
(function () {
  const html = document.documentElement;

  // 1. Dark / Light Theme
  const savedTheme = localStorage.getItem('gotpos_theme') || 'light';
  if (savedTheme === 'dark') html.classList.add('dark');

  function updateThemeIcons() {
    const isDark = html.classList.contains('dark');
    document.querySelectorAll('[data-theme-icon="sun"]').forEach(el => el.classList.toggle('hidden', !isDark));
    document.querySelectorAll('[data-theme-icon="moon"]').forEach(el => el.classList.toggle('hidden', isDark));
  }

  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-toggle-theme]')) {
      html.classList.toggle('dark');
      const mode = html.classList.contains('dark') ? 'dark' : 'light';
      localStorage.setItem('gotpos_theme', mode);
      updateThemeIcons();
      window.dispatchEvent(new CustomEvent('gotpos:theme', { detail: { mode } }));
    }
  });

  // 2. Branch Switcher
  const branchMeta = {
    'Main Branch': { icon: 'ri-store-2-line', badge: 'Main Branch' },
    'Branch 2': { icon: 'ri-store-3-line', badge: 'Branch 2' },
    'Head Office': { icon: 'ri-home-4-line', badge: 'Head Office' }
  };

  function applyBranch(name) {
    const info = branchMeta[name] || branchMeta['Main Branch'];
    localStorage.setItem('gotpos_branch', name);
    document.querySelectorAll('[data-branch-label]').forEach(el => { el.textContent = info.badge; });
    document.querySelectorAll('[data-branch-icon]').forEach(el => { el.className = `${info.icon} text-primary text-base`; });
    document.querySelectorAll('[data-branch-option]').forEach(btn => {
      const active = btn.getAttribute('data-branch-option') === name;
      btn.classList.toggle('bg-blue-50', active);
      btn.classList.toggle('text-primary', active);
      btn.classList.toggle('dark:bg-blue-950/50', active);
    });
  }

  document.addEventListener('click', (e) => {
    const opt = e.target.closest('[data-branch-option]');
    if (opt) {
      e.preventDefault();
      applyBranch(opt.getAttribute('data-branch-option'));
      closeAllDropdowns();
    }
  });

  // 3. Dropdowns
  function closeAllDropdowns(except = null) {
    document.querySelectorAll('[data-dropdown-menu]').forEach(menu => {
      if (menu !== except) menu.classList.add('hidden');
    });
  }

  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-dropdown-trigger]');
    if (trigger) {
      e.stopPropagation();
      const menu = trigger.closest('[data-dropdown]')?.querySelector('[data-dropdown-menu]');
      if (!menu) return;
      const isHidden = menu.classList.contains('hidden');
      closeAllDropdowns(menu);
      menu.classList.toggle('hidden', !isHidden);
      return;
    }
    if (!e.target.closest('[data-dropdown-menu]')) closeAllDropdowns();
  });

  // 4. Two-Column Sidebar (Mobile drawer + Desktop collapse + Rail switching + Accordions)
  function setSidebarMobile(open) {
    const sidebar = document.getElementById('app-sidebar');
    const backdrop = document.getElementById('sidebar-backdrop');
    if (!sidebar) return;
    sidebar.classList.toggle('-translate-x-full', !open);
    backdrop?.classList.toggle('hidden', !open);
  }

  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-sidebar-toggle]')) {
      const sidebar = document.getElementById('app-sidebar');
      const panel = document.getElementById('sidebar-panel');
      const main = document.getElementById('app-main');
      if (!sidebar) return;
      if (window.innerWidth < 1024) {
        setSidebarMobile(sidebar.classList.contains('-translate-x-full'));
      } else {
        const collapsed = panel?.classList.toggle('lg:hidden');
        main?.classList.toggle('lg:pl-76', !collapsed);
        main?.classList.toggle('lg:pl-16', collapsed);
      }
    }
    if (e.target.closest('#sidebar-backdrop') || e.target.closest('[data-sidebar-close]')) {
      setSidebarMobile(false);
    }

    // Rail tab switching
    const railBtn = e.target.closest('[data-rail-tab]');
    if (railBtn) {
      const target = railBtn.getAttribute('data-rail-tab');
      document.querySelectorAll('[data-rail-tab]').forEach(b => {
        const active = b === railBtn;
        b.classList.toggle('bg-blue-50', active);
        b.classList.toggle('text-primary', active);
        b.classList.toggle('shadow-xs', active);
        b.classList.toggle('dark:bg-blue-950/50', active);
        b.classList.toggle('text-slate-500', !active);
      });
      document.querySelectorAll('[data-rail-section]').forEach(sec => {
        sec.classList.toggle('hidden', sec.getAttribute('data-rail-section') !== target);
      });
      // Ensure panel is visible if collapsed on desktop
      const panel = document.getElementById('sidebar-panel');
      const main = document.getElementById('app-main');
      if (panel?.classList.contains('lg:hidden')) {
        panel.classList.remove('lg:hidden');
        main?.classList.add('lg:pl-76');
        main?.classList.remove('lg:pl-16');
      }
    }

    // Accordion submenu toggle
    const accBtn = e.target.closest('[data-acc-btn]');
    if (accBtn) {
      const menu = accBtn.parentElement?.querySelector('[data-acc-menu]');
      const chev = accBtn.querySelector('[data-acc-chevron]');
      menu?.classList.toggle('hidden');
      chev?.classList.toggle('rotate-180');
    }
  });

  // 5. Modals & Fullscreen
  document.addEventListener('click', (e) => {
    const openBtn = e.target.closest('[data-modal-open]');
    if (openBtn) {
      const target = document.getElementById(openBtn.getAttribute('data-modal-open'));
      target?.classList.remove('hidden');
      target?.classList.add('flex');
    }
    const closeBtn = e.target.closest('[data-modal-close]');
    if (closeBtn) {
      const modal = closeBtn.closest('[data-modal]');
      modal?.classList.add('hidden');
      modal?.classList.remove('flex');
    }
    if (e.target.hasAttribute('data-modal')) {
      e.target.classList.add('hidden');
      e.target.classList.remove('flex');
    }
    if (e.target.closest('[data-toggle-fullscreen]')) {
      if (!document.fullscreenElement) document.documentElement.requestFullscreen?.().catch(() => {});
      else document.exitFullscreen?.().catch(() => {});
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeAllDropdowns();
      document.querySelectorAll('[data-modal]').forEach(m => { m.classList.add('hidden'); m.classList.remove('flex'); });
    }
  });

  // 6. Init active nav link & auto-open matching rail/accordion
  document.addEventListener('DOMContentLoaded', () => {
    updateThemeIcons();
    applyBranch(localStorage.getItem('gotpos_branch') || 'Main Branch');
    const current = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('[data-nav-link]').forEach(a => {
      if (a.getAttribute('href') === current) {
        a.classList.add('bg-blue-50', 'text-primary', 'font-semibold', 'dark:bg-blue-950/50');
        a.classList.remove('text-slate-600', 'dark:text-slate-300');
        const acc = a.closest('[data-acc-menu]');
        if (acc) {
          acc.classList.remove('hidden');
          acc.parentElement?.querySelector('[data-acc-chevron]')?.classList.add('rotate-180');
        }
        const sec = a.closest('[data-rail-section]');
        if (sec) {
          const tab = sec.getAttribute('data-rail-section');
          document.querySelector(`[data-rail-tab="${tab}"]`)?.click();
        }
      }
    });
  });
})();
