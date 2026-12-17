import { useState } from "react";
import { fetchUsers, UsersResponse } from "./api/users";

export default function UsersPage() {
  const [result, setResult] = useState<UsersResponse | null>(null);

  return (
    <section>
      <p>Build the users list here. See README.md for what it needs to do.</p>
      <button onClick={() => fetchUsers().then(setResult)}>Load users once</button>
      {result && (
        <ul>
          {result.data.map((user) => (
            <li key={user.id}>
              {user.name} ({user.email}) {user.role}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
