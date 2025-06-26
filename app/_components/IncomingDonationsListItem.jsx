"use client";

import {
  faBoxesStacked,
  faCalendarDays,
  faClock,
  faStore,
  faTruckLoading,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { format } from "date-fns";
import Link from "next/link";
import { useState } from "react";
import ImageSlider from "./ImageSlider";
import SurplusOrderButton from "./SurplusOrderButton";

function IncomingDonationsListItem({ donation }) {
  const [isExpanded, setIsExpanded] = useState(false);

  // Calculate how long ago the donation was made
  const getTimeAgo = (dateString) => {
    const donationDate = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - donationDate);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 0) {
      return "اليوم";
    } else if (diffDays === 1) {
      return "الأمس";
    } else if (diffDays === 2) {
      return "يومين";
    } else if (diffDays < 7) {
      return `منذ ${diffDays} أيام`;
    } else if (diffDays < 30) {
      const weeks = Math.floor(diffDays / 7);
      return `منذ ${
        weeks === 1 ? "أسبوع" : weeks === 2 ? "أسبوعين" : `أسابيع ${weeks}`
      }`;
    } else if (diffDays < 365) {
      const months = Math.floor(diffDays / 30);
      return `منذ ${
        months === 1 ? "شهر" : months === 2 ? "شهرين" : `أشهر ${months}`
      }`;
    } else {
      const years = Math.floor(diffDays / 365);
      return `منذ ${
        years === 1 ? "سنة" : years === 2 ? "سنتين" : `سنين ${years}`
      }`;
    }
  };

  const user = donation.userData;
  const donorType = user?.role === "Supplier" ? "مورد" : "مطبخ";
  const images = donation.images.map((image) => image.secure_url);

  return (
    <li className="bg-white rounded-lg overflow-hidden transition-all duration-300 border border-gray-100 hover:bg-gray-200 hover:border-primary-300 group">
      <ImageSlider images={images} showThumbnails={false} />

      <div>
        <Link href={`/charity/${donation._id}`}>
          {/* Donation header with donor info */}
          <div className="relative">
            {/* Time badge */}
            <div className="absolute top-3 left-3 bg-white bg-opacity-90 text-xs text-gray-600 px-2 py-1 rounded-full flex items-center gap-1 z-10">
              <FontAwesomeIcon icon={faClock} className="text-primary-400" />
              <span>{getTimeAgo(donation.createdAt)}</span>
            </div>

            <div className="p-4 pb-0 space-y-1">
              <h3 className="font-bold text-secondary-800 transition-all duration-300 text-lg">
                {user?.name}
              </h3>

              <div className="flex items-center gap-2 text-xs text-gray-500 ">
                <FontAwesomeIcon icon={faCalendarDays} />
                <span>{format(donation.createdAt, "d MMM, yyyy")}</span>
              </div>

              <div className="bg-primary-200 w-fit text-xs text-primary-500 px-2.5 py-1 rounded-full flex items-center gap-1 z-10">
                <FontAwesomeIcon
                  icon={donorType === "مورد" ? faTruckLoading : faStore}
                  className="text-primary-500"
                />
                <span>{donorType}</span>
              </div>
            </div>
          </div>

          {/* Donation content */}
          <div className="p-4 pt-3">
            <h4 className="font-semibold text-secondary-800 mb-2">
              {donation.title}
            </h4>

            <div className="mb-3">
              <div className="flex items-center gap-2 text-primary-500 font-semibold mb-2 text-sm">
                <FontAwesomeIcon icon={faBoxesStacked} />
                <span>محتويات التبرع</span>
              </div>

              <div
                className={`bg-gray-50 rounded-lg p-3 text-secondary-800 transition-all duration-300 ${
                  isExpanded ? "max-h-60" : "max-h-16 overflow-hidden"
                }`}
              >
                {donation.description}
                {!isExpanded && donation.description?.length > 60 && (
                  <div className="absolute bottom-0 left-0 right-0 h-4 bg-gradient-to-t from-gray-50 to-transparent"></div>
                )}
              </div>

              {donation.description?.length > 60 && (
                <button
                  onClick={() => setIsExpanded(!isExpanded)}
                  className="text-primary-400 text-xs mt-2 hover:text-primary-500 flex items-center gap-1 font-medium"
                >
                  {isExpanded ? "عرض أقل" : "عرض المزيد"}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className={`transition-transform duration-300 ${
                      isExpanded ? "rotate-180" : ""
                    }`}
                  >
                    <polyline points="6 9 12 15 18 9"></polyline>
                  </svg>
                </button>
              )}
            </div>

            {/* Action button 
        
         mt-4 cursor-pointer flex items-center justify-center gap-2 rounded-lg py-2.5 text-white transition-all duration-300 hover:bg-primary-500 hover:shadow-md hover:shadow-primary-100 bg-primary-400

         */}
          </div>
        </Link>
      </div>

      <div className="p-4 pt-2">
        <SurplusOrderButton surplusID={donation.id} />
      </div>
    </li>
  );
}

export default IncomingDonationsListItem;
