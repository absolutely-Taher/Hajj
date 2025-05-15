import Sidebar from "../_components/Sidebar";

import {
  faBoxesStacked,
  faChartLine,
  faCircleCheck,
  faCircleUser,
  faDolly,
  faFileMedical,
  faTableList,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Header from "../_components/Header";
import { Suspense } from "react";

const links = [
  {
    href: "/food-center",
    label: "لوحة التحكم",
    icon: <FontAwesomeIcon icon={faChartLine} />,
  },
  {
    href: "/food-center/requests",
    label: "الطلبات",
    icon: <FontAwesomeIcon icon={faFileMedical} />,
  },
  {
    href: "/food-center/supplies",
    label: "موارد",
    icon: <FontAwesomeIcon icon={faDolly} />,
  },
  {
    href: "/food-center/meals-list",
    label: "قائمة العروض",
    icon: <FontAwesomeIcon icon={faTableList} />,
  },
  {
    href: "/food-center/deals",
    label: "المعاملات",
    icon: <FontAwesomeIcon icon={faCircleCheck} />,
  },
  {
    href: "/food-center/leftovers",
    label: "الفائض",
    icon: <FontAwesomeIcon icon={faBoxesStacked} />,
  },
  {
    href: "/food-center/profile",
    label: "الحساب",
    icon: <FontAwesomeIcon icon={faCircleUser} />,
  },
];

export default function Layout({ children }) {
  const x = 0;

  return (
    <div className="grid grid-cols-[1fr_auto] grid-rows-[auto_1fr] h-screen">
      <Header />

      <Sidebar links={links} />

      <Suspense fallback={<div>Loading...</div>}>
        <div className="rtl transition-shadow shadow-main-mobile lg:shadow-main overflow-auto">
          <main className="main-container mx-auto">{children}</main>
        </div>
      </Suspense>
    </div>
  );
}
