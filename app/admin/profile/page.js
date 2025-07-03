"use client";

import ProfileDetails from "@/app/_components/ProfileDetails";

export default function Page() {
  return (
    <div className="flex flex-col-reverse lg:flex-row gap-6">
      <ProfileDetails />
    </div>
  );
}
