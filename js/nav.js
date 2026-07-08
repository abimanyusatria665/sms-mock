(function () {
  var sidebar = document.getElementById('lms-sidebar');
  if (!sidebar || !window.DygitalNav) return;

  var Nav = window.DygitalNav;
  var active = sidebar.getAttribute('data-page') || 'dashboard';
  var role = sidebar.getAttribute('data-role') || sessionStorage.getItem('dygital-role') || 'student';
  var config = Nav.getRoleConfig(role);
  var user = config.user;

  var html = '<a href="' + config.dashboard + '" class="sidebar-logo"><div class="sidebar-logo-icon">S</div><span class="sidebar-logo-text">Dygital Learn</span></a><nav class="sidebar-nav">';

  config.navItems.forEach(function (group) {
    html += '<div class="nav-section-label">' + group.section + '</div>';
    group.items.forEach(function (item) {
      var cls = 'nav-item' + (Nav.isItemActive(item.id, active) ? ' active' : '');
      html += '<a href="' + item.href + '" class="' + cls + '">' + Nav.icon(item.icon) + item.label + '</a>';
    });
  });

  html += '</nav>';
  html += '<div class="sidebar-theme"><div class="sidebar-theme-row"><span>Appearance</span><button type="button" class="theme-toggle" data-theme-toggle aria-label="Toggle theme"></button></div></div>';
  html += '<a href="index.html" class="sidebar-logout">' + Nav.icon('logout') + 'Keluar</a>';
  html += '<div class="sidebar-user"><div class="sidebar-user-avatar">' + user.avatar + '</div><div class="sidebar-user-info"><div class="sidebar-user-name">' + user.name + '</div><div class="sidebar-user-role">' + user.subtitle + '</div></div></div>';

  sidebar.className = 'sidebar';
  sidebar.innerHTML = html;

  if (window.DygitalTheme) window.DygitalTheme.refresh();
  if (window.DygitalMobile) window.DygitalMobile.syncDrawer();
})();
