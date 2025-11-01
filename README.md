# Joineazy Assignments — React + TypeScript + Tailwind

Role-based, responsive assignment dashboard with a double-verification submission flow. No backend, all data is simulated via localStorage.

- Student: See your assignments, open Drive link, confirm submission via modal + checkbox
- Admin: Create assignments, attach Drive link, assign students, track per-assignment progress and per-student status

## Features
- Role-based routing and data access (Student/Admin)
- Double-verification modal for student submissions
- Admin create/manage assignments with Drive link
- Progress bars:
  - Student: overall progress across their assignments
  - Admin: per-assignment progress (submitted/total) + per-student table
- Fully responsive (mobile → desktop)
- Clean component structure and hooks

## Getting started

PROJECT STRUCTURE:

src/
  App.tsx
  main.tsx
  types.ts
  index.css
  context/
    DataContext.tsx
  components/
    Navbar.tsx
    ProtectedRoute.tsx
    ProgressBar.tsx
    ConfirmModal.tsx
    StudentAssignmentCard.tsx
    AdminAssignmentCard.tsx
    AdminCreateAssignment.tsx
  pages/
    Login.tsx
    StudentDashboard.tsx
    AdminDashboard.tsx


LOCAL STORAGE KEYS:

je_users
je_assignments
je_current_user

Reset data anytime:

Open DevTools → Application → Local Storage → delete the keys above, then refresh