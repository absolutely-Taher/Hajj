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
// import { Suspense } from "react";
import HydrateUser from "../_components/HydrateUser";
import { getUser } from "../_lib/api/authAPI";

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

// Original Component
// export default function Layout({ children }) {
//   const x = 0;

//   return (
//     <div className="grid grid-cols-[1fr_auto] grid-rows-[auto_1fr] h-screen">
//       <Header />

//       <Sidebar links={links} />

//       <Suspense fallback={<div>Loading...</div>}>
//         <div className="rtl transition-shadow shadow-main-mobile lg:shadow-main overflow-auto">
//           <main className="main-container mx-auto">{children}</main>
//         </div>
//       </Suspense>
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
