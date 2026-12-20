<div align="center">

# 🎓 Campus Flow

**A student productivity platform to organize courses, manage tasks, and never miss a deadline.**

[**Live Demo**](https://campus-flow-lovat-nine.vercel.app/) · [**Live API**](https://campus-flow-api.campus-flow.workers.dev) 

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router-7-CA4245?logo=reactrouter&logoColor=white)
![Axios](https://img.shields.io/badge/Axios-REST-5A29E4?logo=axios&logoColor=white)
![Cloudflare Workers](https://img.shields.io/badge/Cloudflare_Workers-D1-F38020?logo=cloudflare&logoColor=white)
![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-000000?logo=vercel&logoColor=white)

</div>

<!--
Screenshots: add images to docs/screenshots/ and uncomment this block.

## Screenshots

| Dashboard | Tasks board |
|---|---|
| ![Dashboard](docs/screenshots/dashboard.png) | ![Tasks](docs/screenshots/tasks.png) |
-->

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [React Concepts Demonstrated](#react-concepts-demonstrated)
- [Architecture](#architecture)
- [Getting Started](#getting-started)
- [API Reference](#api-reference)
- [Deployment](#deployment)
- [Project Structure](#project-structure)
- [Team](#team)

## Overview

Campus Flow gives university students one place to track their courses and academic tasks. A dashboard summarizes progress and upcoming deadlines, a Kanban-style board makes it easy to move work from *To Do* to *Completed*, and search, filters, and sorting keep long task lists manageable.

Built as a team project (5 members) to demonstrate modern React: hooks, Context API, client-side routing, REST API integration, and reusable components. The app is live, with a real backend (Cloudflare Workers + D1), so your changes are saved.

## Features

**Dashboard**
- Total courses and tasks at a glance
- Task statistics by status (To Do / In Progress / Completed)
- Upcoming deadlines, recently updated tasks, and a weekly overview

**Courses**
- Create, edit, and delete courses (name, code, instructor, description)
- Course details page listing all tasks of that course
- Deleting a course also removes its tasks, so data stays consistent

**Tasks**
- Create, edit, and delete tasks (title, description, course, due date, priority, status)
- Kanban board with **drag & drop** between status columns, or change status from a dropdown
- Task details page
- **Search** by title, **filter** by status / priority / course, **sort** by due date or priority, all combinable

**Profile & Settings**
- View and edit profile information
- Light / dark theme that **persists across sessions** (stored with the profile)

**Quality of life**
- Loading, error, and success states for every API operation
- UI updates instantly after each operation, with no page refresh
- Reusable confirmation modal for destructive actions
- Custom 404 page

## Tech Stack

| Area | Technology |
|---|---|
| UI | React 19, JavaScript, CSS Modules, CSS variables for theming |
| Routing | React Router 7 (nested layout, dynamic routes) |
| State | React Hooks + Context API |
| HTTP | Axios (GET, POST, PATCH, DELETE) |
| Build tool | Vite |
| Local API | json-server |
| Production API | Cloudflare Workers + D1 (SQLite) |
| Hosting | Vercel (frontend), Cloudflare (API) |

## React Concepts Demonstrated

- **Hooks:** `useState`, `useEffect`, `useRef`, `useContext`
- **Context API:** a single `AppContext` owns courses, tasks, profile, theme, and all API functions (`addItem`, `updateItem`, `removeItem`, `updateProfile`)
- **Routing:** `/`, `/courses`, `/courses/:id`, `/tasks`, `/tasks/:id`, `/profile`, and a catch-all Not Found route
- **Portals:** `createPortal` renders the confirmation modal and the task form into `document.body`
- **Refs:** `useRef` auto-focuses the first input when a form or modal opens
- **Reusable components:** `ConfirmModal`, `Badge`, `Loader`, `ErrorMessage`, `EmptyState`

## Architecture

```text
## Architecture

React app (Vercel)
        │
        │  Axios (REST / JSON)
        ▼
Cloudflare Worker
        │
        ▼
D1 database (SQLite)
```
Local development: the same app talks to json-server on http://localhost:3000 instead of the Worker.

The Worker exposes the same routes and JSON shapes as json-server, so the frontend runs unchanged against either backend. Only the VITE_API_URL environment variable differs.

The Worker exposes the same routes and JSON shapes as json-server, so the frontend runs unchanged against either backend. Only the `VITE_API_URL` environment variable differs.

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Run locally

```bash
# 1. Clone and install
git clone https://github.com/YOUR-USERNAME/campus-flow.git
cd campus-flow
npm install

# 2. Start the mock API (terminal 1) -> http://localhost:3000
npm run server

# 3. Start the app (terminal 2)
npm run dev
```

Open the URL printed by Vite (usually `http://localhost:5173`).

To use a different API (for example the live one), create a `.env` file in the project root:

```env
VITE_API_URL=https://campus-flow-api.campus-flow.workers.dev
```

### Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the Vite dev server |
| `npm run server` | Start json-server on port 3000 using `db.json` |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint |

## API Reference

**Base URL:** `https://campus-flow-api.campus-flow.workers.dev` (locally: `http://localhost:3000`)

All requests and responses use JSON. CORS is enabled for all origins. No authentication is required (this is a demo project).

Try it right now (open in your browser):
[`/courses`](https://campus-flow-api.campus-flow.workers.dev/courses) · [`/tasks`](https://campus-flow-api.campus-flow.workers.dev/tasks) · [`/profile`](https://campus-flow-api.campus-flow.workers.dev/profile)

### Endpoints

| Method | Endpoint | Description | Success |
|---|---|---|---|
| GET | `/courses` | List all courses | `200` |
| GET | `/courses/:id` | Get one course | `200` |
| POST | `/courses` | Create a course | `201` |
| PATCH | `/courses/:id` | Update a course | `200` |
| DELETE | `/courses/:id` | Delete a course and all of its tasks | `200` |
| GET | `/tasks` | List all tasks | `200` |
| GET | `/tasks/:id` | Get one task | `200` |
| POST | `/tasks` | Create a task | `201` |
| PATCH | `/tasks/:id` | Update a task (including its status) | `200` |
| DELETE | `/tasks/:id` | Delete a task | `200` |
| GET | `/profile` | Get the profile, including the theme | `200` |
| PATCH | `/profile` | Update the profile | `200` |

Filtering, searching, and sorting of tasks are done on the client, so the API has no query parameters.

### Data models

**Course**

| Field | Type | Notes |
|---|---|---|
| `id` | string | Generated by the server |
| `name` | string | Required |
| `code` | string | For example `CS301` |
| `instructor` | string | |
| `description` | string | |
| `image` | string | Path of a course image, for example `/images/web.png` |

**Task**

| Field | Type | Notes |
|---|---|---|
| `id` | string | Generated by the server |
| `title` | string | Required |
| `description` | string | |
| `courseId` | string | The `id` of the related course |
| `dueDate` | string | `YYYY-MM-DD` |
| `priority` | string | `Low`, `Medium`, or `High` |
| `status` | string | `To Do`, `In Progress`, or `Completed` |
| `updatedAt` | string | ISO 8601 timestamp |

**Profile**

| Field | Type | Notes |
|---|---|---|
| `name` | string | |
| `email` | string | |
| `university` | string | |
| `theme` | string | `light` or `dark` |

Unknown fields in a request body are ignored.

### Examples

```bash
# List tasks
curl https://campus-flow-api.campus-flow.workers.dev/tasks

# Create a task
curl -X POST https://campus-flow-api.campus-flow.workers.dev/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Prepare presentation",
    "description": "Slides for the HCI project",
    "courseId": "1",
    "dueDate": "2026-12-30",
    "priority": "High",
    "status": "To Do"
  }'

# Move it to "In Progress" (replace TASK_ID with the id returned above)
curl -X PATCH https://campus-flow-api.campus-flow.workers.dev/tasks/TASK_ID \
  -H "Content-Type: application/json" \
  -d '{ "status": "In Progress" }'

# Delete it
curl -X DELETE https://campus-flow-api.campus-flow.workers.dev/tasks/TASK_ID
```

Example response of `POST /tasks`:

```json
{
  "id": "9e09ead2",
  "title": "Prepare presentation",
  "description": "Slides for the HCI project",
  "courseId": "1",
  "dueDate": "2026-12-30",
  "priority": "High",
  "status": "To Do",
  "updatedAt": null
}
```

### Errors

Errors return a JSON body such as `{ "error": "Not found" }`.

| Status | Meaning |
|---|---|
| `400` | The request body is not valid JSON |
| `404` | The route or the item does not exist |
| `405` | The method is not allowed for this route |
| `500` | Unexpected server error |

## Deployment

### API: Cloudflare Workers + D1 (`cloudflare-api/`)

```bash
cd cloudflare-api
npm install
npx wrangler login
npx wrangler d1 create campus-flow-db     # copy the database_id into wrangler.toml
npm run db:schema                         # create the tables
npm run db:seed                           # load the demo data (run it again to reset)
npm run deploy
```

### Frontend: Vercel

1. Import the repository in Vercel (the Vite preset is detected automatically).
2. Add the environment variable `VITE_API_URL` with the Worker URL.
3. Deploy. `vercel.json` rewrites every route to `index.html`, so deep links keep working after a refresh.

## Project Structure

| Path | Purpose |
|---|---|
| `src/pages/` | One folder per screen: Dashboard, Courses, CourseDetails, Tasks, TaskDetails, Profile, NotFound |
| `src/components/common/ `| Shared UI: ConfirmModal, Badge, Loader, ErrorMessage, EmptyState |
| `src/components/courses/` | Course cards, grid, form modal, and toolbar |
| `src/components/tasks/` | Search, filter, and sort controls for tasks |
| `src/components/layout/` | App shell: MainLayout, Navbar, Sidebar |
| `src/context/AppContext.jsx` | Global state (courses, tasks, profile, theme) and all API functions |
| `src/api/axiosClient.js `| Axios instance, base URL read from VITE_API_URL |
| `src/hooks/` | Custom hooks (dashboard data) |
| `src/routes/AppRoutes.jsx `| All routes, including dynamic routes and the 404 page |
| `cloudflare-api/` | Production API: Cloudflare Worker, D1 schema, and seed data |
| `db.json `| Local mock database for json-server |
| `vercel.json `| Rewrites so deep links work after a refresh |
| `public/` | Favicon and course images |

- cloudflare-api/: the production API (Cloudflare Worker + D1)
- db.json: local mock database used by json-server
- src/context/AppContext.jsx: global state and all API functions
- src/components/common/`: shared UI (ConfirmModal, Badge, Loader, ErrorMessage, EmptyState)

## Team

| Member | Responsibility | GitHub |
|---|---|---|
| Member 1 | Infrastructure (mock API, Axios client, Context API), Profile & Theme, reusable Confirmation modal (`createPortal` + `useRef`) | [@Aya](https://github.com/AyaEl-najaar) |
| Member 2 | Layout (Navbar / Sidebar), React Router setup and dynamic routes, Dashboard, Not Found page | [@Mlk](https://github.com/mlkAdel) |
| Member 3 | Courses management: list, add / edit / delete, loading and error states | [@Mariam](https://github.com/mariamKhoder) |
| Member 4 | Tasks management: Kanban board, add / edit / delete, quick status update with drag and drop, loading and error states,Git repository management and deployment | [@asmaa](https://github.com/asmaa406-as) |
| Member 5 | Course & task details pages, search / filter / sort components, shared UI (Loader, ErrorMessage, EmptyState, Badge) | [@khadega](https://github.com/khadega2006) |

## Possible Improvements

- User authentication and per-user data
- Task reminders and a calendar view
- Unit and integration tests
- Drag & drop reordering within a column

---
