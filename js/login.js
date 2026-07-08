(function () {
  sessionStorage.removeItem('dygital-role');

  var roles = {
    student: {
      label: 'Student',
      desc: 'Belajar, quiz, dan assignment',
      icon: '🎓',
      dashboard: 'dashboard.html'
    },
    instructor: {
      label: 'Instructor',
      desc: 'Kelola course & penilaian',
      icon: '👨‍🏫',
      dashboard: 'instructor-dashboard.html'
    },
    admin: {
      label: 'Admin',
      desc: 'Operasional LMS institusi',
      icon: '🛡️',
      dashboard: 'admin.html'
    },
    'super-admin': {
      label: 'Super Admin',
      desc: 'Akses penuh seluruh sistem',
      icon: '⚙️',
      dashboard: 'super-admin-dashboard.html'
    }
  };

  var stepRole = document.getElementById('login-step-role');
  var stepForm = document.getElementById('login-step-form');
  var backBtn = document.getElementById('login-back');
  var loginForm = document.getElementById('login-form');
  var roleBadge = document.getElementById('role-badge');
  var roleLabel = document.getElementById('role-label');
  var selectedRole = null;

  if (!stepRole || !stepForm) return;

  function showStep(step) {
    stepRole.classList.toggle('is-hidden', step !== 'role');
    stepForm.classList.toggle('is-hidden', step !== 'form');
  }

  function selectRole(roleKey) {
    var role = roles[roleKey];
    if (!role) return;

    selectedRole = roleKey;
    roleBadge.textContent = role.icon + ' ' + role.label;
    roleLabel.textContent = role.label;
    showStep('form');
  }

  document.querySelectorAll('.role-card').forEach(function (card) {
    card.addEventListener('click', function () {
      selectRole(card.getAttribute('data-role'));
    });
  });

  if (backBtn) {
    backBtn.addEventListener('click', function () {
      selectedRole = null;
      showStep('role');
    });
  }

  if (loginForm) {
    loginForm.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!selectedRole || !roles[selectedRole]) return;
      sessionStorage.setItem('dygital-role', selectedRole);
      window.location.href = roles[selectedRole].dashboard;
    });
  }

  showStep('role');
})();
