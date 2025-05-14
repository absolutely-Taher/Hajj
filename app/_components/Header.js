"use client";

import { usePathname } from "next/navigation";
import Avatar from "./Avatar";
import Notification from "./Notification";

const pages = {
  admin: "لوحة التحكم",
  "admin/new-users": "المستخدمين الجدد",
  "admin/users": "المستخدمين",
  "admin/bills": "الفواتير والمعاملات",
  "admin/workers": "العمال",
  "admin/profile": "الحساب",
  charity: "التبرعات الواردة",
  "charity/deals": "المعاملات",
  "charity/profile": "معلومات الحساب",
};

function Header() {
  const pathname = usePathname();

  const pageName = pathname.split("/").slice(1, 3).join("/");

  return (
    <header className="row-start-1 p-2 flex justify-between items-center gap-4 md:px-4">
      <section className="flex items-center gap-1">
        <Notification />

        <Avatar classes="sm:w-[48px] md:ww-[64px]" />

        <span className="text-sm sm:text-[16px]">اسم المستخدم</span>
      </section>
      <section>
        <h2 className="font-bold text-primary-500 sm:text-xl md:text-2xl">
          {pages[pageName]}
        </h2>
      </section>
    </header>
  );
}

export default Header;
