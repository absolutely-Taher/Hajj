"use client";

import { faRightFromBracket } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useFormStatus } from "react-dom";
import { useDispatch } from "react-redux";
import { resetUser } from "../_lib/_store/slices/authSlice";
import { logoutAction } from "../_lib/actions/auth-action";
import Logo from "./Logo";

function Sidebar({ links }) {
  const dispatch = useDispatch();

  const pathname = usePathname();
  const root = pathname.split("/")[1];

  function handleSubmit(e) {
    e.preventDefault();

    dispatch(resetUser());
    logoutAction();
  }

  return (
    <nav className="row-span-2 col-start-2 xl:w-70 transition-shadow shadow-sidebar-mobile lg:shadow-sidebar flex flex-col items-center gap-6 text-primary-500">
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

      <form onSubmit={handleSubmit} className="">
        <LogoutButton />
      </form>
    </nav>
  );
}

function LogoutButton() {
  const { pending } = useFormStatus();

  return (
    <button
      className={`mb-6 rounded-lg w-full flex justify-end items-center gap-4 p-4 ${
        pending
          ? "bg-gray-300 text-gray-600 cursor-not-allowed"
          : "hover:bg-red-500 hover:text-white cursor-pointer"
      } transition-colors duration-200 overflow-hidden`}
    >
      <span className="hidden font-bold md:block lg:text-2xl">
        {pending ? "... جاري الخروج" : "تسجيل خروج"}
      </span>
      <span className="flex justify-center items-center w-4 h-4 sm:w-8 sm:h-8 sm:text-2xl">
        <FontAwesomeIcon icon={faRightFromBracket} />
      </span>
    </button>
  );
}

export default Sidebar;
