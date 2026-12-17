# Users list

Build a page that lists users, with search and pagination, on top of a mock API.

## The API

`src/api/users.ts` exports one function:

```ts
fetchUsers(query?: string, page?: number, signal?: AbortSignal): Promise<UsersResponse>
```

- `query` filters users by name or email. Matching ignores case.
- `page` starts at 1. The page size is 10.
- `signal` lets you cancel a request, as with `fetch`. A cancelled request rejects with an `AbortError`.
- The response is `{ data, page, pageSize, total, totalPages }`.

It behaves like a real network call. It takes a while to answer, sometimes fails with an error, and supports cancellation. You can change the constants at the top of the file while you work.

## What to build

1. A list or table of users that shows name, email and role.
2. A search box. Results update as the user types, without sending a request on every keystroke.
3. Pagination with Previous and Next buttons, "Page X of Y" and the total number of users.
4. Clear states for loading, errors (with a way to retry) and no results.
5. The page always shows the results for the latest search and page.

## Rules

- React and TypeScript.
- Style it however you like. It doesn't need to be pretty.
- Please don't use a data-fetching library such as React Query or SWR. We want to see how you handle the requests yourself.
- Don't change `fetchUsers` itself, except the constants at the top.
- Time: about 45 to 60 minutes. Talk us through your decisions as you go. If you run out of time, tell us what you would do next.

## Setup

You need Node.js 18 or newer.

```bash
git clone https://github.com/Stanislau-Hancharou/users-task.git
cd users-task
npm install
npm run dev
```

The page opens at http://localhost:5173. Build your solution in `src/UsersPage.tsx`, and add more files if you want. `npm run typecheck` checks your types.

If you can't install Node, open the project in the browser instead: https://stackblitz.com/github/Stanislau-Hancharou/users-task

## If you have time left

- Keep the search and page in the URL, so a refresh keeps them.
- Make it usable with a keyboard and a screen reader.
- Add a test.
