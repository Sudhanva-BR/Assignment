# Taskboard — Kanban Task Manager

A sleek, responsive kanban-style task manager where users can manage tasks across three stages — **Todo**, **In Progress**, and **Done** — with drag-and-drop, search, priority filtering, and a clean dark UI.

> **Live Demo:** _[Add deployment link here after deploying]_

![Taskboard](https://img.shields.io/badge/React-19-blue?logo=react) ![Vite](https://img.shields.io/badge/Vite-8-purple?logo=vite) ![Status](https://img.shields.io/badge/Status-Complete-brightgreen)

---

## ✨ Features

### Core
- **Login & Register** — Full authentication flow with validation, error handling, and session persistence
- **Create Tasks** — Add tasks with title, description, stage, and priority via a modal dialog
- **Update Tasks** — Edit any task's details or move it to a different stage
- **Delete Tasks** — Remove tasks with a confirmation dialog to prevent accidental deletion
- **Three Stages** — Kanban board with Todo, In Progress, and Done columns

### Enhanced UX
- **Drag & Drop** — Move tasks between columns by dragging cards (HTML5 Drag and Drop API)
- **Search** — Real-time search across task titles and descriptions
- **Priority Filter** — Filter tasks by High, Medium, or Low priority
- **Priority Sorting** — Tasks auto-sort within each column (High → Medium → Low)
- **Toast Notifications** — Feedback on every action (create, update, delete, move)
- **Delete Confirmation** — Prevents accidental task deletion with a confirmation dialog
- **Loading States** — Visual feedback during auth operations
- **Error Handling** — Inline error messages for validation failures and auth errors
- **Keyboard Support** — Press Escape to close modals
- **Password Visibility Toggle** — Show/hide password on auth forms
- **Responsive Design** — Works on desktop, tablet, and mobile devices

### Design
- **Dark Theme** — Professional dark UI with carefully curated color palette
- **Glassmorphic Modals** — Backdrop blur effects on overlays
- **Micro-Animations** — Smooth transitions, staggered card entrances, hover effects, shake on error
- **Custom Typography** — Syne for headings, DM Sans for body text
- **CSS Custom Properties** — Consistent design token system
- **Custom Scrollbar** — Styled scrollbar matching the dark theme

---

## 🛠️ Tech Stack

| Layer | Technology | Rationale |
|-------|-----------|-----------|
| Framework | React 19 | Modern features, component architecture |
| Build Tool | Vite 8 | Fastest development experience, optimized builds |
| Icons | Lucide React | Lightweight, tree-shakeable icon library |
| Styling | Vanilla CSS + Inline Styles | Zero CSS framework dependencies, full control |
| State | React Context API | Sufficient for app-scale state, no Redux overhead |
| Storage | localStorage | Client-side persistence, no backend dependency |
| Drag & Drop | HTML5 DnD API | Native browser API, zero extra dependencies |

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and npm

### Setup
```bash
# Clone the repository
git clone <your-repo-url>
cd task-manager

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be running at `http://localhost:5173/`

### Build for Production
```bash
npm run build
npm run preview
```

---

## 📐 Architecture

```
src/
├── main.jsx                 ← Entry point, provider wiring
├── App.jsx                  ← Auth guard, layout shell
├── index.css                ← Design system (tokens, animations, responsive)
├── context/
│   ├── AuthContext.jsx      ← Auth state (login, register, logout)
│   ├── TaskContext.jsx      ← Task CRUD operations + localStorage sync
│   └── ToastContext.jsx     ← Global notification system
└── components/
    ├── AuthPage.jsx         ← Login / Register form
    ├── Navbar.jsx           ← Top bar with user info + logout
    ├── Board.jsx            ← Kanban grid, search, filters, drag-and-drop zones
    ├── TaskCard.jsx         ← Individual task card (draggable)
    └── TaskModal.jsx        ← Create / Edit task dialog
```

---

## 🧠 Technical Decisions

1. **Frontend-Only Architecture**
   Chose a localStorage-based approach to keep the app self-contained and instantly deployable on any static hosting platform. No backend server, database, or API keys required.

2. **React Context over Redux**
   The app has two distinct state domains (auth and tasks). React Context + `useState` provides clean separation without the boilerplate of Redux. Each context is narrowly scoped — `TaskProvider` only wraps the authenticated view.

3. **HTML5 Drag and Drop over Libraries**
   Used the native HTML5 Drag and Drop API instead of `react-beautiful-dnd` or `dnd-kit` to avoid adding ~30KB+ of dependencies for a single feature. The implementation covers the key use case (moving tasks between columns) cleanly.

4. **Inline Styles + CSS Classes (Hybrid)**
   Component-specific styles use inline JS objects (co-located, no naming conflicts). Layout and responsive styles use CSS classes (media queries can't be expressed inline). This hybrid avoids CSS-in-JS library dependencies while keeping responsive design working.

5. **Per-User Task Isolation**
   Tasks are stored under `tm_tasks_{userId}` keys in localStorage, so multiple users on the same browser each see only their own tasks.

6. **Optimistic UI**
   All task operations (create, update, delete, drag-move) update the UI instantly without loading spinners, since localStorage operations are synchronous. This makes the app feel snappy.

---

## ⚖️ Assumptions

- **Single-device use:** localStorage doesn't sync across devices. This is acceptable for a prototype; a production app would use a backend API + database.
- **No concurrent users:** Since auth is client-side, there's no server-enforced session management. Multiple tabs work fine due to React state isolation.
- **Modern browser:** The app relies on CSS `backdrop-filter`, HTML5 Drag and Drop, and ES2020+ features. Tested on Chrome, Firefox, and Edge.
- **Passwords stored in plaintext in localStorage:** This is intentionally simplified for the prototype. A production app would use server-side hashing (bcrypt/argon2).

---

## 🔄 Tradeoffs

| Decision | Benefit | Cost |
|----------|---------|------|
| localStorage vs Backend API | Zero deployment complexity, instant operations | No cross-device sync, no real security |
| No routing library | Simpler bundle, fewer dependencies | Only two "pages" (auth vs board) managed by conditional render |
| Inline styles | Co-located, no class name conflicts, easy to read | Can't use pseudo-selectors or media queries (mitigated by CSS classes) |
| No external DnD library | Smaller bundle, no dependency risk | Less polished touch support on mobile (works with mouse/trackpad) |
| `Date.now()` for IDs | Simple, fast | Theoretically non-unique under extreme concurrency (irrelevant for single-user) |

---

## 📦 Deployment

### Vercel (Recommended)
1. Push the project to GitHub
2. Go to [vercel.com](https://vercel.com) → Import the repository
3. Vite is auto-detected — no configuration needed
4. Click Deploy

### Netlify
1. Push the project to GitHub
2. Go to [netlify.com](https://netlify.com) → Add new site → Import from Git
3. Build command: `npm run build`
4. Publish directory: `dist`
5. Click Deploy

---

## 📝 License

MIT
