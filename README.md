# sms-mock — Dygital Learn HTML Mockup

Mockup LMS statis (24 halaman) — referensi desain untuk aplikasi Next.js di root repo.

## Local Preview

```bash
cd mock
python3 -m http.server 8080
# Buka http://localhost:8080
```

## GitHub Pages

Workflow deploy folder `mock/` ke:

**URL:** https://mana-digital.github.io/dygital-lms-mockup/

## Halaman

### Auth
- `index.html` — Login
- `register.html` — Registration
- `forgot-password.html` — Password reset

### Core LMS
- `dashboard.html` — Student dashboard (responsive)
- `my-courses.html`, `courses.html`, `course-detail.html`, `enroll.html`
- `lesson.html`, `quiz.html`, `assignment.html`, `grades.html`, `certificates.html`

### Community & Tools
- `calendar.html`, `messages.html`, `notifications.html`
- `forum.html`, `forum-topic.html`, `resources.html`, `search.html`

### Account & Admin
- `profile.html`, `settings.html`, `help.html`, `admin.html`

## Design System

- `css/lms-shared.css` — tokens, components, light/dark
- `css/mobile.css` — mobile shell, bottom nav, drawer
- `js/theme.js` — theme toggle
- `js/nav.js`, `js/nav-data.js` — sidebar navigation
- `js/mobile-shell.js` — activity bar + bottom nav
