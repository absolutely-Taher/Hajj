"use client";

import Link from "next/link";
import Logo from "./Logo";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faRightFromBracket } from "@fortawesome/free-solid-svg-icons";
import { usePathname } from "next/navigation";

function Sidebar({ links }) {
  const pathname = usePathname();

  const root = pathname.split("/")[1];
  console.log(root);

  return (
    <nav className="row-span-2 col-start-2 xl:w-[280px] transition-shadow shadow-sidebar-mobile lg:shadow-sidebar flex flex-col items-center gap-6 text-primary-500">
      <Logo classes="sm:w-[64px] md:w-[120px] lg:w-[190px]" />

      <ul className="flex-1 w-full flex flex-col">
        {links.map((link, index) => {
          const isActive =
            pathname === link.href ||
            (pathname.startsWith(link.href) && link.href !== "/" + root);

          return (
            <li
              key={index}
              className={`w-full transition-colors duration-200 relative rounded-lg ${
                isActive ? "bg-primary-400 text-white" : "hover:bg-primary-200"
              }`}
            >
              <Link
                href={link.href}
                className={`flex justify-end items-center gap-4 p-4 ${
                  isActive ? "font-semibold" : ""
                }`}
                aria-current={isActive ? "page" : undefined}
              >
                <span className="hidden font-bold md:block lg:text-2xl">
                  {link.label}
                </span>
                <span
                  className={`flex justify-center items-center w-4 h-4 sm:w-8 sm:h-8 sm:text-2xl ${
                    isActive ? "text-white" : "text-primary-500"
                  }`}
                >
                  {link.icon}
                </span>
                {isActive && (
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-white rounded-r-full" />
                )}
              </Link>
            </li>
          );
        })}
      </ul>

      <button className="mb-6 w-full flex justify-end items-center gap-4 p-4 hover:bg-red-500 hover:text-white transition-colors duration-200 cursor-pointer">
        <span className="hidden font-bold md:block lg:text-2xl">
          تسجيل خروج
        </span>
        <span className="flex justify-center items-center w-4 h-4 sm:w-8 sm:h-8 sm:text-2xl">
          <FontAwesomeIcon icon={faRightFromBracket} />
        </span>
      </button>
    </nav>
  );
}

export default Sidebar;
