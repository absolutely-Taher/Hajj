import Sidebar from "../_components/Sidebar";

import {
  faBoxesStacked,
  faChartLine,
  faCircleUser,
  faDolly,
  faFileMedical,
  faShoppingCart,
  faTableList,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Header from "../_components/Header";
import HydrateKitchenData from "../_components/HydrateKitchenData";
import { ReduxProvider } from "../_lib/_store/provider";
import { getAddresses } from "../_lib/api/addressAPI";
import { getUser } from "../_lib/api/authAPI";
import { getDonatorOrders } from "../_lib/api/charityOrderAPI";
import { getOrders } from "../_lib/api/kitchenOrderAPI";
import {
  getKitchenMeals,
  getMealsOrdersByKitchenId,
} from "../_lib/api/mealsAPI";
import { getProducts } from "../_lib/api/productAPI";
import { getKitchenCart } from "../_lib/api/productCartAPI";
import { getUserSurplus } from "../_lib/api/surplusAPI";

const links = [
  {
    href: "/kitchen",
    label: "لوحة التحكم",
    icon: <FontAwesomeIcon icon={faChartLine} />,
  },
  {
    href: "/kitchen/meals-list",
    label: "قائمة الوجبات",
    icon: <FontAwesomeIcon icon={faTableList} />,
  },
  {
    href: "/kitchen/requests",
    label: "طلبات الوجبات",
    icon: <FontAwesomeIcon icon={faFileMedical} />,
  },
  {
    href: "/kitchen/supplies",
    label: "موارد",
    icon: <FontAwesomeIcon icon={faDolly} />,
  },
  {
    href: "/kitchen/orders",
    label: "المشتريات",
    icon: <FontAwesomeIcon icon={faShoppingCart} />,
  },
  {
    href: "/kitchen/leftovers",
    label: "قائمة الفائض",
    icon: <FontAwesomeIcon icon={faBoxesStacked} />,
  },
  {
    href: "/kitchen/surplus-requests",
    label: "طلبات الفائض",
    icon: <FontAwesomeIcon icon={faFileMedical} />,
  },
  {
    href: "/kitchen/profile",
    label: "الحساب",
    icon: <FontAwesomeIcon icon={faCircleUser} />,
  },
];

export const metadata = {
  description:
    "Kitchen/Food centers management for Hajj: oversee meals, supplies, surplus, and orders. Optimize food preparation, inventory, and logistics for kitchens and food centers serving campaigns and charities.",
};

export const dynamic = "force-dynamic";

export default async function Layout({ children }) {
  const kitchen = await getUser();
  const meals = await getKitchenMeals(kitchen?.data?._id);
  const kitchenSurplus = await getUserSurplus(kitchen?.data?._id);
  const surplusRequests = await getDonatorOrders(kitchen?.data?._id);
  const products = await getProducts("?size=100");
  const productsData = products.data.filter(
    (product) => product?.isActive && !product?.isDeleted
  );

  const orders = await getOrders(kitchen?.data?._id);
  const addresses = await getAddresses();
  const cart = await getKitchenCart();
  const mealsOrder = await getMealsOrdersByKitchenId(kitchen?.data?._id);

  const mealsOrderData = mealsOrder?.data?.filter((request) => request?.isPaid);

  return (
    <ReduxProvider
      initialState={{
        auth: {
          user: kitchen?.data ?? [],
          token: kitchen?.token ?? "",
          error: null,
        },
        meals: { meals: meals?.data ?? [], error: null },
        mealsOrder: { mealsOrder: mealsOrderData ?? [], error: null },
        surplus: { surplus: kitchenSurplus?.data ?? [], error: null },
        surplusRequests: {
          surplusRequests: surplusRequests?.data ?? [],
          error: null,
        },
        products: { products: productsData ?? [], error: null },
        productsOrder: { productsOrder: orders?.data ?? [], error: null },
        addresses: { addresses: addresses?.data ?? [], error: null },
        productsCart: { cart: cart?.success ? cart?.data : [], error: null },
      }}
    >
      <HydrateKitchenData
        kitchen={kitchen}
        surplus={kitchenSurplus.data}
        surplusRequests={surplusRequests.data}
        meals={meals.data}
        mealsOrder={mealsOrderData}
        products={productsData}
        addresses={addresses.data}
        productsOrder={orders.data}
        cart={cart.success ? cart.data : []}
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
