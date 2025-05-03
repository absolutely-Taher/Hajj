import Link from "next/link";

export default function Home() {
  return (
    <div className="flex items-center justify-center bg-black h-screen">
      <main className="flex flex-col gap-[32px]">
        <Link
          href="/charity"
          className="px-3 py-2 rounded-xl border border-emerald-400 text-white bg-emerald-950"
        >
          Charity Page
        </Link>
      </main>
    </div>
  );
}
