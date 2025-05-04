"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

function UsersTabs({ links }) {
  const pathname = usePathname();

  return (
    <ul className="flex gap-4 items-center bg-grey">
      {links.map((link) => (
        <li key={link.href}>
          <Link
            href={link.href}
            className={`flex items-center gap-2 text-lg font-semibold text-secondary-800 bg-grey-400 rounded-xl py-2 px-4 hover:bg-secondary-500 ${
              pathname === link.href && "bg-secondary-500"
            }`}
          >
            <span>{link.icon}</span>
            <span>{link.label}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default UsersTabs;
