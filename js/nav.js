/**
 * Shared navigation and header - IQVIA / Chemist Warehouse themed
 * Call initNav(currentPageId) on DOMContentLoaded
 */
(function () {
  'use strict';

  const THEME_KEY = 'shopper-intel-theme';

  function getTheme() {
    try {
      var t = localStorage.getItem(THEME_KEY);
      return (t === 'iqvia' || t === 'chemistwarehouse') ? t : 'iqvia';
    } catch (e) { return 'iqvia'; }
  }

  function setTheme(theme) {
    try { localStorage.setItem(THEME_KEY, theme); } catch (e) {}
    document.documentElement.setAttribute('data-theme', theme);
  }

  const NAV_OVERVIEW = [
    { id: 'dashboard', href: 'index.html', label: 'Dashboard', icon: 'home' }
  ];

  const NAV_MODULES = [
    { id: 'gains-loss', href: 'gains-loss.html', label: 'Gains & Loss', icon: 'trending-up' },
    { id: 'cross-shop', href: 'cross-shop.html', label: 'Customer Cross Shop', icon: 'shopping-cart' },
    { id: 'segment-profiling', href: 'segment-profiling.html', label: 'Segment Profiling', icon: 'users' },
    { id: 'segment-builder', href: 'segment-builder.html', label: 'Segment Builder', icon: 'layers' },
    { id: 'trial-repeat', href: 'trial-repeat.html', label: 'Trial & Repeat', icon: 'repeat' },
    { id: 'repertoire', href: 'repertoire.html', label: 'Repertoire', icon: 'pie-chart' },
    { id: 'loyalty', href: 'loyalty.html', label: 'Loyalty', icon: 'heart' },
    { id: 'substitutability', href: 'substitutability.html', label: 'Product Substitutability', icon: 'arrow-left-right' }
  ];

  const TIME_PERIODS = [
    { value: '4w', label: 'Last 4 weeks' },
    { value: '12w', label: 'Last 12 weeks' },
    { value: '26w', label: 'Last 26 weeks' },
    { value: '52w', label: 'Last 52 weeks' }
  ];

  const CATEGORIES = [
    'All Categories',
    'Pain Relief',
    'Cold and Flu',
    'Vitamins',
    'Skincare',
    'Allergy',
    'Digestive Health'
  ];

  const GEOGRAPHY_AREA = [
    { value: '', label: 'All' },
    { value: 'metro', label: 'Metro' },
    { value: 'regional', label: 'Regional' }
  ];

  const GEOGRAPHY_STATE = [
    { value: '', label: 'All Australia' },
    { value: 'NSW', label: 'NSW' },
    { value: 'VIC', label: 'VIC' },
    { value: 'QLD', label: 'QLD' },
    { value: 'WA', label: 'WA' },
    { value: 'SA', label: 'SA' }
  ];

  function getIconSvg(name) {
    var icons = {
      'home': '<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>',
      'trending-up': '<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="23 6 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>',
      'shopping-cart': '<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>',
      'users': '<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
      'repeat': '<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg>',
      'pie-chart': '<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21.21 15.89A10 10 0 1 1 8 2.83"/><path d="M22 12A10 10 0 0 0 12 2v10z"/></svg>',
      'heart': '<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>',
      'arrow-left-right': '<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="17 11 21 15 17 19"/><line x1="3" y1="15" x2="21" y2="15"/><polyline points="7 13 3 9 7 5"/><line x1="21" y1="9" x2="3" y2="9"/></svg>',
      'layers': '<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/></svg>',
      'settings': '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
      'help': '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>'
    };
    return icons[name] || '';
  }

  function renderNavSection(items, currentPageId) {
    return items.map(function (m) {
      var isActive = m.id === currentPageId;
      var iconSvg = getIconSvg(m.icon);
      return '<a href="' + m.href + '" class="nav-item' + (isActive ? ' active' : '') + '" title="' + m.label + '">' + iconSvg + '<span class="nav-label">' + m.label + '</span></a>';
    }).join('');
  }

  function getIQVIALogo() {
    return '<svg viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      '<rect width="40" height="40" rx="6" fill="#00857C"/>' +
      '<text x="20" y="26" font-family="Arial,sans-serif" font-size="12" font-weight="bold" fill="white" text-anchor="middle">IQ</text>' +
      '</svg>';
  }

  function getChemistWarehouseLogo() {
    return '<svg viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      '<rect width="40" height="40" rx="6" fill="#E30019"/>' +
      '<text x="20" y="26" font-family="Arial,sans-serif" font-size="14" font-weight="bold" fill="#FFEE00" text-anchor="middle">CW</text>' +
      '</svg>';
  }

  function renderSidebar(currentPageId, theme) {
    theme = theme || getTheme();
    var overviewNav = renderNavSection(NAV_OVERVIEW, currentPageId);
    var modulesNav = renderNavSection(NAV_MODULES, currentPageId);
    var logo = theme === 'chemistwarehouse' ? getChemistWarehouseLogo() : getIQVIALogo();
    var brandName = theme === 'chemistwarehouse' ? 'Chemist Warehouse' : 'IQVIA';
    var insightText = theme === 'chemistwarehouse' ? '7M+ Chemist Warehouse shoppers' : '7M+ Australian shoppers';
    return '<aside class="app-sidebar" id="app-sidebar" role="navigation" aria-label="Main navigation">' +
      '<div class="sidebar-brand">' +
        '<div class="sidebar-logo" aria-hidden="true">' + logo + '</div>' +
        '<div class="sidebar-product"><span class="brand-name">' + brandName + '</span><span class="si-label">Shopper Intelligence</span></div>' +
      '</div>' +
      '<nav class="sidebar-nav">' +
        '<div class="nav-section">' +
          '<span class="nav-section-label">Overview</span>' +
          '<div class="nav-items">' + overviewNav + '</div>' +
        '</div>' +
        '<div class="nav-section">' +
          '<span class="nav-section-label">Shopper Intelligence</span>' +
          '<div class="nav-items">' + modulesNav + '</div>' +
        '</div>' +
      '</nav>' +
      '<div class="sidebar-footer">' +
        '<div class="sidebar-insight">' +
          '<div class="insight-icon" aria-hidden="true"></div>' +
          '<span class="insight-text">' + insightText + '</span>' +
        '</div>' +
        '<div class="sidebar-theme">' +
          '<label for="theme-select" class="sidebar-theme-label">Theme</label>' +
          '<select id="theme-select" aria-label="Select theme" class="sidebar-theme-select">' +
            '<option value="iqvia"' + (theme === 'iqvia' ? ' selected' : '') + '>IQVIA</option>' +
            '<option value="chemistwarehouse"' + (theme === 'chemistwarehouse' ? ' selected' : '') + '>Chemist Warehouse</option>' +
          '</select>' +
        '</div>' +
        '<div class="sidebar-user">' +
          '<div class="user-avatar" aria-hidden="true"></div>' +
          '<span class="user-name">Analyst</span>' +
          '<a href="#" class="nav-item nav-icon-only" title="Settings" aria-label="Settings">' + getIconSvg('settings') + '</a>' +
        '</div>' +
      '</div>' +
    '</aside>';
  }

  function renderHeader(theme) {
    theme = theme || getTheme();
    const timeOptions = TIME_PERIODS.map(t => `<option value="${t.value}">${t.label}</option>`).join('');
    const categoryOptions = CATEGORIES.map(c => `<option value="${c}">${c}</option>`).join('');
    const areaOptions = GEOGRAPHY_AREA.map(a => `<option value="${a.value}">${a.label}</option>`).join('');
    const stateOptions = GEOGRAPHY_STATE.map(s => `<option value="${s.value}">${s.label}</option>`).join('');
    var cohortOptions = '<option value="">All Shoppers</option>';
    if (typeof window.COHORTS !== 'undefined') {
      (window.COHORTS.behavioural || []).forEach(function (c) {
        cohortOptions += '<option value="' + c.id + '">' + c.label + '</option>';
      });
      (window.COHORTS.demographic || []).forEach(function (c) {
        cohortOptions += '<option value="' + c.id + '">' + c.label + '</option>';
      });
    }
    var bannerTitle = theme === 'chemistwarehouse' ? 'Chemist Warehouse Shopper Intelligence' : 'IQVIA Shopper Intelligence';
    return `
      <header class="app-header" id="app-header">
        <div class="app-title-banner" role="banner">
          <h1 class="app-title-banner-text">${bannerTitle}</h1>
        </div>
        <div class="app-header-row">
          <button class="menu-toggle" id="menu-toggle" aria-label="Toggle menu">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="18" x2="20" y2="18"/></svg>
          </button>
          <div class="app-filters">
          <select id="filter-cohort" aria-label="Cohort / Segment" title="Filter by demographics or purchasing behaviour">
            ${cohortOptions}
          </select>
          <select id="filter-time" aria-label="Time period">
            ${timeOptions}
          </select>
          <select id="filter-category" aria-label="Category">
            ${categoryOptions}
          </select>
          <select id="filter-geography-area" aria-label="Metro / Regional" title="Metro or Regional—overlaid with state">
            ${areaOptions}
          </select>
          <select id="filter-geography-state" aria-label="State" title="State—combine with Metro/Regional for cross-section">
            ${stateOptions}
          </select>
          <span class="filter-hint" title="Filters apply across all modules">Filter by cohort, period, category & geography (metro/regional × state)</span>
          </div>
        </div>
      </header>
    `;
  }

  window.initNav = function (currentPageId) {
    currentPageId = currentPageId || 'dashboard';
    var theme = getTheme();
    setTheme(theme);
    const sidebarPlaceholder = document.getElementById('nav-sidebar-placeholder');
    const header = document.getElementById('nav-header-placeholder');
    if (sidebarPlaceholder) {
      sidebarPlaceholder.innerHTML = renderSidebar(currentPageId, theme);
    }
    if (header) {
      header.innerHTML = renderHeader(theme);
    }
    // Theme change handler
    document.getElementById('theme-select')?.addEventListener('change', function (e) {
      setTheme(e.target.value);
      initNav(currentPageId);
    });
    // Filter change handlers - dispatch event for pages to re-render
    document.addEventListener('change', function (e) {
      if (e.target.matches('#filter-time, #filter-category, #filter-geography-area, #filter-geography-state, #filter-cohort')) {
        window.dispatchEvent(new CustomEvent('filtersChanged', {
          detail: window.getFilters()
        }));
      }
    });

    // Helper: read current filter values from DOM
    window.getFilters = function () {
      return {
        cohort: document.getElementById('filter-cohort')?.value || '',
        time: document.getElementById('filter-time')?.value || '12w',
        category: document.getElementById('filter-category')?.value || 'All Categories',
        geographyArea: document.getElementById('filter-geography-area')?.value || '',
        geographyState: document.getElementById('filter-geography-state')?.value || ''
      };
    };

    // Mobile menu toggle
    const sidebar = document.getElementById('app-sidebar');
    document.getElementById('menu-toggle')?.addEventListener('click', function () {
      sidebar?.classList.toggle('open');
    });
    // Close sidebar when clicking a nav link (mobile)
    document.getElementById('app-sidebar')?.querySelectorAll('.nav-item[href]').forEach(function (link) {
      link.addEventListener('click', function () {
        sidebar?.classList.remove('open');
      });
    });
  };
})();
