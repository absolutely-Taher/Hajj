"use client";

import {
  faIdBadge,
  faLocationDot,
  faUser,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Layout({ children }) {
  const pathname = usePathname();

  const isActive = (path) => {
    return pathname === path;
  };

  return (
    <div className="flex flex-col gap-6 px-4 sm:px-6 py-4">
      <nav className="bg-white shadow-md rounded-2xl overflow-hidden mx-auto md:mx-0 text-sm lg:text-base">
        <ul className="flex">
          <li className="flex-1 border-l border-gray-500 ">
            <Link
              href="/kitchen/profile"
              className={`flex items-center gap-3 p-2.5 aspect-square md:aspect-auto justify-center lg:p-5 transition-all hover:bg-green-50 ${
                isActive("/kitchen/profile")
                  ? "bg-green-100 text-green-600 font-medium"
                  : "text-secondary-700"
              }`}
            >
              <span
                className={`flex justify-center items-center w-9 h-9 rounded-full ${
                  isActive("/kitchen/profile")
                    ? "bg-primary-500 text-white"
                    : "bg-green-100 text-primary-500"
                }`}
              >
                <FontAwesomeIcon icon={faUser} className="text-lg" />
              </span>
              <span className="hidden md:block">معلومات الحساب</span>
            </Link>
          </li>

          <li className="flex-1 border-l border-gray-500 ">
            <Link
              href="/kitchen/profile/addresses"
              className={`flex items-center gap-3 p-2.5 aspect-square md:aspect-auto justify-center lg:p-5 transition-all hover:bg-green-50 ${
                isActive("/kitchen/profile/addresses")
                  ? "bg-green-100 text-green-600 font-medium"
                  : "text-secondary-700"
              }`}
            >
              <span
                className={`flex justify-center items-center w-9 h-9 rounded-full ${
                  isActive("/kitchen/profile/addresses")
                    ? "bg-primary-500 text-white"
                    : "bg-green-100 text-primary-500"
                }`}
              >
                <FontAwesomeIcon icon={faLocationDot} className="text-lg" />
              </span>
              <span className="hidden md:block">العناوين</span>
            </Link>
          </li>

          <li className="flex-1 border-gray-500 ">
            <Link
              href="/kitchen/profile/licenses"
              className={`flex items-center gap-3 p-2.5 aspect-square md:aspect-auto justify-center lg:p-5 transition-all hover:bg-green-50 ${
                isActive("/kitchen/profile/licenses")
                  ? "bg-green-100 text-green-600 font-medium"
                  : "text-secondary-700"
              }`}
            >
              <span
                className={`flex justify-center items-center w-9 h-9 rounded-full ${
                  isActive("/kitchen/profile/licenses")
                    ? "bg-primary-500 text-white"
                    : "bg-green-100 text-primary-500"
                }`}
              >
                <FontAwesomeIcon icon={faIdBadge} className="text-lg" />
              </span>
              <span className="hidden md:block">الرخص</span>
            </Link>
          </li>

          <>
            {/* <li className="flex-1 border-l border-gray-500 ">
            <Link
              href="/kitchen/profile/payment-methods"
              className={`flex items-center gap-3 p-2.5 aspect-square md:aspect-auto justify-center lg:p-5 transition-all hover:bg-green-50 ${
                isActive("/kitchen/profile/payment-methods")
                  ? "bg-green-100 text-green-600 font-medium"
                  : "text-secondary-700"
              }`}
            >
              <span
                className={`flex justify-center items-center w-9 h-9 rounded-full ${
                  isActive("/kitchen/profile/payment-methods")
                    ? "bg-primary-500 text-white"
                    : "bg-green-100 text-primary-500"
                }`}
              >
                <FontAwesomeIcon icon={faCreditCard} className="text-lg" />
              </span>
              <span className="hidden md:block">طرق الدفع</span>
            </Link>
          </li> */}

            {/* <li className="flex-1 ">
            <Link
              href="/kitchen/profile/settings"
              className={`flex aspect-square md:aspect-auto justify-center items-center gap-3 p-2.5 lg:p-5 transition-all hover:bg-green-50 ${
                isActive("/kitchen/profile/settings")
                  ? "bg-green-100 text-green-600 font-medium"
                  : "text-secondary-700"
              }`}
            >
              <span
                className={`flex justify-center items-center w-9 h-9 rounded-full ${
                  isActive("/kitchen/profile/settings")
                    ? "bg-primary-500 text-white"
                    : "bg-green-100 text-primary-500"
                }`}
              >
                <FontAwesomeIcon icon={faGear} className="text-lg" />
              </span>
              <span className="hidden md:block">الإعدادات</span>
            </Link>
          </li> */}
          </>
        </ul>
      </nav>

      <main className="">{children}</main>
    </div>
  );
}
