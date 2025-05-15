import Sidebar from "../_components/Sidebar";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCircleCheck,
  faCircleUser,
  faHandHoldingDollar,
} from "@fortawesome/free-solid-svg-icons";
import Header from "../_components/Header";

const links = [
  {
    href: "/charity",
    label: "التبرعات المتاحة",
    icon: <FontAwesomeIcon icon={faHandHoldingDollar} />,
  },
  {
    href: "/charity/deals",
    label: "المعاملات",
    icon: <FontAwesomeIcon icon={faCircleCheck} />,
  },
  {
    href: "/charity/profile",
    label: "الحساب",
    icon: <FontAwesomeIcon icon={faCircleUser} />,
  },
];

export default function Layout({ children }) {
  return (
    <div className="grid grid-cols-[1fr_auto] grid-rows-[auto_1fr] h-screen">
      <Header />

      <Sidebar links={links} />

      <div className="rtl overflow-y-scroll transition-shadow shadow-main-mobile xl:shadow-maiLn ">
        <main className="main-container mx-auto pb-8">{children}</main>
      </div>
    </div>
  );
}
