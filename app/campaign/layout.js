import CampaignHeader from "../_components/CampaignHeader";
import HydrateCampaignData from "../_components/HydrateCampaignData";
import { ReduxProvider } from "../_lib/_store/provider";
import { getAddresses } from "../_lib/api/addressAPI";
import { getUser } from "../_lib/api/authAPI";
import { getOrders } from "../_lib/api/campaignOrderAPI";
import { getCampaignCart } from "../_lib/api/mealCartAPI";
import { getMeals } from "../_lib/api/mealsAPI";

export const dynamic = "force-dynamic";

export const metadata = {
  description:
    "Manage Hajj campaign operations, meals, orders, and addresses. Streamline logistics, food distribution, and real-time order tracking for campaign organizers. B2B platform for efficient campaign management.",
};

export default async function Layout({ children }) {
  const campaign = await getUser();
  const cart = await getCampaignCart();
  const meals = await getMeals();
  const mealsData = meals.data.filter(
    (meal) => meal.isActive && !meal.isDeleted
  );

  const orders = await getOrders(campaign?.data?._id);
  const addresses = await getAddresses();

  return (
    <ReduxProvider
      initialState={{
        meals: { meals: mealsData, error: null },
        auth: { user: campaign.data, token: campaign.token, error: null },
        orders: { orders: orders.data, error: null },
        addresses: { addresses: addresses.data, error: null },
        mealsCart: { cart: cart.success ? cart.data : {}, error: null },
      }}
    >
      <HydrateCampaignData
        meals={mealsData}
        campaign={campaign}
        orders={orders.data}
        addresses={addresses.data}
        cart={cart.success ? cart.data : {}}
      />

      <div>
        <CampaignHeader />

        <main className="rtl custom-container relative mx-auto mt-24 mb-6 px-2 ">
          {/*  pt-5 sm:px-4 sm:pt-8 */}
          {children}
        </main>
      </div>
    </ReduxProvider>
  );
}
