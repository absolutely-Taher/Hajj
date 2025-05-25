import ProfileDetails from "@/app/_components/ProfileDetails";
import ProfileOverview from "@/app/_components/ProfileOverview";

export default function Page() {
  return (
    <div className="space-y-3">
      <ProfileOverview />

      <ProfileDetails />
    </div>
  );
}
