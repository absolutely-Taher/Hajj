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
import HydrateUser from "../_components/HydrateUser";
import { getUser } from "../_lib/api/authAPI";

const links = [
  {
    href: "/supplier",
    label: "لوحة التحكم",
    icon: <FontAwesomeIcon icon={faChartLine} />,
  },
  {
    href: "/supplier/requests",
    label: "الطلبات",
    icon: <FontAwesomeIcon icon={faFileMedical} />,
  },
  {
    href: "/supplier/supplies-list",
    label: "قائمة العروض",
    icon: <FontAwesomeIcon icon={faTableList} />,
  },
  {
    href: "/supplier/deals",
    label: "المعاملات",
    icon: <FontAwesomeIcon icon={faCircleCheck} />,
  },
  {
    href: "/supplier/leftovers",
    label: "الفائض",
    icon: <FontAwesomeIcon icon={faBoxesStacked} />,
  },
  {
    href: "/supplier/profile",
    label: "الحساب",
    icon: <FontAwesomeIcon icon={faCircleUser} />,
  },
];

// Original Component
// export default function Layout({ children }) {
//   return (
//     <div className="grid grid-cols-[1fr_auto] grid-rows-[auto_1fr] h-screen">
//       <Header />

//       <Sidebar links={links} />

//       <div className="rtl transition-shadow shadow-main-mobile lg:shadow-main overflow-y-auto">
//         <main className="main-container mx-auto">{children}</main>
//       </div>
//     </div>
//   );
// }

export default async function Layout({ children }) {
  const user = await getUser();

  return (
    <>
      <HydrateUser user={user} />

      <div className="grid grid-cols-[1fr_auto] grid-rows-[auto_1fr] h-screen">
        <Header />

        <Sidebar links={links} />

        <div className="rtl overflow-y-auto transition-shadow shadow-main-mobile xl:shadow-main ">
          <main className="main-container relative mx-auto pb-8">
            {children}
          </main>
        </div>
      </div>
    </>
  );
}
