import Image from "next/image";
import { Greet } from "./componets/greet";
import { Counter } from "./componets/counter";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      Hello World <br /> <Greet />
      <br />
      <Counter />
    </div>
  );
}
