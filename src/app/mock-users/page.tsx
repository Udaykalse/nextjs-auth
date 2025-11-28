import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { auth, currentUser } from "@clerk/nextjs/server";

type MockUser = {
  id: number;
  name: string;
};

export default async function MockUser() {
  //   await new Promise((resolve) => setTimeout(resolve, 2000));
  const authObj = await auth();
  const userObj = await currentUser();
  console.log({
    authObj,
    userObj,
  });
  const response = await fetch(
    "https://69288224b35b4ffc5015f14f.mockapi.io/users"
  );

  const users = await response.json();

  async function addUser(formData: FormData) {
    "use server";
    const name = formData.get("name");
    const res = await fetch(
      "https://69288224b35b4ffc5015f14f.mockapi.io/users",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          //   Authorization: "Bearer YOUR_PRIVATE_KEY",
        },
        body: JSON.stringify({ name }),
      }
    );
    const newUser = await res.json();
    revalidatePath("/mock-users");
    console.log(newUser);
  }

  return (
    <div className="py-10">
      <form action={addUser}>
        <input
          type="text"
          name="name"
          required
          className="border p-2 mr-2 rounded"
        />
        <button
          type="submit"
          className="bg-blue-400 text-white px-4 py-2 rounded"
        >
          Add User
        </button>
      </form>
      <ul className="grid grid-cols-4 gap-4 py-10">
        <h1 className="bg-black text-white p-4 flex item">Client Server</h1>
        {users.map((user: MockUser) => (
          <li
            key={user.id}
            className="p-4 bg-white shadow-md rounded-lg text-gray-700"
          >
            {user.name}
          </li>
        ))}
      </ul>
    </div>
  );
}
