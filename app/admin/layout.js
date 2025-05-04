import Sidebar from "../_components/Sidebar";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faChartLine,
  faCircleUser,
  faMoneyBillTransfer,
  faUserPlus,
  faUsers,
  faUserTie,
} from "@fortawesome/free-solid-svg-icons";
import Header from "../_components/Header";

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
    href: "/supplyer/profile",
    label: "الحساب",
    icon: <FontAwesomeIcon icon={faCircleUser} />,
  },
];

export default function Layout({ children }) {
  return (
    <div className="grid grid-cols-[1fr_auto] grid-rows-[auto_1fr] h-screen">
      <Header />

      <Sidebar links={links} />

      <div className="rtl overflow-y-scroll transition-shadow shadow-main-mobile xl:shadow-maiLn">
        <main className="main-container mx-auto pb-8">{children}</main>
      </div>
    </div>
  );
}
