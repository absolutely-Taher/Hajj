"use client";

import { useSearchParams } from "next/navigation";
import { useMemo } from "react";
import { useSelector } from "react-redux";
import FiltersAndSoretrs from "../_components/FiltersAndSorters";
import IncomingDonationsList from "../_components/IncomingDonationsList";
import Pagination from "../_components/Pagination";

const surplus = [
  {
    _id: "68459d37746bf9d1f13997be",
    description: "فائض جديد جدا: 5 كيلو أرز - 5 كيلو طماطم",
    title: "فائض أرز وطماطم",
    userId: "6825a2d50d1c1398ecc68596",
    images: [
      {
        secure_url:
          "https://res.cloudinary.com/dcgq0qrza/image/upload/v1749392695/Igatha/Public/Surpluses/cv2nf0amiiqcruqkvdzb.jpg",
        public_id: "Igatha/Public/Surpluses/cv2nf0amiiqcruqkvdzb",
        _id: "68459d37746bf9d1f13997bf",
        id: "68459d37746bf9d1f13997bf",
      },
      {
        secure_url:
          "https://res.cloudinary.com/dcgq0qrza/image/upload/v1749392826/Igatha/Public/Surpluses/ybcf7bcedgye7jj1aqsr.jpg",
        public_id: "Igatha/Public/Surpluses/ybcf7bcedgye7jj1aqsr",
        _id: "68459dba746bf9d1f13997c8",
        id: "68459dba746bf9d1f13997c8",
      },
    ],
    isActive: true,
    createdAt: "2025-06-08T14:24:55.207Z",
    updatedAt: "2025-06-08T14:32:01.321Z",
    adminNotes: "انا عايز اقولك حاجة",
    userData: {
      _id: "6825a2d50d1c1398ecc68596",
      name: "Supplier #0",
      rating: 4.5,
    },
    id: "68459d37746bf9d1f13997be",
  },
  {
    _id: "6855d5f3416b9eb22cc13a98",
    title: "فائض لحوم وخضروات",
    description: "كمية كبيرة من اللحوم الطازجة والخضروات المتنوعة",
    userId: "682c5bc1d018cafe0a7a36ef",
    images: [
      {
        secure_url:
          "https://res.cloudinary.com/dcgq0qrza/image/upload/v1750455794/Igatha/Public/Surpluses/wuzmfujdcavbxdzacsal.png",
        public_id: "Igatha/Public/Surpluses/wuzmfujdcavbxdzacsal",
        _id: "6855d5f3416b9eb22cc13a99",
        id: "6855d5f3416b9eb22cc13a99",
      },
    ],
    isActive: true,
    createdAt: "2025-06-20T21:43:15.183Z",
    updatedAt: "2025-06-20T21:43:15.183Z",
    userData: {
      _id: "682c5bc1d018cafe0a7a36ef",
      name: "Kitchen #0",
      rating: 3.8,
    },
    id: "6855d5f3416b9eb22cc13a98",
  },
];

export default function Page() {
  const surplus = useSelector((state) => state.surplus.surplus);

  const searchParams = useSearchParams();

  const searchTerm = searchParams.get("search") || "";
  const rating = searchParams.get("rating");
  const sortBy = searchParams.get("sortBy") || "date_desc";

  const filters = useMemo(() => {
    return { rating: rating ? Number(rating) : null };
  }, [rating]);

  const filteredData = useMemo(() => {
    let result = [...surplus];

    // Apply search filter (title, description, user name)
    if (searchTerm) {
      const searchLower = searchTerm.toLowerCase();
      result = result.filter(
        (donation) =>
          donation.title?.toLowerCase().includes(searchLower) ||
          donation.description.toLowerCase().includes(searchLower) ||
          donation.userData?.name.toLowerCase().includes(searchLower)
      );
    }

    // Apply rating filter
    if (filters.rating) {
      result = result.filter(
        (donation) => (donation.userData?.rating || 0) >= filters.rating
      );
    }

    // Apply sorting
    switch (sortBy) {
      case "date_desc":
        result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        break;
      case "date_asc":
        result.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
        break;
      case "rating_desc":
        result.sort(
          (a, b) => (b.userData?.rating || 0) - (a.userData?.rating || 0)
        );
        break;
      case "rating_asc":
        result.sort(
          (a, b) => (a.userData?.rating || 0) - (b.userData?.rating || 0)
        );
        break;
      default:
        break;
    }

    return result;
  }, [searchTerm, filters, sortBy, surplus]);

  const sorters = [
    { value: "date_desc", label: "الأحدث أولاً" },
    { value: "date_asc", label: "الأقدم أولاً" },
    { value: "rating_desc", label: "الأعلى تقييماً" },
    { value: "rating_asc", label: "الأقل تقييماً" },
  ];
  const itemsPerPage = 3;
  const page = Number(searchParams.get("page")) || 1;
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const paginatedData = filteredData.slice(
    (page - 1) * itemsPerPage,
    page * itemsPerPage
  );
  return (
    <div className="rtl mb-8 mt-3">
      {/* Header with filters */}
      <FiltersAndSoretrs
        includeSearch={true}
        ratings={true}
        sorters={sorters}
      />

      {/* Main Content */}
      <div className="flex justify-between items-center my-4">
        <h2 className="text-lg font-bold text-secondary-800">
          قائمة التبرعات المتاحة
        </h2>
        <span className="text-sm text-gray-500">
          إجمالي: {filteredData.length}
        </span>
      </div>

      <IncomingDonationsList donations={paginatedData} />

      <Pagination
        totalPages={totalPages}
        totalItems={filteredData.length}
        itemsPerPage={itemsPerPage}
        className="mt-4"
      />
    </div>
  );
}
