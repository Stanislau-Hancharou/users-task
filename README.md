# Users list

**Your task:** build a users page with search and pagination over the API below. The pagination shows "Page X of Y" and the total number of users. The API is slow and not always reliable.

You'll work in `src/UsersPage.tsx` for about 50 minutes. **Take the first 5 minutes to ask us anything about what to build.** Then talk us through your decisions as you go.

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
- About 15% of requests fail with `500` **on purpose**. That's the test API, not a bug in your code.
- The types for both replies are in `src/api/types.ts`.

To test, change the constants at the top of `mock-server/usersApi.ts`. Don't change the rest of the server.

- `FAILURE_RATE = 1` makes every request fail, and `0` makes none fail.
- A higher `MAX_DELAY_MS` makes slow replies easier to see.

## 3. Rules

- React and TypeScript, using `fetch`.
- No data-fetching library such as React Query or SWR. We want to see how you handle the requests yourself.
- Styling doesn't matter.
- `npm run typecheck` checks your types.
- If you run out of time, tell us what you would do next.
