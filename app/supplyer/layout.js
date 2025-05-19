import Sidebar from "../_components/Sidebar";

import {
  faBoxesStacked,
  faChartLine,
  faCircleCheck,
  faCircleUser,
  faFileMedical,
  faTableList,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Header from "../_components/Header";

const links = [
  {
    href: "/supplyer",
    label: "لوحة التحكم",
    icon: <FontAwesomeIcon icon={faChartLine} />,
  },
  {
    href: "/supplyer/requests",
    label: "الطلبات",
    icon: <FontAwesomeIcon icon={faFileMedical} />,
  },
  {
    href: "/supplyer/supplies-list",
    label: "قائمة العروض",
    icon: <FontAwesomeIcon icon={faTableList} />,
  },
  {
    href: "/supplyer/deals",
    label: "المعاملات",
    icon: <FontAwesomeIcon icon={faCircleCheck} />,
  },
  {
    href: "/supplyer/leftovers",
    label: "الفائض",
    icon: <FontAwesomeIcon icon={faBoxesStacked} />,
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

      <div className="rtl transition-shadow shadow-main-mobile lg:shadow-main overflow-y-auto">
        <main className="main-container mx-auto">{children}</main>
      </div>
    </div>
  );
}
