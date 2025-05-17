"use client";

import {
  faArrowRightArrowLeft,
  faBan,
  faBox,
  faCalendarDay,
  faCheckCircle,
  faChevronDown,
  faClock,
  faClockRotateLeft,
  faEye,
  faFilter,
  faLocationDot,
  faNoteSticky,
  faSearch,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import Button from "../../_components/Button";

// Sample data for meal requests
const supplyRequests = [
  {
    id: 1,
    foodCenter: "إسم المورد",
    foodCenterLogo: "/default-user.svg",
    supplyName: "وجبة إفطار عربية",
    quantity: 250,
    servingDate: "2023-06-15",
    servingTime: "18:30",
    location: "منى - مخيم 42",
    status: "pending",
    specialRequirements: "هنا يضع مركز الإعاشة ملاحظات خاصة بالطلب",
    requestDate: "2023-05-28",
  },
  {
    id: 2,
    foodCenter: "إسم المورد",
    foodCenterLogo: "/default-user.svg",
    supplyName: "وجبة غداء - دجاج مشوي",
    quantity: 500,
    servingDate: "2023-06-16",
    servingTime: "13:00",
    location: "عرفات - منطقة B",
    status: "approved",
    specialRequirements: "هنا يضع مركز الإعاشة ملاحظات خاصة بالطلب",
    requestDate: "2023-05-20",
  },
  {
    id: 3,
    foodCenter: "إسم المورد",
    foodCenterLogo: "/default-user.svg",
    supplyName: "وجبة عشاء خفيفة",
    quantity: 180,
    servingDate: "2023-06-18",
    servingTime: "03:00",
    location: "المدينة المنورة - الحرم",
    status: "rejected",
    specialRequirements: "هنا يضع مركز الإعاشة ملاحظات خاصة بالطلب",
    requestDate: "2023-05-15",
  },
  {
    id: 4,
    foodCenter: "إسم المورد",
    foodCenterLogo: "/default-user.svg",
    supplyName: "وجبة سحور صحية",
    quantity: 320,
    servingDate: "2023-06-20",
    servingTime: "20:30",
    location: "مزدلفة - قطاع 3",
    status: "pending",
    specialRequirements: "هنا يضع مركز الإعاشة ملاحظات خاصة بالطلب",
    requestDate: "2023-05-30",
  },
  {
    id: 5,
    foodCenter: "إسم المورد",
    foodCenterLogo: "/default-user.svg",
    supplyName: "وجبة غداء - كبسة لحم",
    quantity: 400,
    servingDate: "2023-06-17",
    servingTime: "12:30",
    location: "مكة المكرمة - منطقة الحجون",
    status: "pending",
    specialRequirements: "",
    requestDate: "2023-05-25",
  },
];

export default function Page() {
  const [searchTerm, setSearchTerm] = useState("");
  const [openFilterMenu, setOpenFilterMenu] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [sortBy, setSortBy] = useState("date-new");

  // Filter and sort the meal requests
  const filteredRequests = supplyRequests
    .filter((request) => {
      // Apply search filter
      if (searchTerm) {
        const searchLower = searchTerm.toLowerCase();
        return (
          request.foodCenter.toLowerCase().includes(searchLower) ||
          request.location.toLowerCase().includes(searchLower)
        );
      }
      return true;
    })
    .filter((request) => {
      // Apply status filter
      if (statusFilter === "all") return true;
      return request.status === statusFilter;
    })
    .sort((a, b) => {
      // Apply sorting
      switch (sortBy) {
        case "date-new":
          return new Date(b.requestDate) - new Date(a.requestDate);
        case "date-old":
          return new Date(a.requestDate) - new Date(b.requestDate);
        case "quantity-high":
          return b.quantity - a.quantity;
        case "quantity-low":
          return a.quantity - b.quantity;
        default:
          return 0;
      }
    });

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  const toggleFilterMenu = (menuName) => {
    if (openFilterMenu === menuName) {
      setOpenFilterMenu("");
    } else {
      setOpenFilterMenu(menuName);
    }
  };

  const handleStatusFilterChange = (status) => {
    setStatusFilter(status);
    setOpenFilterMenu("");
  };

  const handleSortChange = (sort) => {
    setSortBy(sort);
    setOpenFilterMenu("");
  };

  const resetFilters = () => {
    setStatusFilter("all");
    setSortBy("date-new");
    setSearchTerm("");
  };

  // Status badge colors and text
  const getStatusInfo = (status) => {
    switch (status) {
      case "pending":
        return {
          color: "bg-yellow-100 text-yellow-700",
          icon: faClockRotateLeft,
          text: "قيد الانتظار",
        };
      case "approved":
        return {
          color: "bg-green-100 text-green-700",
          icon: faCheckCircle,
          text: "تمت الموافقة",
        };
      case "rejected":
        return {
          color: "bg-red-100 text-red-700",
          icon: faBan,
          text: "تم الرفض",
        };
      default:
        return {
          color: "bg-gray-100 text-gray-700",
          icon: faClockRotateLeft,
          text: "قيد الانتظار",
        };
    }
  };

  // Format date to display in a more readable format
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("ar-SA", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <div className="rtl mb-8 mt-3">
      <h1 className="text-2xl font-bold text-primary-500 mb-6">
        طلبات الوجبات
      </h1>

      {/* Filters Header */}
      <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
        {/* Search Bar */}
        <div className="flex items-center bg-gray-100 rounded-lg p-2 mb-4">
          <FontAwesomeIcon icon={faSearch} className="text-gray-400 mr-3" />
          <input
            type="text"
            value={searchTerm}
            onChange={handleSearchChange}
            placeholder="ابحث عن حملة أو موقع..."
            className="flex-1 px-4 py-2 bg-transparent outline-none text-secondary-800"
          />
        </div>

        {/* Filter Controls */}
        <div className="flex flex-wrap gap-2">
          {/* Status Filter */}
          <div className="relative">
            <button
              onClick={() => toggleFilterMenu("status")}
              className="flex items-center gap-1 bg-gray-200 hover:bg-gray-300 cursor-pointer transition-colors px-3 py-2 rounded-md text-sm"
            >
              <FontAwesomeIcon icon={faFilter} />
              <span>حالة الطلب</span>
              <FontAwesomeIcon
                icon={faChevronDown}
                className={`transition-transform ${
                  openFilterMenu === "status" ? "rotate-180" : ""
                }`}
              />
            </button>

            {openFilterMenu === "status" && (
              <div className="absolute top-full right-0 mt-1 z-30 bg-white shadow-md rounded-lg p-3 min-w-44 border border-gray-200">
                <div className="space-y-2">
                  {[
                    { id: "all", label: "جميع الطلبات" },
                    { id: "pending", label: "قيد الانتظار" },
                    { id: "approved", label: "تمت الموافقة" },
                    { id: "rejected", label: "تم الرفض" },
                  ].map((status) => (
                    <div key={status.id} className="flex items-center">
                      <button
                        onClick={() => handleStatusFilterChange(status.id)}
                        className={`flex items-center gap-2 cursor-pointer text-sm py-1 px-2 rounded-md w-full ${
                          statusFilter === status.id
                            ? "bg-primary-100 text-primary-500"
                            : "hover:bg-gray-100"
                        }`}
                      >
                        <span
                          className={`w-4 h-4 rounded-full border mr-2 inline-block relative ${
                            statusFilter === status.id
                              ? "border-primary-500"
                              : "border-gray-400"
                          }`}
                        >
                          {statusFilter === status.id && (
                            <span className="absolute inset-0.5 rounded-full bg-primary-500"></span>
                          )}
                        </span>
                        {status.label}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sort By Filter */}
          <div className="relative">
            <button
              onClick={() => toggleFilterMenu("sortBy")}
              className="flex items-center gap-1 bg-gray-200 hover:bg-gray-300 cursor-pointer transition-colors px-3 py-2 rounded-md text-sm"
            >
              <FontAwesomeIcon
                icon={faArrowRightArrowLeft}
                className="rotate-90"
              />
              <span>ترتيب حسب</span>
              <FontAwesomeIcon
                icon={faChevronDown}
                className={`transition-transform ${
                  openFilterMenu === "sortBy" ? "rotate-180" : ""
                }`}
              />
            </button>

            {openFilterMenu === "sortBy" && (
              <div className="absolute top-full right-0 mt-1 z-30 bg-white shadow-md rounded-lg p-3 min-w-48 border border-gray-200">
                <div className="space-y-2">
                  {[
                    { id: "date-new", label: "تاريخ الطلب: الأحدث" },
                    { id: "date-old", label: "تاريخ الطلب: الأقدم" },
                    {
                      id: "quantity-high",
                      label: "الكمية: من الأعلى إلى الأقل",
                    },
                    {
                      id: "quantity-low",
                      label: "الكمية: من الأقل إلى الأعلى",
                    },
                  ].map((sort) => (
                    <div key={sort.id} className="flex items-center">
                      <button
                        onClick={() => handleSortChange(sort.id)}
                        className={`flex items-center cursor-pointer text-sm py-1 px-2 rounded-md w-full ${
                          sortBy === sort.id
                            ? "bg-primary-100 text-primary-500"
                            : "hover:bg-gray-100"
                        }`}
                      >
                        <span
                          className={`w-4 h-4 rounded-full border mr-2 inline-block relative ${
                            sortBy === sort.id
                              ? "border-primary-500"
                              : "border-gray-400"
                          }`}
                        >
                          {sortBy === sort.id && (
                            <span className="absolute inset-1 rounded-full bg-primary-500"></span>
                          )}
                        </span>
                        {sort.label}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="flex-1"></div>

          {/* Filter menu overlay */}
          {openFilterMenu && (
            <div
              onClick={() => setOpenFilterMenu("")}
              className="fixed inset-0 bg-transparent z-25"
            ></div>
          )}

          {/* Reset Button */}
          <Button
            onClick={resetFilters}
            type="custom"
            classes="border border-primary-500 text-primary-500 hover:bg-primary-500 hover:text-white"
          >
            إعادة ضبط الفلاتر
          </Button>
        </div>

        {/* Active Filters Display */}
        {statusFilter !== "all" && (
          <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-gray-200">
            <div className="text-sm text-gray-500">الفلاتر النشطة:</div>

            {statusFilter !== "all" && (
              <div className="flex items-center gap-1 bg-primary-100 text-primary-500 text-xs px-2 py-1 rounded-full">
                <span>
                  {statusFilter === "pending" && "قيد الانتظار"}
                  {statusFilter === "approved" && "تمت الموافقة"}
                  {statusFilter === "rejected" && "تم الرفض"}
                </span>
                <button
                  onClick={() => handleStatusFilterChange("all")}
                  className="hover:text-primary-600"
                >
                  <FontAwesomeIcon icon={faXmark} />
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Meal Requests List */}
      <div className="mb-4">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-bold text-secondary-800">
            قائمة طلبات الوجبات
          </h2>
          <span className="text-sm text-gray-500">
            إجمالي: {filteredRequests.length}{" "}
            {filteredRequests.length === 1 ? "طلب" : "طلبات"}
          </span>
        </div>

        {filteredRequests.length === 0 ? (
          <div className="bg-white rounded-lg p-8 text-center shadow-sm">
            <p className="text-lg text-secondary-800">
              لا توجد طلبات تطابق معايير البحث
            </p>
            <p className="text-sm text-gray-500 mt-2">
              يرجى تغيير معايير البحث أو الفلترة وإعادة المحاولة
            </p>
          </div>
        ) : (
          <ul className="space-y-4">
            {filteredRequests.map((request) => {
              const statusInfo = getStatusInfo(request.status);

              return (
                <li
                  key={request.id}
                  className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 border border-gray-100"
                >
                  <div className="p-4">
                    <div className="flex items-start lg:items-center flex-col lg:flex-row gap-4">
                      {/* foodCenter Info */}
                      <div className="flex items-center gap-3">
                        <div className="relative h-16 w-16 rounded-full overflow-hidden border-2 border-primary-300">
                          <Image
                            src={request.foodCenterLogo}
                            width={64}
                            height={64}
                            alt={`شعار ${request.foodCenter}`}
                            className="object-cover"
                          />
                        </div>
                        <div>
                          <h3 className="font-bold text-lg text-secondary-800">
                            {request.foodCenter}
                          </h3>
                          <div
                            className={`px-2 py-1 mt-1 rounded-full text-xs inline-flex items-center gap-1 ${statusInfo.color}`}
                          >
                            <FontAwesomeIcon icon={statusInfo.icon} />
                            <span>{statusInfo.text}</span>
                          </div>
                        </div>
                      </div>

                      <div className="bg-gray-100 h-12 w-0.5 hidden lg:block" />

                      {/* Meal Details */}
                      <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-3 w-full lg:w-auto">
                        <div className="flex flex-col">
                          <span className="text-xs text-gray-500 flex items-center gap-1">
                            <FontAwesomeIcon
                              icon={faNoteSticky}
                              className="text-primary-400"
                            />
                            اسم الإمداد
                          </span>
                          <span className="font-medium">
                            {request.supplyName}
                          </span>
                        </div>

                        <div className="flex flex-col">
                          <span className="text-xs text-gray-500 flex items-center gap-1">
                            <FontAwesomeIcon
                              icon={faBox}
                              className="text-primary-400"
                            />
                            الكمية
                          </span>
                          <span className="font-medium">
                            {request.quantity} وجبة
                          </span>
                        </div>

                        <div className="flex flex-col">
                          <span className="text-xs text-gray-500 flex items-center gap-1">
                            <FontAwesomeIcon
                              icon={faCalendarDay}
                              className="text-primary-400"
                            />
                            تاريخ الطلب
                          </span>
                          <span className="font-medium">
                            {/* {formatDate(request.servingDate)} */}
                            {request.servingDate}
                          </span>
                        </div>

                        <div className="flex flex-col">
                          <span className="text-xs text-gray-500 flex items-center gap-1">
                            <FontAwesomeIcon
                              icon={faClock}
                              className="text-primary-400"
                            />
                            وقت الطلب
                          </span>
                          <span className="font-medium">
                            {request.servingTime}
                          </span>
                        </div>

                        <div className="flex flex-col">
                          <span className="text-xs text-gray-500 flex items-center gap-1">
                            <FontAwesomeIcon
                              icon={faLocationDot}
                              className="text-primary-400"
                            />
                            الموقع
                          </span>
                          <span className="font-medium">
                            {request.location}
                          </span>
                        </div>

                        <>
                          {/* <div className="flex flex-col md:col-span-1">
                          <span className="text-xs text-gray-500 flex items-center gap-1">
                            <FontAwesomeIcon
                              icon={faCalendarDay}
                              className="text-primary-400"
                            />
                            تاريخ الطلب
                          </span>
                          <span className="font-medium"> */}
                          {/* {formatDate(request.requestDate)} */}
                          {/* {request.requestDate}
                          </span>
                        </div> */}
                        </>
                      </div>

                      {/* Action Button */}
                      <div className="w-full lg:w-auto flex justify-end">
                        <Link href={`/supplyer/requests/${request.id}`}>
                          <Button
                            type="regular"
                            size="md"
                            classes="whitespace-nowrap"
                          >
                            <FontAwesomeIcon icon={faEye} />
                            <span>عرض التفاصيل</span>
                          </Button>
                        </Link>
                      </div>
                    </div>

                    {/* Special Requirements */}
                    {request.specialRequirements && (
                      <div className="mt-3 pt-3 border-t border-gray-100">
                        <span className="text-xs text-gray-500 mb-1 block">
                          متطلبات خاصة:
                        </span>
                        <p className="text-sm text-secondary-800 bg-gray-50 p-2 rounded">
                          {request.specialRequirements}
                        </p>
                      </div>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}
