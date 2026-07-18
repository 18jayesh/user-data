import Link from "next/link";

export default function Users() {
  const users = [
    { id: 1, name: "Alice" },
    { id: 2, name: "Bob" },
    { id: 3, name: "Charlie" },
  ];

  return (
    <div className="container">
      <h1 className="title">Users List</h1>

      <div className="user-list">
        {users.map((user) => (
          <Link
            key={user.id}
            href={`/users/${user.id}`}
            className="user-card"
          >
            {user.name}
          </Link>
        ))}
      </div>
    </div>
  );
}