import Sidebar from "../_components/Sidebar";

import {
  faChartLine,
  faCircleUser,
  faMoneyBillTransfer,
  faUserPlus,
  faUsers,
  faUserTie,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Header from "../_components/Header";
import HydrateUser from "../_components/HydrateUser";
import { getUser } from "../_lib/api/authAPI";

const links = [
  {
    href: "/admin",
    label: "لوحة التحكم",
    icon: <FontAwesomeIcon icon={faChartLine} />,
  },
  {
    href: "/admin/new-users",
    label: "المستخدمين الجدد",
    icon: <FontAwesomeIcon icon={faUserPlus} />,
  },
  {
    href: "/admin/users",
    label: "المستخدمين",
    icon: <FontAwesomeIcon icon={faUsers} />,
  },
  {
    href: "/admin/bills",
    label: "الفواتير والمعاملات",
    icon: <FontAwesomeIcon icon={faMoneyBillTransfer} />,
  },
  {
    href: "/admin/workers",
    label: "الموظفين",
    icon: <FontAwesomeIcon icon={faUserTie} />,
  },
  {
    href: "/admin/profile",
    label: "الحساب",
    icon: <FontAwesomeIcon icon={faCircleUser} />,
  },
];

export default async function Layout({ children }) {
  const user = await getUser();

  return (
    <>
      <HydrateUser user={user} />

      <div className="grid grid-cols-[1fr_auto] grid-rows-[auto_1fr] h-screen">
        <Header />

        <Sidebar links={links} />

        <div className="rtl overflow-y-auto transition-shadow shadow-main-mobile xl:shadow-maiLn">
          <main className="main-container relative pb-8">{children}</main>
        </div>
      </div>
    </>
  );
}
