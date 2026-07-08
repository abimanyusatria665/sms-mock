(function () {
  var card = document.getElementById('dash-continue-card');
  if (!card) return;

  var courses = [
    {
      icon: '⚛️',
      title: 'Understanding useEffect and Side Effects',
      sub: 'React Hooks · Modul 3.4',
      pct: 62,
      href: 'lesson.html'
    },
    {
      icon: '🟢',
      title: 'Building REST APIs with Express',
      sub: 'Node.js · Modul 2.1',
      pct: 35,
      href: 'course-detail.html'
    },
    {
      icon: '🐳',
      title: 'Docker Fundamentals',
      sub: 'DevOps · Modul 1.2',
      pct: 12,
      href: 'course-detail.html'
    }
  ];

  var current = 0;
  var dotsWrap = document.getElementById('dash-continue-dots');
  var dots = dotsWrap ? dotsWrap.querySelectorAll('.dash-dot') : [];

  function renderCourse(i) {
    var c = courses[i];
    document.getElementById('dash-continue-icon').textContent = c.icon;
    document.getElementById('dash-continue-title').textContent = c.title;
    document.getElementById('dash-continue-sub').textContent = c.sub;
    document.getElementById('dash-continue-pct').textContent = c.pct + '%';
    document.getElementById('dash-continue-bar').style.width = c.pct + '%';
    document.getElementById('dash-continue-btn').href = c.href;
    dots.forEach(function (dot, idx) {
      var active = idx === i;
      dot.classList.toggle('active', active);
      dot.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    current = i;
  }

  dots.forEach(function (dot) {
    dot.addEventListener('click', function () {
      renderCourse(parseInt(dot.getAttribute('data-index'), 10));
    });
  });

  var startX = 0;
  card.addEventListener('touchstart', function (e) {
    startX = e.touches[0].clientX;
  }, { passive: true });

  card.addEventListener('touchend', function (e) {
    var diff = e.changedTouches[0].clientX - startX;
    if (Math.abs(diff) < 40) return;
    if (diff < 0 && current < courses.length - 1) renderCourse(current + 1);
    if (diff > 0 && current > 0) renderCourse(current - 1);
  }, { passive: true });
})();
