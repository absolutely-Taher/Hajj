import Sidebar from "../_components/Sidebar";

import {
  faBoxesStacked,
  faChartLine,
  faCircleUser,
  faFileMedical,
  faTableList,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Header from "../_components/Header";
import HydrateSupplierData from "../_components/HydrateSupplierData";
import { ReduxProvider } from "../_lib/_store/provider";
import { getUser } from "../_lib/api/authAPI";
import { getDonatorOrders } from "../_lib/api/charityOrderAPI";
import { getSupplierProducts } from "../_lib/api/productAPI";
import { getRequests } from "../_lib/api/supplierRequestsAPI";
import { getUserSurplus } from "../_lib/api/surplusAPI";

export const dynamic = "force-dynamic";

export const metadata = {
  description:
    "Supplier portal for Hajj: manage products, supply requests, surplus, and orders. Connect with campaigns, kitchens/food centers, and charities to streamline supply chain and logistics operations.",
};

const links = [
  {
    href: "/supplier",
    label: "لوحة التحكم",
    icon: <FontAwesomeIcon icon={faChartLine} />,
  },
  {
    href: "/supplier/supplies-list",
    label: "قائمة الموارد",
    icon: <FontAwesomeIcon icon={faTableList} />,
  },
  {
    href: "/supplier/requests",
    label: "طلبات الموارد",
    icon: <FontAwesomeIcon icon={faFileMedical} />,
  },
  {
    href: "/supplier/leftovers",
    label: "قائمة الفائض",
    icon: <FontAwesomeIcon icon={faBoxesStacked} />,
  },
  {
    href: "/supplier/surplus-requests",
    label: "طلبات الفائض",
    icon: <FontAwesomeIcon icon={faFileMedical} />,
  },
  {
    href: "/supplier/profile",
    label: "الحساب",
    icon: <FontAwesomeIcon icon={faCircleUser} />,
  },
];

export default async function Layout({ children }) {
  const supplier = await getUser();

  const products = await getSupplierProducts(supplier?.data?._id);
  const surplus = await getUserSurplus(supplier?.data?._id);
  const surplusRequests = await getDonatorOrders(supplier?.data?._id);
  const requests = await getRequests(supplier?.data?._id);
  const requestsData =
    requests?.data?.filter((request) => request?.orderData?.isPaid) || [];

  return (
    <ReduxProvider
      initialState={{
        products: { products: products.data, error: null },
        auth: { user: supplier.data, token: supplier.token, error: null },
        surplus: { surplus: surplus.data, error: null },
        surplusRequests: { surplusRequests: surplusRequests.data, error: null },
        requests: { requests: requestsData, error: null },
      }}
    >
      <HydrateSupplierData
        surplus={surplus.data}
        surplusRequests={surplusRequests.data}
        supplier={supplier}
        products={products.data}
        requests={requestsData}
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
