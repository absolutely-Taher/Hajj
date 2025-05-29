import CampaignHeader from "../_components/CampaignHeader";
import HydrateUser from "../_components/HydrateUser";
import { getUser } from "../_lib/api/authAPI";

export default async function Layout({ children }) {
  const user = await getUser();

  return (
    <>
      <HydrateUser user={user} />

      <div className="">
        <CampaignHeader />

        <main className="rtl custom-container relative mx-auto mb-6 px-2 pt-5 sm:px-4 sm:pt-8">
          {children}
        </main>
      </div>
    </>
  );
}
