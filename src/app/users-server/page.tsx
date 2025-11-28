type User = {
  id: number;
  name: string;
  username: string;
  email: string;
  phone: string;
};

export default async function UuserServer() {
  await new Promise((resolve) => setTimeout(resolve, 2000));
  const response = await fetch("https://jsonplaceholder.typicode.com/users");

  const users = await response.json();

  return (
    <ul className="space-y-4 p-4">
      <h1 className=" bg-black text-white p-4">Client Server</h1>
      {users.map((user: User) => (
        <li
          key={user.id}
          className="p-4 bg-white shadow-md rounded-lg text-gray-700"
        >
          {user.name} | {user.email}
        </li>
      ))}
    </ul>
  );
}
