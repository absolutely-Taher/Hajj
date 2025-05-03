import Link from "next/link";

export default function Home() {
  return (
    <div className="flex items-center justify-center bg-black h-screen">
      <main className="flex flex-col gap-[32px] rtl">
        <Link
          href="/admin"
          className="px-3 py-2 rounded-xl border border-emerald-400 hover:bg-emerald-800 text-white bg-emerald-950"
        >
          صفحة المدير
        </Link>
        <Link
          href="/campaign"
          className="px-3 py-2 rounded-xl border border-emerald-400 hover:bg-emerald-800 text-white bg-emerald-950"
        >
          صفحة الحملة
        </Link>
        <Link
          href="/charity"
          className="px-3 py-2 rounded-xl border border-emerald-400 hover:bg-emerald-800 text-white bg-emerald-950"
        >
          صفحة الجمعية الخيرية
        </Link>
        <Link
          href="/food-center"
          className="px-3 py-2 rounded-xl border border-emerald-400 hover:bg-emerald-800 text-white bg-emerald-950"
        >
          صفحة مركز الإعاشة
        </Link>
        <Link
          href="/supplyer"
          className="px-3 py-2 rounded-xl border border-emerald-400 hover:bg-emerald-800 text-white bg-emerald-950"
        >
          صفحة الموردين
        </Link>
      </main>
    </div>
  );
}
