# Users list

**Your task:** build a page that lists users, with search and pagination, using a small HTTP API that is slow and sometimes fails on purpose.

You'll work in one file, `src/UsersPage.tsx`, for about 45 to 60 minutes. Talk us through your decisions as you go.

## 1. Get it running

You need Node.js 20.19 or newer (22 or later recommended).

```bash
git clone https://github.com/Stanislau-Hancharou/users-task.git
cd users-task
npm install
npm run dev
```

The page opens at http://localhost:5173. Requests to the API show in the Network tab of your browser's developer tools.

## 2. The API

One endpoint, served by the dev server:

```
GET /api/users?query=<text>&page=<number>
```

| Parameter | Meaning |
|---|---|
| `query` | Filters by name or email, ignoring case. Leave it out to get everyone |
| `page` | Starts at 1. Ten users per page. An out-of-range page is moved to the nearest valid one |

| Reply | Body |
|---|---|
| `200` | `{ "data": [{ "id", "name", "email", "role" }], "page", "pageSize", "total", "totalPages" }` |
| `500` | `{ "message": "Failed to load users" }` |

How it behaves:

- Each reply takes 200 to 1,500 ms.
- About 15% of requests fail with `500`.
- The types for both replies are in `src/api/types.ts`.
- You can change the constants at the top of `mock-server/usersApi.ts` while you work. Don't change the rest of the server.

## 3. What to build

1. **List** the users with name, email and role.
2. **Search** that updates as the user types, without sending a request on every keystroke.
3. **Pagination** with Previous and Next, "Page X of Y" and the total number of users.
4. **States** for loading, errors (with a way to retry) and no results.
5. **Correct results:** the page always shows the results for the latest search and page.

Rules:

- React and TypeScript, using `fetch`.
- No data-fetching library such as React Query or SWR. We want to see how you handle the requests yourself.
- Styling doesn't matter.
- `npm run typecheck` checks your types.
- If you run out of time, tell us what you would do next.

## If you have time left

- Keep the search and page in the URL, so a refresh keeps them.
- Make it usable with a keyboard and a screen reader.
- Add a test.
