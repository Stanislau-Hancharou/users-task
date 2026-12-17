export interface User {
  id: number;
  name: string;
  email: string;
  role: "Admin" | "Technician" | "Viewer";
}

export interface UsersResponse {
  data: User[];
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
}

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

export function fetchUsers(
  query: string = "",
  page: number = 1,
  signal?: AbortSignal
): Promise<UsersResponse> {
  return new Promise((resolve, reject) => {
    const abortError = () => new DOMException("Request aborted", "AbortError");
    if (signal?.aborted) return reject(abortError());

    const delay = MIN_DELAY_MS + Math.random() * (MAX_DELAY_MS - MIN_DELAY_MS);

    const timer = setTimeout(() => {
      signal?.removeEventListener("abort", onAbort);

      if (Math.random() < FAILURE_RATE) {
        return reject(new Error("500: Failed to load users"));
      }

      const q = query.trim().toLowerCase();
      const filtered = q
        ? USERS.filter((u) => u.name.toLowerCase().includes(q) || u.email.includes(q))
        : USERS;

      const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
      const safePage = Math.min(Math.max(1, Math.floor(page)), totalPages);
      const start = (safePage - 1) * PAGE_SIZE;

      resolve({
        data: filtered.slice(start, start + PAGE_SIZE),
        page: safePage,
        pageSize: PAGE_SIZE,
        total: filtered.length,
        totalPages,
      });
    }, delay);

    const onAbort = () => {
      clearTimeout(timer);
      reject(abortError());
    };
    signal?.addEventListener("abort", onAbort, { once: true });
  });
}
