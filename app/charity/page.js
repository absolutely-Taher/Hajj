import Image from "next/image";
import Link from "next/link";
import Logo from "../_components/Logo";

export default function Home() {
  const x = 0;

  return (
    <div className="grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20 font-[family-name:var(--font-geist-sans)]">
      <header></header>

      <nav>
        <Logo />
      </nav>

      <main></main>
    </div>
  );
}
