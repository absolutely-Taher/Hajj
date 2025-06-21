"use client";

import IncomingDonationsListItem from "./IncomingDonationsListItem";

function IncomingDonationsList({ donations }) {
  return (
    <div className="mb-4">
      {donations.length === 0 ? (
        <div className="bg-white rounded-lg p-8 text-center shadow-sm">
          <p className="text-lg text-secondary-800">
            لا توجد تبرعات تطابق معايير البحث
          </p>
          <p className="text-sm text-gray-500 mt-2">
            يرجى تغيير معايير البحث أو الفلترة وإعادة المحاولة
          </p>
        </div>
      ) : (
        <ul className="grid grid-cols-1 gap-4 lg:grid-cols-2 lg:gap-6 xl:grid-cols-3">
          {donations.map((donation) => (
            <IncomingDonationsListItem key={donation._id} donation={donation} />
          ))}
        </ul>
      )}
    </div>
  );
}

export default IncomingDonationsList;
