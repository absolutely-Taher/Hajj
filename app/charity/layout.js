import Sidebar from "../_components/Sidebar";

import {
  faCircleCheck,
  faCircleUser,
  faHandHoldingDollar,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Header from "../_components/Header";
import HydrateCharityData from "../_components/HydrateCharityData";
import { ReduxProvider } from "../_lib/_store/provider";
import { getUser } from "../_lib/api/authAPI";
import { getAllSurplus } from "../_lib/api/surplusAPI";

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

export const dynamic = "force-dynamic";

export default async function Layout({ children }) {
  const charity = await getUser();
  const surplus = await getAllSurplus();

  return (
    <ReduxProvider
      initialState={{
        surplus: { surplus: surplus.data, error: null },
        auth: { user: charity, error: null },
      }}
    >
      <HydrateCharityData charity={charity} />

      <div className="grid grid-cols-[1fr_auto] grid-rows-[auto_1fr] h-screen">
        <Header />

        <Sidebar links={links} />

        <div className="rtl overflow-y-auto transition-shadow shadow-main-mobile xl:shadow-main ">
          <main className="main-container relative mx-auto pb-8">
            {children}
          </main>
        </div>
      </div>
    </ReduxProvider>
  );
}
