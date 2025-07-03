"use client";

import {
  faChevronLeft,
  faRightFromBracket,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useActionState, useEffect, useState } from "react";
import { toast } from "react-toastify";
import { logoutAction } from "../_lib/actions/auth-action";
import Logo from "./Logo";

function Sidebar({ links }) {
  const router = useRouter();
  const [formState, formAction, isPending] = useActionState(logoutAction, {
    message: "",
    error: {},
  });

  const { error, message } = formState;

  const pathname = usePathname();
  const root = pathname.split("/")[1];

  useEffect(
    function () {
      if (message) {
        toast.success(message);
        router.push("/");
      }
    },
    [message, router]
  );

  function handleSubmit() {
    formAction();
  }

  const [openSidebar, setOpenSidebar] = useState(false);

  // useEffect(() => {
  //   function handleResize() {
  //     if (window.innerWidth < 1024 && openSidebar) {
  //       setOpenSidebar(false);
  //     }
  //   }
  //   window.addEventListener("resize", handleResize);
  //   return () => window.removeEventListener("resize", handleResize);
  // }, [openSidebar]);

  return (
    <nav
      className={`fixed top-0 bg-white z-90 bottom-0 right-0 ${
        openSidebar ? "w-64" : "w-16"
      } transition-all duration-300 shadow-sidebar-mobile lg:shadow-sidebar flex flex-col items-center gap-4 text-primary-500 overflow-y-auto`}
    >
      <button
        onClick={() => setOpenSidebar((prev) => !prev)}
        className="mt-2 rounded-lg hover:bg-primary-100 transition flex items-center justify-center text-3xl w-12 h-12"
        aria-label={
          openSidebar ? "إغلاق القائمة الجانبية" : "فتح القائمة الجانبية"
        }
        type="button"
      >
        <span className="text-xl">
          <FontAwesomeIcon
            icon={faChevronLeft}
            className={`transition-transform duration-300 ${
              openSidebar ? "rotate-180" : ""
            }`}
          />
        </span>
      </button>
      <Logo
        classes={`
        mt-4 lg:mt-0 transition-all duration-300 
          ${openSidebar ? "w-[150px]" : "w-[64px]"}
        `}
      />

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
              onClick={() => setOpenSidebar(false)}
            >
              <Link
                href={link.href}
                className={`flex justify-end items-center gap-4 p-4 ${
                  isActive ? "font-semibold" : ""
                }`}
                aria-current={isActive ? "page" : undefined}
              >
                {openSidebar && (
                  <span className="grow font-bold text-right text-xl block truncate">
                    {link.label}
                  </span>
                )}
                <span
                  className={`flex justify-center items-center w-8 h-8 text-2xl ${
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

      <form action={handleSubmit} className="">
        <button
          className={`mb-6 rounded-lg w-full flex justify-end items-center gap-4 p-4 ${
            isPending
              ? "bg-gray-300 text-gray-600 cursor-not-allowed"
              : "hover:bg-red-500 hover:text-white cursor-pointer"
          } transition-colors duration-200 overflow-hidden`}
        >
          {openSidebar && (
            <span className="font-bold text-xl max-w-[120px] truncate overflow-ellipsis block">
              {isPending ? "... جاري الخروج" : "تسجيل خروج"}
            </span>
          )}
          <span className="flex justify-center items-center w-8 h-8 text-2xl">
            <FontAwesomeIcon icon={faRightFromBracket} />
          </span>
        </button>
      </form>
    </nav>
  );
}

export default Sidebar;
