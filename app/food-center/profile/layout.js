"use client";

import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faUser,
  faIdCard,
  faCreditCard,
  faGear,
} from "@fortawesome/free-solid-svg-icons";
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
              href="/food-center/profile"
              className={`flex items-center gap-3 p-2.5 aspect-square md:aspect-auto justify-center lg:p-5 transition-all hover:bg-green-50 ${
                isActive("/food-center/profile")
                  ? "bg-green-100 text-green-600 font-medium"
                  : "text-secondary-700"
              }`}
            >
              <span
                className={`flex justify-center items-center w-9 h-9 rounded-full ${
                  isActive("/food-center/profile")
                    ? "bg-primary-500 text-white"
                    : "bg-green-100 text-primary-500"
                }`}
              >
                <FontAwesomeIcon icon={faUser} className="text-lg" />
              </span>
              <span className="hidden md:block">معلومات الحساب</span>
            </Link>
          </li>

          <li className="flex-1 border-gray-500 ">
            <Link
              href="/food-center/profile/licenses"
              className={`flex items-center gap-3 p-2.5 aspect-square md:aspect-auto justify-center lg:p-5 transition-all hover:bg-green-50 ${
                isActive("/food-center/profile/licenses")
                  ? "bg-green-100 text-green-600 font-medium"
                  : "text-secondary-700"
              }`}
            >
              <span
                className={`flex justify-center items-center w-9 h-9 rounded-full ${
                  isActive("/food-center/profile/licenses")
                    ? "bg-primary-500 text-white"
                    : "bg-green-100 text-primary-500"
                }`}
              >
                <FontAwesomeIcon icon={faIdCard} className="text-lg" />
              </span>
              <span className="hidden md:block">الرخص</span>
            </Link>
          </li>

          {/* <li className="flex-1 border-l border-gray-500 ">
            <Link
              href="/food-center/profile/payment-methods"
              className={`flex items-center gap-3 p-2.5 aspect-square md:aspect-auto justify-center lg:p-5 transition-all hover:bg-green-50 ${
                isActive("/food-center/profile/payment-methods")
                  ? "bg-green-100 text-green-600 font-medium"
                  : "text-secondary-700"
              }`}
            >
              <span
                className={`flex justify-center items-center w-9 h-9 rounded-full ${
                  isActive("/food-center/profile/payment-methods")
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
              href="/food-center/profile/settings"
              className={`flex aspect-square md:aspect-auto justify-center items-center gap-3 p-2.5 lg:p-5 transition-all hover:bg-green-50 ${
                isActive("/food-center/profile/settings")
                  ? "bg-green-100 text-green-600 font-medium"
                  : "text-secondary-700"
              }`}
            >
              <span
                className={`flex justify-center items-center w-9 h-9 rounded-full ${
                  isActive("/food-center/profile/settings")
                    ? "bg-primary-500 text-white"
                    : "bg-green-100 text-primary-500"
                }`}
              >
                <FontAwesomeIcon icon={faGear} className="text-lg" />
              </span>
              <span className="hidden md:block">الإعدادات</span>
            </Link>
          </li> */}
        </ul>
      </nav>

      <main className="">{children}</main>
    </div>
  );
}
