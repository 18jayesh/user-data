import Link from "next/link";

export default function Users() {
  const users = [
    { id: 1, name: "Alice" },
    { id: 2, name: "Bob" },
    { id: 3, name: "Charlie" },
    { id: 4, name: "David" },
    { id: 5, name: "Emma" },
    { id: 6, name: "Frank" },
    { id: 7, name: "Grace" },
    { id: 8, name: "Henry" },
    { id: 9, name: "Isabella" },
    { id: 10, name: "Jack" },
    { id: 11, name: "Kevin" },
    { id: 12, name: "Liam" },
    { id: 13, name: "Mia" },
    { id: 14, name: "Noah" },
    { id: 15, name: "Olivia" },
    { id: 16, name: "Peter" },
    { id: 17, name: "Quinn" },
    { id: 18, name: "Ryan" },
    { id: 19, name: "Sophia" },
    { id: 20, name: "Thomas" },
    { id: 21, name: "Uma" },
    { id: 22, name: "Victor" },
    { id: 23, name: "William" },
    { id: 24, name: "Xavier" },
    { id: 25, name: "Yash" },
    { id: 26, name: "Zara" },
    { id: 27, name: "Aarav" },
    { id: 28, name: "Bhavya" },
    { id: 29, name: "Chetan" },
    { id: 30, name: "Divya" },
    { id: 31, name: "Eshan" },
    { id: 32, name: "Farhan" },
    { id: 33, name: "Gauri" },
    { id: 34, name: "Harsh" },
    { id: 35, name: "Ishita" },
    { id: 36, name: "Jay" },
    { id: 37, name: "Krishna" },
    { id: 38, name: "Lavanya" },
    { id: 39, name: "Manav" },
    { id: 40, name: "Nisha" },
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