import { chromium } from 'playwright';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const OUT_DIR = path.join(ROOT, 'screenshots');
const BASE_URL = process.env.SCREENSHOT_BASE_URL || 'http://localhost:8080';

const PAGES_BY_ROLE = {
  auth: [
    'index.html',
    'register.html',
    'forgot-password.html'
  ],
  student: [
    'dashboard.html',
    'my-courses.html',
    'courses.html',
    'course-detail.html',
    'enroll.html',
    'calendar.html',
    'lesson.html',
    'assignment.html',
    'quizzes.html',
    'quiz.html',
    'quiz-review.html',
    'grades.html',
    'certificates.html',
    'profile.html',
    'notifications.html',
    'settings.html',
    'help.html',
    'search.html',
    'messages.html',
    'forum.html',
    'forum-topic.html',
    'resources.html'
  ],
  admin: [
    'admin.html',
    'admin-users.html',
    'admin-users-new.html',
    'admin-users-form.html',
    'admin-users-import.html',
    'admin-courses.html',
    'admin-courses-new.html',
    'admin-courses-form.html',
    'admin-enrollment.html',
    'admin-enrollment-form.html',
    'admin-reports.html',
    'admin-report-course.html',
    'admin-report-student.html',
    'admin-report-completion.html',
    'admin-report-quiz.html',
    'admin-report-assignment.html',
    'admin-certificates.html'
  ],
  instructor: [
    'instructor-dashboard.html',
    'instructor-courses.html',
    'instructor-courses-form.html',
    'instructor-content.html',
    'instructor-content-lesson.html',
    'instructor-quiz.html',
    'instructor-quiz-form.html',
    'instructor-quiz-question.html',
    'instructor-assignments.html',
    'instructor-assignments-form.html',
    'instructor-progress.html',
    'instructor-grading.html',
    'instructor-reports.html'
  ],
  'super-admin': [
    'super-admin-dashboard.html',
    'super-admin-users.html',
    'super-admin-roles.html',
    'super-admin-courses.html',
    'super-admin-categories.html',
    'super-admin-enrollment.html',
    'super-admin-certificates.html',
    'super-admin-reports.html',
    'super-admin-notifications.html',
    'super-admin-settings.html'
  ]
};

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

async function checkServer(url) {
  try {
    const res = await fetch(url);
    return res.ok;
  } catch {
    return false;
  }
}

async function screenshotPage(page, role, file) {
  const roleForSession = role === 'auth' ? null : role;
  const url = `${BASE_URL}/${file}`;

  if (roleForSession) {
    await page.addInitScript((r) => {
      sessionStorage.setItem('dygital-role', r);
    }, roleForSession);
  } else {
    await page.addInitScript(() => {
      sessionStorage.removeItem('dygital-role');
    });
  }

  await page.goto(url, { waitUntil: 'networkidle', timeout: 30000 });
  await page.waitForTimeout(600);

  const outRoleDir = path.join(OUT_DIR, role);
  ensureDir(outRoleDir);
  const outFile = path.join(outRoleDir, file.replace('.html', '.png'));

  await page.screenshot({
    path: outFile,
    fullPage: true
  });

  return outFile;
}

async function main() {
  if (!(await checkServer(BASE_URL))) {
    console.error(`Server tidak berjalan di ${BASE_URL}`);
    console.error('Jalankan: python -m http.server 8080');
    process.exit(1);
  }

  ensureDir(OUT_DIR);

  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 1
  });
  const page = await context.newPage();

  const results = { ok: [], fail: [] };
  let total = 0;

  for (const [role, files] of Object.entries(PAGES_BY_ROLE)) {
    console.log(`\n=== ${role.toUpperCase()} (${files.length} halaman) ===`);
    for (const file of files) {
      total++;
      try {
        await page.addInitScript(() => {});
        const out = await screenshotPage(page, role, file);
        results.ok.push({ role, file, out });
        console.log(`  ✓ ${file}`);
      } catch (err) {
        results.fail.push({ role, file, error: err.message });
        console.log(`  ✗ ${file} — ${err.message}`);
      }
    }
  }

  await browser.close();

  const manifest = {
    generatedAt: new Date().toISOString(),
    baseUrl: BASE_URL,
    viewport: '1440x900',
    total,
    success: results.ok.length,
    failed: results.fail.length,
    pages: results.ok.map((r) => ({
      role: r.role,
      file: r.file,
      screenshot: path.relative(ROOT, r.out).replace(/\\/g, '/')
    })),
    errors: results.fail
  };

  fs.writeFileSync(path.join(OUT_DIR, 'manifest.json'), JSON.stringify(manifest, null, 2));

  console.log(`\nSelesai: ${results.ok.length}/${total} screenshot`);
  console.log(`Output: ${OUT_DIR}`);
  if (results.fail.length) {
    console.log(`Gagal: ${results.fail.length}`);
    process.exit(1);
  }
}

main();
