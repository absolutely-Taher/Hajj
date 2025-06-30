"use client";

import {
  faChevronDown,
  faGear,
  faIdBadge,
  faMapLocationDot,
  faReceipt,
  faRightFromBracket,
  faUser,
  faUserCircle,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useActionState, useEffect, useRef, useState } from "react";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";
import Logo from "../_components/Logo";
import { logoutAction } from "../_lib/actions/auth-action";
import MealsCart from "./MealsCart";
import Notification from "./Notification";
import Spinner from "./Spinner";

function CampaignHeader() {
  const user = useSelector((state) => state.auth.user);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const profileMenuRef = useRef(null);

  const router = useRouter();
  const [formState, formAction, isPending] = useActionState(logoutAction, {
    message: "",
    error: {},
  });

  const { message } = formState;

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

  // Close menu when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (
        profileMenuRef.current &&
        !profileMenuRef.current.contains(event.target)
      ) {
        setIsProfileMenuOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <header className="shadow-header bg-primary-400 fixed top-0 left-0 right-0 z-88">
      <div className="custom-container mx-auto px-2 sm:px-4 flex items-center justify-between gap-4">
        <section className="flex items-center gap-3 px-3 py-2 bg-white/20 backdrop-blur-md rounded-full shadow-lg">
          <form action={handleSubmit}>
            <button
              aria-label="تسجيل الخروج"
              className={`w-8 h-8 text-sm text-white flex justify-center items-center ${
                isPending
                  ? "bg-gray-500 cursor-not-allowed"
                  : "hover:bg-red-500 bg-primary-500 cursor-pointer"
              } rounded-full 
              transition-all duration-200 ease-in-out transform hover:scale-105 
              `}
            >
              {!isPending ? (
                <FontAwesomeIcon
                  icon={faRightFromBracket}
                  className="rotate-180"
                />
              ) : (
                <Spinner />
              )}
            </button>
          </form>

          <Notification />

          <MealsCart />

          {/* Profile Menu Button */}
          <div className="relative" ref={profileMenuRef}>
            <button
              onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
              className="flex items-center gap-2 hover:bg-white/50 px-2 py-1 rounded-full transition-all duration-300"
              aria-label="قائمة الملف الشخصي"
              aria-expanded={isProfileMenuOpen}
              aria-haspopup="true"
            >
              <p className="text-secondary-800 font-medium text-sm hidden sm:block">
                {user?.name}
              </p>
              <span className="flex justify-center items-center w-7 h-7 bg-secondary-800 text-white rounded-full">
                <FontAwesomeIcon icon={faUser} className="text-sm" />
              </span>
              <FontAwesomeIcon
                icon={faChevronDown}
                className={`text-secondary-800 text-xs transition-transform duration-200 ${
                  isProfileMenuOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {/* Dropdown Menu */}
            {isProfileMenuOpen && (
              <div className="absolute top-full left-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-89 rtl">
                <Link
                  href="/campaign/profile"
                  className="flex items-center gap-3 px-4 py-2 text-gray-700 hover:bg-gray-200 transition-colors duration-200"
                  onClick={() => setIsProfileMenuOpen(false)}
                >
                  <FontAwesomeIcon
                    icon={faUserCircle}
                    className="text-primary-500"
                  />
                  <span className="text-sm font-medium">الملف الشخصي</span>
                </Link>

                <Link
                  href="/campaign/orders"
                  className="flex items-center gap-3 px-4 py-2 text-gray-700 hover:bg-gray-200 transition-colors duration-200"
                  onClick={() => setIsProfileMenuOpen(false)}
                >
                  <FontAwesomeIcon
                    icon={faReceipt}
                    className="text-primary-500"
                  />
                  <span className="text-sm font-medium">الطلبات</span>
                </Link>

                <Link
                  href="/campaign/profile/addresses"
                  className="flex items-center gap-3 px-4 py-2 text-gray-700 hover:bg-gray-200 transition-colors duration-200"
                  onClick={() => setIsProfileMenuOpen(false)}
                >
                  <FontAwesomeIcon
                    icon={faMapLocationDot}
                    className="text-primary-500"
                  />
                  <span className="text-sm font-medium">العناوين</span>
                </Link>

                <Link
                  href="/campaign/profile/licenses"
                  className="flex items-center gap-3 px-4 py-2 text-gray-700 hover:bg-gray-200 transition-colors duration-200"
                  onClick={() => setIsProfileMenuOpen(false)}
                >
                  <FontAwesomeIcon
                    icon={faIdBadge}
                    className="text-primary-500"
                  />
                  <span className="text-sm font-medium">الرخص</span>
                </Link>

                <Link
                  href="/campaign/profile/settings"
                  className="flex items-center gap-3 px-4 py-2 text-gray-700 hover:bg-gray-200 transition-colors duration-200"
                  onClick={() => setIsProfileMenuOpen(false)}
                >
                  <FontAwesomeIcon icon={faGear} className="text-primary-500" />
                  <span className="text-sm font-medium">الإعدادات</span>
                </Link>
              </div>
            )}
          </div>
        </section>

        <section className="relative w-[40px] h-[60px] overflow-hidden sm:w-[50px] sm:h-[80px]">
          <Logo
            url="/campaign"
            classes="min-w-[60px] sm:min-w-[90px] absolute top-1/2 left-1/2 -translate-1/2"
          />
        </section>
      </div>
    </header>
  );
}

export default CampaignHeader;
