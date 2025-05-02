import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20 font-[family-name:var(--font-geist-sans)]">
      <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start">
        <Link
          href="/charity"
          className="px-3 py-2 bg-emerald-50 rounded-xl border border-emerald-400 text-black"
        >
          Charity Page
        </Link>
      </main>
    </div>
  );
}
