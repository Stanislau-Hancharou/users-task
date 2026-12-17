# Users list

Build a page that lists users, with search and pagination, on top of a small HTTP API.

## The API

The dev server answers one endpoint:

```
GET /api/users?query=<text>&page=<number>
```

- `query` filters users by name or email. Matching ignores case. Leave it out to get everyone.
- `page` starts at 1. The page size is 10. A page out of range is moved to the nearest valid page.
- On success it answers `200` with JSON:

```json
{ "data": [{ "id": 1, "name": "Ava Smith", "email": "ava.smith1@example.com", "role": "Admin" }],
  "page": 1, "pageSize": 10, "total": 87, "totalPages": 9 }
```

- On failure it answers `500` with JSON: `{ "message": "Failed to load users" }`.

It behaves like a real back end. Each answer takes a while, and some requests fail. The TypeScript types for these shapes are in `src/api/types.ts`. The server is in `mock-server/usersApi.ts`. You can change the constants at the top of that file while you work.

## What to build

1. A list or table of users that shows name, email and role.
2. A search box. Results update as the user types, without sending a request on every keystroke.
3. Pagination with Previous and Next buttons, "Page X of Y" and the total number of users.
4. Clear states for loading, errors (with a way to retry) and no results.
5. The page always shows the results for the latest search and page.

## Rules

- React and TypeScript. Use `fetch` for the requests.
- Style it however you like. It doesn't need to be pretty.
- Please don't use a data-fetching library such as React Query or SWR. We want to see how you handle the requests yourself.
- Don't change the mock server, except the constants at the top.
- Time: about 45 to 60 minutes. Talk us through your decisions as you go. If you run out of time, tell us what you would do next.

## Setup

You need Node.js 18 or newer.

```bash
git clone https://github.com/Stanislau-Hancharou/users-task.git
cd users-task
npm install
npm run dev
```

The page opens at http://localhost:5173. Build your solution in `src/UsersPage.tsx`, and add more files if you want. `npm run typecheck` checks your types. Your browser's developer tools show every request to `/api/users` in the Network tab.

## If you have time left

- Keep the search and page in the URL, so a refresh keeps them.
- Make it usable with a keyboard and a screen reader.
- Add a test.
