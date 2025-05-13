import CampaignHeader from "../_components/CampaignHeader";

export default function Layout({ children }) {
  return (
    <div className="">
      <CampaignHeader />

      <main className="rtl custom-container mx-auto mb-6 px-2 pt-5 sm:px-4 sm:pt-8">
        {children}
      </main>
    </div>
  );
}
