import MealOrderDetails from "@/app/_components/MealOrderDetails";
import ProductOrderDetails from "@/app/_components/ProductOrderDetails";
import SurplusOrderDetails from "@/app/_components/SurplusOrderDetails";
import { getOrderByCode as getMealOrderByCode } from "@/app/_lib/api/campaignOrderAPI";
import { getOrderByCode as getSurplusOrderByCode } from "@/app/_lib/api/charityOrderAPI";
import { getOrderByCode as getProductOrderByCode } from "@/app/_lib/api/kitchenOrderAPI";
import { faChevronLeft } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";

export default async function Page({ params }) {
  const resolvedParams = await params;
  const { type, billCode } = resolvedParams;

  let order;
  if (type === "meal-order") order = (await getMealOrderByCode(billCode)).data;
  else if (type === "product-order")
    order = (await getProductOrderByCode(billCode)).data;
  else if (type === "surplus-order")
    order = (await getSurplusOrderByCode(billCode)).data;

  return (
    <div className="p-4">
      <nav className="text-green-600 hover:underline text-sm mb-4">
        <Link href="/admin/bills">
          <span className="ml-1">رجوع لقائمة الفواتير</span>
          <FontAwesomeIcon icon={faChevronLeft} />
        </Link>
      </nav>

      {type === "meal-order" && <MealOrderDetails order={order} />}
      {type === "product-order" && <ProductOrderDetails order={order} />}
      {type === "surplus-order" && <SurplusOrderDetails order={order} />}
    </div>
  );
}
