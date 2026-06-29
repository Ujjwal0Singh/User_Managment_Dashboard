# User Management Dashboard

A React + Vite admin dashboard for viewing, searching, filtering, sorting, and managing
users through the [JSONPlaceholder](https://jsonplaceholder.typicode.com/users) mock REST API.

## Project Overview

This app implements full CRUD (Create, Read, Update, Delete) against
`https://jsonplaceholder.typicode.com/users`, with client-side search, multi-field
filtering, sortable columns, and pagination — all wrapped in a responsive UI that
works down to mobile widths.

## Installation Instructions

```bash
git clone <your-repo-url>
cd user-management-dashboard
npm install
```

## Running the Project

```bash
npm run dev       # start the dev server (http://localhost:5173)
npm run build     # production build to /dist
npm run preview   # preview the production build locally
```

## Folder Structure Map

```
user-management-dashboard/
├── public/
├── src/
│   ├── api/
│   │   └── userService.js     # Axios calls: get/create/update/delete
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── SearchBar.jsx
│   │   ├── FilterPopup.jsx
│   │   ├── UserTable.jsx
│   │   ├── UserRow.jsx
│   │   ├── Pagination.jsx
│   │   ├── UserForm.jsx        # Add & Edit modal
│   │   └── ConfirmDelete.jsx
│   ├── hooks/
│   │   └── useUsers.js         # Fetching + CRUD state, owns `users`
│   ├── utils/
│   │   ├── constants.js        # API_URL, departments, page sizes
│   │   ├── helpers.js          # name splitting, API <-> UI mapping
│   │   └── validators.js       # form validation rules
│   ├── styles/
│   │   └── index.css
│   ├── App.jsx                 # search/filter/sort/pagination state
│   └── main.jsx
└── README.md
```

## Libraries Used

- **React 18** — UI and component state (`useState`, `useEffect`, `useMemo`)
- **Vite** — dev server and build tooling
- **Axios** — HTTP requests to JSONPlaceholder
- Plain CSS (no framework) for a small, dependency-light bundle

## Engineering Assumptions

JSONPlaceholder's user objects don't match the dashboard's required columns
(First Name, Last Name, Department), so the app derives them on load:

- **Name splitting:** the API's `name` field is split on the first space —
  everything before it becomes `firstName`, everything after becomes
  `lastName` (e.g. `"Leanne Graham"` → `Leanne` / `Graham`).
- **Department assignment:** since the API has no department field, each user
  is assigned one by cycling deterministically through a fixed list
  (`Engineering, Sales, Marketing, Support, IT, HR`) based on `(id - 1) % list.length`,
  so the same user always lands in the same department across reloads.
- **Add User IDs:** JSONPlaceholder's mock `POST` always echoes back `id: 11`
  regardless of how many users you add. To avoid duplicate keys/rows in the UI,
  newly added users are assigned a local incrementing id (`max existing id + 1`)
  instead of trusting the API's response id.

## Challenges Faced

- **Read-only backend:** JSONPlaceholder doesn't actually persist `POST`, `PUT`,
  or `DELETE` calls — it returns a success response but never changes server-side
  data. The app works around this by treating its local React state as the
  source of truth: after a successful API call, the local `users` array is
  updated directly so the UI reflects the change immediately, even though a
  page refresh will reset to the original 10 seeded users.
- **Duplicate POST ids:** see the "Add User IDs" assumption above.

## Future Architectural Improvements

- Swap JSONPlaceholder for a real backend with persistent storage.
- Add authentication/authorization (admin-only access to delete/edit).
- Move sorting/filtering/pagination server-side once data volume grows.
- Add toast notifications instead of inline alerts for success/error states.
- Add unit tests for `helpers.js`, `validators.js`, and pagination slicing logic.
- Add React Router for deep-linkable filter/sort/page state in the URL.
