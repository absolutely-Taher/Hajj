import CampaignHeader from "../_components/CampaignHeader";
import HydrateCampaignData from "../_components/HydrateCampaignData";
import { ReduxProvider } from "../_lib/_store/provider";
import { getUser } from "../_lib/api/authAPI";

export const dynamic = "force-dynamic";

export default async function Layout({ children }) {
  const campaign = await getUser();
  // const meals = await getMeals();

  return (
    <ReduxProvider
      initialState={{
        // meals: { meals: meals.data, error: null },
        auth: { user: campaign, error: null },
      }}
    >
      <HydrateCampaignData campaign={campaign} />

      <div className="">
        <CampaignHeader />

        <main className="rtl custom-container relative mx-auto mb-6 px-2 pt-5 sm:px-4 sm:pt-8">
          {children}
        </main>
      </div>
    </ReduxProvider>
  );
}
