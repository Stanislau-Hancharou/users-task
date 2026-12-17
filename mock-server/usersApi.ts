import type { IncomingMessage, ServerResponse } from "node:http";
import type { Plugin } from "vite";
import type { User, UsersResponse, ApiError } from "../src/api/types";

const PAGE_SIZE = 10;
const MIN_DELAY_MS = 200;
const MAX_DELAY_MS = 1500;
const FAILURE_RATE = 0.15;

const FIRST = ["Ava", "Liam", "Noah", "Mia", "Omar", "Sofia", "Ethan", "Priya", "Lucas", "Zoe", "Mateo", "Hana"];
const LAST = ["Smith", "Garcia", "Khan", "Nguyen", "Brown", "Rossi", "Kim", "Silva"];
const ROLES: User["role"][] = ["Admin", "Technician", "Viewer"];

const USERS: User[] = Array.from({ length: 87 }, (_, i) => {
  const first = FIRST[i % FIRST.length];
  const last = LAST[(i * 3 + Math.floor(i / FIRST.length)) % LAST.length];
  return {
    id: i + 1,
    name: `${first} ${last}`,
    email: `${first}.${last}${i + 1}@example.com`.toLowerCase(),
    role: ROLES[i % ROLES.length],
  };
});

function sendJson(res: ServerResponse, status: number, body: UsersResponse | ApiError) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json");
  res.setHeader("Cache-Control", "no-store");
  res.end(JSON.stringify(body));
}

function listUsers(query: string, requestedPage: number): UsersResponse {
  const q = query.trim().toLowerCase();
  const filtered = q
    ? USERS.filter((u) => u.name.toLowerCase().includes(q) || u.email.includes(q))
    : USERS;

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const wanted = Number.isFinite(requestedPage) ? Math.floor(requestedPage) : 1;
  const page = Math.min(Math.max(1, wanted), totalPages);
  const start = (page - 1) * PAGE_SIZE;

  return {
    data: filtered.slice(start, start + PAGE_SIZE),
    page,
    pageSize: PAGE_SIZE,
    total: filtered.length,
    totalPages,
  };
}

function handleUsers(req: IncomingMessage, res: ServerResponse) {
  const url = new URL(req.url ?? "/", "http://localhost");
  const query = url.searchParams.get("query") ?? "";
  const page = Number(url.searchParams.get("page") ?? "1");
  const delay = MIN_DELAY_MS + Math.random() * (MAX_DELAY_MS - MIN_DELAY_MS);

  let answered = false;
  const timer = setTimeout(() => {
    answered = true;
    if (Math.random() < FAILURE_RATE) {
      sendJson(res, 500, { message: "Failed to load users" });
      return;
    }
    sendJson(res, 200, listUsers(query, page));
  }, delay);

  res.on("close", () => {
    if (!answered) clearTimeout(timer);
  });
}

type Middleware = (req: IncomingMessage, res: ServerResponse, next: () => void) => void;

const usersMiddleware: Middleware = (req, res, next) => {
  const { pathname } = new URL(req.url ?? "/", "http://localhost");
  if (pathname !== "/api/users") {
    next();
    return;
  }
  if (req.method !== "GET") {
    res.statusCode = 405;
    res.setHeader("Allow", "GET");
    res.end();
    return;
  }
  handleUsers(req, res);
};

export function mockUsersApi(): Plugin {
  return {
    name: "mock-users-api",
    configureServer(server) {
      server.middlewares.use(usersMiddleware);
    },
    configurePreviewServer(server) {
      server.middlewares.use(usersMiddleware);
    },
  };
}
