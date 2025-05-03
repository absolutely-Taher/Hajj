import Link from "next/link";

export default function Layout({ children }) {
  return (
    <div className="flex flex-col gap-4">
      <ul className="flex gap-4">
        <li className="flex-1">
          <Link href="/campaign/profile">Profile Info</Link>
        </li>
        <li className="flex-1">
          <Link href="/campaign/profile/licenses">licenses</Link>
        </li>
      </ul>

      <main className="">{children}</main>
    </div>
  );
}
