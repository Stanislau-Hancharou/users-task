import { useState, useEffect } from "react";
import { ApiError, User } from "./api/types";

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [error, setError] = useState<ApiError | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [totalPages, setTotalPages] = useState(0);

  const fetchUsers = async () => {
    setIsLoading(true);
    setError(null);
    const abortController = new AbortController();
    try {
      const response = await fetch(
        `/api/users?query=${query.toLowerCase()}&page=${page}`,
        {
          signal: abortController.signal,
        },
      );
      if (response.ok) {
        const data = await response.json();
        setUsers(data.data);
        setTotalPages(data.totalPages);
      } else {
        setError({ message: "Something went wrong" });
        throw new Error("Failed to fetch users");
      }
    } catch (error: any) {
      setError(error as ApiError);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
    if (query.length) {
      const url = new URL(window.location.href);
      url.searchParams.set("query", query);
      window.history.pushState({}, "", url);
    }
  }, [query, page]);

  useEffect(() => {
    const url = new URL(window.location.href);
    const queryFromURL = url.searchParams.get("query");
    if (queryFromURL && queryFromURL.length) setQuery(queryFromURL);
  }, []);

  return (
    <div>
      <p>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value.toLowerCase())}
        />
      </p>
      {error && error.message !== "" && (
        <p>
          {" "}
          <div>
            <p> {error.message} </p>
            <button onClick={() => fetchUsers()}>Retry</button>
          </div>{" "}
        </p>
      )}
      {isLoading && <p> Loading... </p>}
      <div>
        {users?.length > 0 &&
          users?.map((user) => (
            <div
              key={user.id}
              style={{
                border: "1px solid #ccc",
                padding: "10px",
                margin: "10px",
              }}
            >
              <div> Name: {user.name} </div>
              <div> Email: {user.email} </div>
              <div> Role: {user.role} </div>
            </div>
          ))}
      </div>
      <div>{users?.length === 0 && <p> No users found </p>}</div>
      <button onClick={() => (page > 1 ? setPage(page - 1) : undefined)}>
        Previous
      </button>

      <span>
        {" "}
        {page} of {totalPages}{" "}
      </span>
      <button
        onClick={() => (page < totalPages ? setPage(page + 1) : undefined)}
      >
        Next
      </button>
    </div>
  );
}
