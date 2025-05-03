import Sidebar from "../_components/Sidebar";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBoxesStacked,
  faChartLine,
  faCircleCheck,
  faCircleUser,
  faFileMedical,
  faHandHoldingDollar,
  faTableList,
} from "@fortawesome/free-solid-svg-icons";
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
    href: "/supplyer/charities",
    label: "الجمعيات الخيرية",
    icon: <FontAwesomeIcon icon={faHandHoldingDollar} />,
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

      <div className=" transition-shadow shadow-main-mobile lg:shadow-main">
        <main className="main-container mx-auto">{children}</main>
      </div>
    </div>
  );
}
