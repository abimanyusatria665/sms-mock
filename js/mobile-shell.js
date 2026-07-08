(function () {
  if (!document.querySelector('.app-shell')) return;

  var Nav = window.DygitalNav;
  if (!Nav) return;

  var mobileQuery = window.matchMedia('(max-width: 768px)');
  var sidebar = document.getElementById('lms-sidebar');
  var activePage = (sidebar && sidebar.getAttribute('data-page')) || 'dashboard';
  var noBottomNav = document.body.classList.contains('no-bottom-nav');

  var overlay, drawer, activityBar, bottomNav, fabWrap, sheetOverlay, sheet;
  var mounted = false;

  function getPageTitle() {
    var el = document.querySelector('.topbar-breadcrumb .current');
    if (el) return el.textContent.trim();
    var h1 = document.querySelector('.page-header h1');
    if (h1) return h1.textContent.trim();
    return document.title.split('—')[0].trim();
  }

  function buildDrawerNav() {
    var html = '';
    Nav.navItems.forEach(function (group) {
      html += '<div class="drawer-section-label">' + group.section + '</div>';
      group.items.forEach(function (item) {
        var cls = 'drawer-nav-item' + (Nav.isItemActive(item.id, activePage) ? ' active' : '');
        html += '<a href="' + item.href + '" class="' + cls + '">' + Nav.icon(item.icon) + '<span>' + item.label + '</span></a>';
      });
    });
    return html;
  }

  function buildBottomNav() {
    var activeTab = Nav.getBottomTab(activePage);
    var html = '';
    Nav.bottomTabs.forEach(function (tab) {
      var cls = 'bottom-nav-item' + (tab.id === activeTab ? ' active' : '');
      html += '<a href="' + tab.href + '" class="' + cls + '">' + Nav.icon(tab.icon) + '<span>' + tab.label + '</span></a>';
    });
    return html;
  }

  function closeDrawer() {
    document.body.classList.remove('drawer-open');
    if (overlay) overlay.setAttribute('aria-hidden', 'true');
  }

  function openDrawer() {
    document.body.classList.add('drawer-open');
    if (overlay) overlay.setAttribute('aria-hidden', 'false');
  }

  function mountShell() {
    if (mounted) return;
    mounted = true;

    overlay = document.createElement('div');
    overlay.className = 'mobile-overlay';
    overlay.setAttribute('aria-hidden', 'true');
    overlay.addEventListener('click', closeDrawer);

    drawer = document.createElement('aside');
    drawer.className = 'mobile-drawer';
    drawer.innerHTML =
      '<div class="mobile-drawer-header">' +
        '<a href="dashboard.html" class="mobile-drawer-logo"><div class="sidebar-logo-icon">S</div><span>Dygital Learn</span></a>' +
        '<button type="button" class="mobile-drawer-close" aria-label="Close menu">&times;</button>' +
      '</div>' +
      '<nav class="mobile-drawer-nav">' + buildDrawerNav() + '</nav>' +
      '<div class="mobile-drawer-footer">' +
        '<div class="sidebar-theme-row"><span>Appearance</span><button type="button" class="theme-toggle" data-theme-toggle aria-label="Toggle theme"></button></div>' +
        '<div class="sidebar-user" style="border:none;padding:12px 0 0">' +
          '<div class="sidebar-user-avatar">AR</div>' +
          '<div class="sidebar-user-info"><div class="sidebar-user-name">Ahmad Rizki</div><div class="sidebar-user-role">Full-Stack Cohort 2026</div></div>' +
        '</div>' +
      '</div>';

    var isDashboard = activePage === 'dashboard';
    var centerHtml = isDashboard
      ? '<a href="dashboard.html" class="mobile-activity-logo"><div class="sidebar-logo-icon">S</div><span>Dygital</span></a>'
      : '<h1 class="mobile-activity-title">' + getPageTitle() + '</h1>';

    activityBar = document.createElement('header');
    activityBar.className = 'mobile-activity-bar';
    activityBar.innerHTML =
      '<button type="button" class="mobile-menu-btn" aria-label="Open menu">' + Nav.icon('grid') + '</button>' +
      centerHtml +
      '<div class="mobile-activity-actions">' +
        '<a href="notifications.html" class="mobile-action-btn" aria-label="Notifikasi">' + Nav.icon('bell') + '<span class="notif-badge">3</span></a>' +
        '<a href="profile.html" class="mobile-action-btn mobile-avatar-btn" aria-label="Profil"><div class="mobile-avatar">AR</div></a>' +
      '</div>';

    bottomNav = document.createElement('nav');
    bottomNav.className = 'mobile-bottom-nav';
    bottomNav.setAttribute('aria-label', 'Main navigation');
    bottomNav.innerHTML = buildBottomNav();

    document.body.appendChild(overlay);
    document.body.appendChild(drawer);
    if (!noBottomNav) document.body.appendChild(bottomNav);

    var mainContent = document.querySelector('.main-content');
    if (mainContent) mainContent.insertBefore(activityBar, mainContent.firstChild);

    activityBar.querySelector('.mobile-menu-btn').addEventListener('click', openDrawer);
    drawer.querySelector('.mobile-drawer-close').addEventListener('click', closeDrawer);

    if (window.DygitalTheme) window.DygitalTheme.refresh();

    if (activePage === 'lesson') initLessonMobile();
    if (activePage === 'messages') initMessagesMobile();
  }

  function unmountShell() {
    if (!mounted) return;
    mounted = false;
    closeDrawer();
    document.body.classList.remove('sheet-open', 'msg-thread-open');

    [activityBar, bottomNav, overlay, drawer, fabWrap, sheetOverlay, sheet].forEach(function (el) {
      if (el && el.parentNode) el.parentNode.removeChild(el);
    });

    activityBar = drawer = overlay = bottomNav = fabWrap = sheetOverlay = sheet = null;
  }

  function syncShell() {
    if (mobileQuery.matches) mountShell();
    else unmountShell();
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeDrawer();
  });

  window.DygitalMobile = {
    openDrawer: openDrawer,
    closeDrawer: closeDrawer,
    syncDrawer: function () {
      var nav = drawer && drawer.querySelector('.mobile-drawer-nav');
      if (nav) nav.innerHTML = buildDrawerNav();
    }
  };

  if (mobileQuery.addEventListener) mobileQuery.addEventListener('change', syncShell);
  else mobileQuery.addListener(syncShell);

  syncShell();

  function initLessonMobile() {
    var moduleNav = document.querySelector('.module-nav');
    var notesPanel = document.querySelector('.notes-panel');
    if (!moduleNav || !notesPanel) return;

    moduleNav.id = 'lesson-module-nav';
    notesPanel.id = 'lesson-notes-panel';
    moduleNav.classList.add('mobile-sheet-content');
    notesPanel.classList.add('mobile-sheet-content');

    fabWrap = document.createElement('div');
    fabWrap.className = 'mobile-fab-group';
    fabWrap.innerHTML =
      '<button type="button" class="mobile-fab" data-sheet="lesson-module-nav">☰ Modules</button>' +
      '<button type="button" class="mobile-fab" data-sheet="lesson-notes-panel">📝 Notes</button>';
    document.body.appendChild(fabWrap);

    sheetOverlay = document.createElement('div');
    sheetOverlay.className = 'mobile-sheet-overlay';
    document.body.appendChild(sheetOverlay);

    sheet = document.createElement('div');
    sheet.className = 'mobile-bottom-sheet';
    sheet.innerHTML = '<div class="mobile-sheet-handle"></div><div class="mobile-sheet-body"></div>';
    document.body.appendChild(sheet);

    var sheetBody = sheet.querySelector('.mobile-sheet-body');

    function openSheet(id) {
      var source = document.getElementById(id);
      if (!source) return;
      sheetBody.innerHTML = '';
      sheetBody.appendChild(source);
      source.style.display = 'block';
      document.body.classList.add('sheet-open');
    }

    function closeSheet() {
      document.body.classList.remove('sheet-open');
      ['lesson-module-nav', 'lesson-notes-panel'].forEach(function (id) {
        var el = document.getElementById(id);
        if (!el) return;
        var layout = document.querySelector('.lesson-layout');
        if (layout) {
          if (id === 'lesson-module-nav') layout.insertBefore(el, layout.firstChild);
          else layout.appendChild(el);
        }
        el.style.display = '';
      });
      sheetBody.innerHTML = '';
    }

    fabWrap.querySelectorAll('[data-sheet]').forEach(function (btn) {
      btn.addEventListener('click', function () { openSheet(btn.getAttribute('data-sheet')); });
    });
    sheetOverlay.addEventListener('click', closeSheet);
    sheet.querySelector('.mobile-sheet-handle').addEventListener('click', closeSheet);
  }

  function initMessagesMobile() {
    var layout = document.querySelector('.msg-layout');
    var thread = document.querySelector('.msg-thread');
    if (!layout || !thread) return;

    thread.id = 'msg-thread-panel';
    thread.classList.add('mobile-msg-thread');

    var backBtn = document.createElement('button');
    backBtn.type = 'button';
    backBtn.className = 'mobile-msg-back';
    backBtn.innerHTML = '← Inbox';
    backBtn.addEventListener('click', function () {
      document.body.classList.remove('msg-thread-open');
    });
    thread.querySelector('.msg-thread-header').insertBefore(backBtn, thread.querySelector('.msg-thread-header').firstChild);

    document.querySelectorAll('.msg-item').forEach(function (item) {
      item.addEventListener('click', function () {
        if (mobileQuery.matches) document.body.classList.add('msg-thread-open');
      });
    });
  }
})();
