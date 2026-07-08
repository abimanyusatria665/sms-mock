# Dokumentasi MVP Custom LMS

## 1. Ringkasan Produk

Custom LMS adalah platform pembelajaran online untuk training internal
perusahaan, onboarding, lembaga pelatihan, akademi online, dan
sertifikasi sederhana.

Target MVP adalah LMS yang ringan, cepat dikembangkan, mudah digunakan,
dan siap dikembangkan ke tahap enterprise.

## 2. Tujuan MVP

-   Platform belajar berbasis course
-   Manajemen user, course, materi, quiz, assignment, dan laporan
-   Instructor dapat membuat materi dan melakukan evaluasi
-   Student dapat belajar, mengerjakan quiz, submit assignment, dan
    memperoleh sertifikat
-   Menjadi fondasi untuk fitur lanjutan (Live Class, SCORM, SSO, HRIS,
    Mobile App)

## 3. Target Pengguna

### Super Admin

Mengelola seluruh sistem.

### Admin

Mengelola operasional LMS.

### Instructor

Mengelola course, materi, quiz, assignment, dan grading.

### Student

Mengikuti course, mengerjakan quiz, assignment, dan mengunduh
sertifikat.

## 4. Role

  Role          Akses
  ------------- -------------------------------------------
  Super Admin   Full Access
  Admin         User, Course, Enrollment, Report
  Instructor    Course sendiri, Quiz, Assignment, Grading
  Student       Course yang diikuti

## 5. Modul MVP

### Authentication

-   Login / Logout
-   Forgot & Reset Password
-   JWT Authentication
-   Refresh Token
-   RBAC

### Dashboard

#### Admin

-   Total User
-   Total Course
-   Completion Rate
-   Recent Activity

#### Instructor

-   Total Course
-   Total Student
-   Pending Assignment
-   Quiz Summary

#### Student

-   Continue Learning
-   My Courses
-   Progress
-   Upcoming Quiz
-   Assignment Deadline
-   Certificate

### User Management

-   CRUD User
-   Assign Role
-   Import Excel/CSV
-   Reset Password
-   Active/Inactive
-   Search & Filter

### Course Management

-   CRUD Course
-   Category
-   Thumbnail
-   Description
-   Instructor
-   Difficulty
-   Duration
-   Status

### Course Content

-   Module & Lesson
-   Video Upload
-   YouTube
-   PDF
-   HTML/Text
-   Attachment
-   External Link

### Enrollment

-   Manual Enrollment
-   Self Enrollment
-   Enrollment Status

### Learning Experience

-   Continue Learning
-   Mark Complete
-   Progress Tracking

### Quiz

-   Multiple Choice
-   True/False
-   Passing Grade
-   Timer
-   Random Question
-   Attempt Limit
-   Auto Grading

### Assignment

-   Upload Submission
-   Due Date
-   Score
-   Feedback

### Certificate

-   PDF Certificate
-   Certificate Number
-   Download

### Reporting

-   Course Report
-   Student Report
-   Completion Report
-   Quiz Report
-   Assignment Report
-   Export Excel/PDF

### Notification

-   In-app
-   Email

## 6. Panel

### Super Admin

Dashboard, User, Role, Course, Category, Enrollment, Certificate,
Report, Notification, Settings

### Admin

Dashboard, User, Course, Enrollment, Report, Certificate

### Instructor

Dashboard, My Courses, Content, Quiz, Assignment, Progress, Grading,
Report

### Student

Dashboard, My Learning, Lesson, Quiz, Assignment, Certificate, Profile

## 7. Roadmap

1.  Core LMS
2.  Assessment
3.  Certificate & Reporting
4.  Enhancement

## 8. Future Development

-   Live Class
-   SCORM
-   H5P
-   Forum
-   Attendance
-   Learning Path
-   Gamification
-   Mobile App
-   AI Quiz Generator
-   AI Assistant
-   Multi Tenant
-   HRIS Integration
-   SSO
-   Moodle Import

## 9. Batasan MVP

Belum mencakup Multi-tenant, SCORM lanjutan, Live Streaming,
Marketplace, Payment Gateway, Mobile Native, Offline Learning,
Competency Framework, dan Advanced Analytics.
