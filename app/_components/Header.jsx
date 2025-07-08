"use client";

import {
  faChevronLeft,
  faGear,
  faIdBadge,
  faLocationDot,
  faSignOut,
  faUser,
  faUserCircle,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useActionState, useEffect, useRef, useState } from "react";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";
import { logoutAction } from "../_lib/actions/auth-action";
import Notification from "./Notification";
import ProductsCart from "./ProductsCart";

const pages = {
  admin: "لوحة التحكم",
  "admin/new-users": "المستخدمين الجدد",
  "admin/users": "المستخدمين",
  "admin/bills": "الفواتير والمعاملات",
  "admin/workers": "العمال",
  "admin/profile": "الحساب",
  charity: "التبرعات المتاحة",
  "charity/donations": "طلبات التبرعات",
  "charity/profile": "معلومات الحساب",
  kitchen: "لوحة التحكم",
  "kitchen/requests": "الطلبات",
  "kitchen/supplies": "الموارد",
  "kitchen/meals-list": "قائمة العروض",
  "kitchen/orders": "عمليات الشراء",
  "kitchen/leftovers": "الفائض",
  "kitchen/surplus-requests": "طلبات الفائض",
  "kitchen/profile": "معلومات الحساب",
  "kitchen/cart": "سلة المشتريات",
  "kitchen/checkout": "إتمام العملية",
  supplier: "لوحة التحكم",
  "supplier/requests": "الطلبات",
  "supplier/supplies-list": "قائمة العروض",
  "supplier/deals": "المعاملات",
  "supplier/leftovers": "الفائض",
  "supplier/surplus-requests": "طلبات الفائض",
  "supplier/profile": "معلومات الحساب",
};

function Header() {
  const pathname = usePathname();
  const pageName = pathname.split("/").slice(1, 3).join("/");
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);

  const profileMenuRef = useRef(null);

  const user = useSelector((state) => state.auth.user);

  const toggleProfileMenu = () => {
    setProfileMenuOpen(!profileMenuOpen);
  };

  const closeProfileMenu = () => {
    setProfileMenuOpen(false);
  };

  // Close menu when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (
        profileMenuRef.current &&
        !profileMenuRef.current.contains(event.target)
      ) {
        closeProfileMenu();
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <header className="row-span-1 sticky top-0 z-50 rtl transition-all bg-white/70 backdrop-blur-lg duration-300">
      <div className="p-3 flex justify-between items-center">
        {/* Right: Page Title & Breadcrumb */}
        <section className="flex items-center">
          <h2 className="font-bold text-primary-500 text-xl md:text-2xl flex items-center gap-1">
            {pages[pageName]}
            {pathname !== "/admin" &&
              pathname !== "/charity" &&
              pathname !== "/kitchen" &&
              pathname !== "/supplier" && (
                <span className="flex items-center text-gray-400 text-sm font-normal">
                  <FontAwesomeIcon
                    icon={faChevronLeft}
                    className="rotate-180 mx-2"
                  />
                  <Link
                    href={`/${pageName.split("/")[0]}`}
                    className="hover:text-primary-400 transition-colors"
                  >
                    {pages[pageName.split("/")[0]]}
                  </Link>
                </span>
              )}
          </h2>
        </section>

        {/* Left: User Actions */}
        <section className="flex items-center gap-2">
          {/* Notifications */}
          <Notification />

          {/* Shoping Cart */}
          {user?.role === "Kitchen" && <ProductsCart />}

          {/* Profile */}
          <div className="relative" ref={profileMenuRef}>
            <button
              onClick={toggleProfileMenu}
              className={`flex cursor-pointer items-center gap-2 py-1 px-2 rounded-full transition-all duration-300 ${
                profileMenuOpen ? "bg-gray-200" : "hover:bg-gray-100"
              }`}
            >
              <span className="text-2xl rounded-full text-gray-400">
                <FontAwesomeIcon icon={faUserCircle} />
              </span>
              {/* <Avatar classes="" /> */}
              <span className="text-sm font-medium hidden md:inline">
                {user?.name}
              </span>
            </button>

            {/* Profile Dropdown Menu */}
            {profileMenuOpen && (
              <div className="absolute left-0 mt-2 w-48 bg-white rounded-lg shadow-lg z-50 py-1 animate-fadeIn">
                <Link
                  href={`/${pageName.split("/")[0]}/profile`}
                  className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-primary-500 transition-colors"
                  onClick={closeProfileMenu}
                >
                  <FontAwesomeIcon icon={faUser} />
                  <span>الملف الشخصي</span>
                </Link>

                {(user?.role === "Kitchen" || user?.role === "Charity") && (
                  <>
                    <hr className="my-1 border-gray-200" />
                    <Link
                      href={`/${pageName.split("/")[0]}/profile/addresses`}
                      className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-primary-500 transition-colors"
                      onClick={closeProfileMenu}
                    >
                      <FontAwesomeIcon icon={faLocationDot} />
                      <span>عناويني</span>
                    </Link>
                    <hr className="my-1 border-gray-200" />
                  </>
                )}

                {user?.role !== "Admin" && (
                  <>
                    <Link
                      href={`/${pageName.split("/")[0]}/profile/licenses`}
                      className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-primary-500 transition-colors"
                      onClick={closeProfileMenu}
                    >
                      <FontAwesomeIcon icon={faIdBadge} />
                      <span>الرخص</span>
                    </Link>
                    <hr className="my-1 border-gray-200" />
                  </>
                )}

                <Link
                  href={`/${pageName.split("/")[0]}/profile/settings`}
                  className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-primary-500 transition-colors"
                  onClick={closeProfileMenu}
                >
                  <FontAwesomeIcon icon={faGear} />
                  <span>الإعدادات</span>
                </Link>

                <hr className="my-1 border-gray-200" />

                <LogoutButton />
              </div>
            )}
          </div>
        </section>
      </div>
    </header>
  );
}

function LogoutButton() {
  const router = useRouter();
  const [formState, formAction, isPending] = useActionState(logoutAction, {
    message: "",
    error: "",
  });

  const { error, message } = formState;

  useEffect(
    function () {
      if (message) {
        toast.success(message);
        router.push("/login");
      } else if (error) {
        toast.error(error);
      }
    },
    [message, router, error]
  );

  function handleSubmit() {
    formAction();
  }

  return (
    <form action={handleSubmit}>
      <button
        className={`w-full flex items-center gap-2 px-4 py-2 text-sm ${
          isPending
            ? "bg-gray-300 text-gray-600 cursor-not-allowed"
            : "text-red-600 hover:bg-red-50 cursor-pointer"
        } transition-colors`}
      >
        <FontAwesomeIcon icon={faSignOut} />
        <span>{isPending ? "... جاري الخروج" : "تسجيل خروج"}</span>
      </button>
    </form>
  );
}

export default Header;
