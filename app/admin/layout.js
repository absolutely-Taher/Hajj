import Sidebar from "../_components/Sidebar";

import {
  faChartLine,
  faCircleUser,
  faMoneyBillTransfer,
  faUserPlus,
  faUsers,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Header from "../_components/Header";
import HydrateAdminData from "../_components/HydrateAdminData";
import { ReduxProvider } from "../_lib/_store/provider";
import { getSystemInfo, getUserRequests, getUsers } from "../_lib/api/adminAPI";
import { getUser } from "../_lib/api/authAPI";
import { getAllOrders as getAllMealOrders } from "../_lib/api/campaignOrderAPI";
import { getAllOrders as getAllSurplusOrders } from "../_lib/api/charityOrderAPI";
import { getAllOrders as getAllProductOrders } from "../_lib/api/kitchenOrderAPI";
import { getMeals } from "../_lib/api/mealsAPI";
import { getProducts } from "../_lib/api/productAPI";
import { getAllSurplus } from "../_lib/api/surplusAPI";

export const dynamic = "force-dynamic";
// export const revalidate = 5; // 5 * 60; // 5 minutes

export const metadata = {
  description:
    "Admin dashboard for Hajj Assistant: oversee users, requests, orders, products, meals, surplus, and system analytics. Centralized control for platform administrators to manage all operations.",
};

const links = [
  {
    href: "/admin",
    label: "لوحة التحكم",
    icon: <FontAwesomeIcon icon={faChartLine} />,
  },
  {
    href: "/admin/new-users",
    label: "طلبات المستخدمين",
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
  // {
  //   href: "/admin/workers",
  //   label: "الموظفين",
  //   icon: <FontAwesomeIcon icon={faUserTie} />,
  // },
  {
    href: "/admin/profile",
    label: "الحساب",
    icon: <FontAwesomeIcon icon={faCircleUser} />,
  },
];

export default async function Layout({ children }) {
  const admin = await getUser();

  const system = await getSystemInfo();
  const products = await getProducts();
  const meals = await getMeals();
  const surplus = await getAllSurplus();
  const userRequests = await getUserRequests(); //

  // const users = await getUsers();
  const usersData = await getUsers();
  const users = {
    ...usersData,
    data: usersData.data.filter((user) => user?.role !== "Admin"),
  };

  const productsOrders = await getAllProductOrders();
  const mealsOrders = await getAllMealOrders();
  const surplusOrders = await getAllSurplusOrders();

  return (
    <ReduxProvider
      initialState={{
        users: { users: users.data, error: null },
        system: { system: system.data, error: null },
        userRequests: { userRequests: userRequests.data, error: null },
        products: { products: products.data, error: null },
        meals: { meals: meals.data, error: null },
        orders: {
          orders: {
            mealsOrders: mealsOrders.data,
            productsOrders: productsOrders.data,
            surplusOrders: surplusOrders.data,
          },
          error: null,
        },
        surplus: { surplus: surplus.data, error: null },
        auth: { user: admin, error: null },
      }}
    >
      <HydrateAdminData
        users={users.data}
        system={system.data}
        userRequests={userRequests.data}
        surplus={surplus.data}
        products={products.data}
        meals={meals.data}
        order={{
          mealsOrders: mealsOrders.data,
          productsOrders: productsOrders.data,
          surplusOrders: surplusOrders.data,
        }}
        admin={admin}
      />

      <Sidebar links={links} />

      <div className="grid grid-rows-[auto_1fr] h-screen min-w-150 pr-16">
        <Header />

        <div className="rtl transition-shadow shadow-main-mobile xl:shadow-main">
          <main className="main-container relative mx-auto pb-8">
            {children}
          </main>
        </div>
      </div>
    </ReduxProvider>
  );
}
