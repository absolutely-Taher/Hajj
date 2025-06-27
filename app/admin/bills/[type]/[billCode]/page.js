import MealOrderDetails from "@/app/_components/MealOrderDetails";
import ProductOrderDetails from "@/app/_components/ProductOrderDetails";
import SurplusOrderDetails from "@/app/_components/SurplusOrderDetails";
import { getOrderByCode as getMealOrderByCode } from "@/app/_lib/api/campaignOrderAPI";
import { getOrderByCode as getSurplusOrderByCode } from "@/app/_lib/api/charityOrderAPI";
import { getOrderByCode as getProductOrderByCode } from "@/app/_lib/api/kitchenOrderAPI";

export default async function Page({ params }) {
  const { type, billCode } = await params;

  let order;
  if (type === "meal-order") order = (await getMealOrderByCode(billCode)).data;
  else if (type === "product-order")
    order = (await getProductOrderByCode(billCode)).data;
  else if (type === "surplus-order")
    order = (await getSurplusOrderByCode(billCode)).data;

  if (type === "meal-order") return <MealOrderDetails order={order} />;
  if (type === "product-order") return <ProductOrderDetails order={order} />;
  if (type === "surplus-order") return <SurplusOrderDetails order={order} />;
}
