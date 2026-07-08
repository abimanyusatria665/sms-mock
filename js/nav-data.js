window.DygitalNav = {
  icons: {
    grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
    book: '<path d="M4 19.5A2.5 2.5 0 016.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"/>',
    compass: '<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>',
    calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>',
    play: '<polygon points="5 3 19 12 5 21 5 3"/>',
    file: '<path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/>',
    help: '<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 015.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/>',
    chart: '<line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>',
    award: '<circle cx="12" cy="8" r="6"/><path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11"/>',
    chat: '<path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/>',
    mail: '<path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>',
    folder: '<path d="M22 19a2 2 0 01-2 2H4a2 2 0 01-2-2V5a2 2 0 012-2h5l2 3h9a2 2 0 012 2z"/>',
    user: '<path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    users: '<path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/>',
    bell: '<path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 01-3.46 0"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83 0 2 2 0 010-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"/>',
    life: '<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 015.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
    home: '<path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',
    tasks: '<path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"/>',
    tag: '<path d="M20.59 13.41l-7.17 7.17a2 2 0 01-2.83 0L2 12V2h10l8.59 8.59a2 2 0 010 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/>',
    clipboard: '<path d="M16 4h2a2 2 0 012 2v14a2 2 0 01-2 2H6a2 2 0 01-2-2V6a2 2 0 012-2h2"/><rect x="8" y="2" width="8" height="4" rx="1" ry="1"/>',
    logout: '<path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>'
  },

  roles: {
    student: {
      dashboard: 'dashboard.html',
      user: { name: 'Ahmad Rizki', avatar: 'AR', subtitle: 'Full-Stack Cohort 2026' },
      navItems: [
        { section: 'Menu', items: [
          { id: 'dashboard', href: 'dashboard.html', icon: 'grid', label: 'Dashboard' },
          { id: 'my-courses', href: 'my-courses.html', icon: 'book', label: 'My Courses' },
          { id: 'courses', href: 'courses.html', icon: 'compass', label: 'Course Catalog' },
          { id: 'calendar', href: 'calendar.html', icon: 'calendar', label: 'Calendar' }
        ]},
        { section: 'Academics', items: [
          { id: 'lesson', href: 'lesson.html', icon: 'play', label: 'Lessons' },
          { id: 'assignment', href: 'assignment.html', icon: 'file', label: 'Assignments' },
          { id: 'quiz', href: 'quizzes.html', icon: 'help', label: 'Quizzes' },
          { id: 'grades', href: 'grades.html', icon: 'chart', label: 'Grades' },
          { id: 'certificates', href: 'certificates.html', icon: 'award', label: 'Certificates' }
        ]},
        { section: 'Account', items: [
          { id: 'profile', href: 'profile.html', icon: 'user', label: 'Profile' },
          { id: 'notifications', href: 'notifications.html', icon: 'bell', label: 'Notifications' },
          { id: 'settings', href: 'settings.html', icon: 'settings', label: 'Settings' },
          { id: 'help', href: 'help.html', icon: 'life', label: 'Help & Support' }
        ]}
      ]
    },
    admin: {
      dashboard: 'admin.html',
      user: { name: 'Dewi Lestari', avatar: 'DL', subtitle: 'Institution Admin' },
      navItems: [
        { section: 'Admin', items: [
          { id: 'dashboard', href: 'admin.html', icon: 'grid', label: 'Dashboard' },
          { id: 'users', href: 'admin-users.html', icon: 'users', label: 'Users' },
          { id: 'courses', href: 'admin-courses.html', icon: 'book', label: 'Courses' },
          { id: 'enrollment', href: 'admin-enrollment.html', icon: 'clipboard', label: 'Enrollment' },
          { id: 'reports', href: 'admin-reports.html', icon: 'chart', label: 'Reports' },
          { id: 'certificates', href: 'admin-certificates.html', icon: 'award', label: 'Certificates' }
        ]}
      ]
    },
    instructor: {
      dashboard: 'instructor-dashboard.html',
      user: { name: 'Budi Santoso', avatar: 'BS', subtitle: 'Lead Instructor' },
      navItems: [
        { section: 'Instructor', items: [
          { id: 'dashboard', href: 'instructor-dashboard.html', icon: 'grid', label: 'Dashboard' },
          { id: 'courses', href: 'instructor-courses.html', icon: 'book', label: 'My Courses' },
          { id: 'content', href: 'instructor-content.html', icon: 'play', label: 'Content' },
          { id: 'quiz', href: 'instructor-quiz.html', icon: 'help', label: 'Quiz' },
          { id: 'assignment', href: 'instructor-assignments.html', icon: 'file', label: 'Assignment' },
          { id: 'progress', href: 'instructor-progress.html', icon: 'chart', label: 'Progress' },
          { id: 'grading', href: 'instructor-grading.html', icon: 'tasks', label: 'Grading' },
          { id: 'reports', href: 'instructor-reports.html', icon: 'chart', label: 'Reports' }
        ]}
      ]
    },
    'super-admin': {
      dashboard: 'super-admin-dashboard.html',
      user: { name: 'Rizky Pratama', avatar: 'RP', subtitle: 'System Administrator' },
      navItems: [
        { section: 'System', items: [
          { id: 'dashboard', href: 'super-admin-dashboard.html', icon: 'grid', label: 'Dashboard' },
          { id: 'users', href: 'super-admin-users.html', icon: 'users', label: 'Users' },
          { id: 'roles', href: 'super-admin-roles.html', icon: 'shield', label: 'Roles' },
          { id: 'courses', href: 'super-admin-courses.html', icon: 'book', label: 'Courses' },
          { id: 'categories', href: 'super-admin-categories.html', icon: 'tag', label: 'Categories' },
          { id: 'enrollment', href: 'super-admin-enrollment.html', icon: 'clipboard', label: 'Enrollment' },
          { id: 'certificates', href: 'super-admin-certificates.html', icon: 'award', label: 'Certificates' },
          { id: 'reports', href: 'super-admin-reports.html', icon: 'chart', label: 'Reports' },
          { id: 'notifications', href: 'super-admin-notifications.html', icon: 'bell', label: 'Notifications' },
          { id: 'settings', href: 'super-admin-settings.html', icon: 'settings', label: 'Settings' }
        ]}
      ]
    }
  },

  navItems: [],

  bottomTabs: [
    { id: 'home', href: 'dashboard.html', icon: 'home', label: 'Home', pages: ['dashboard', 'search'] },
    { id: 'learn', href: 'my-courses.html', icon: 'book', label: 'Learn', pages: ['my-courses', 'courses', 'course-detail', 'enroll', 'lesson'] },
    { id: 'calendar', href: 'calendar.html', icon: 'calendar', label: 'Calendar', pages: ['calendar'] },
    { id: 'tasks', href: 'assignment.html', icon: 'tasks', label: 'Tasks', pages: ['assignment', 'quiz', 'grades', 'certificates'] },
    { id: 'profile', href: 'profile.html', icon: 'user', label: 'Profile', pages: ['profile', 'settings', 'notifications', 'help', 'forum', 'forum-topic', 'messages', 'resources'] }
  ],

  icon: function (name) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">' + (this.icons[name] || '') + '</svg>';
  },

  getRoleConfig: function (role) {
    return this.roles[role] || this.roles.student;
  },

  isItemActive: function (itemId, activePage) {
    if (itemId === activePage) return true;
    if (activePage === 'forum-topic' && itemId === 'forum') return true;
    if (activePage === 'course-detail' && itemId === 'my-courses') return true;
    if (activePage === 'enroll' && itemId === 'courses') return true;
    if (activePage === 'search' && itemId === 'dashboard') return true;
    if (activePage === 'admin' && itemId === 'dashboard') return true;
    return false;
  },

  getBottomTab: function (activePage) {
    for (var i = 0; i < this.bottomTabs.length; i++) {
      if (this.bottomTabs[i].pages.indexOf(activePage) !== -1) return this.bottomTabs[i].id;
    }
    return 'home';
  }
};
