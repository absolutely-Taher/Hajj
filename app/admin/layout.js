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
import HydrateAdminData from "../_components/HydrateAdminData";
import { ReduxProvider } from "../_lib/_store/provider";
import { getUser } from "../_lib/api/authAPI";
import { getProducts } from "../_lib/api/productAPI";

export const dynamic = "force-dynamic";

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
  const admin = await getUser();
  const products = await getProducts();
  // const meals = await getMeals();
  // const leftovers = await getLeftovers();

  return (
    <ReduxProvider
      initialState={{
        products: { products: products.data, error: null },
        // meals: { meals: meals.data, error: null },
        // leftovers: { leftovers: leftovers.data, error: null },
        auth: { user: admin, error: null },
      }}
    >
      <HydrateAdminData products={products} admin={admin} />

      <div className="grid grid-cols-[1fr_auto] grid-rows-[auto_1fr] h-screen">
        <Header />

        <Sidebar links={links} />

        <div className="rtl overflow-y-auto transition-shadow shadow-main-mobile xl:shadow-maiLn">
          <main className="main-container relative pb-8">{children}</main>
        </div>
      </div>
    </ReduxProvider>
  );
}
