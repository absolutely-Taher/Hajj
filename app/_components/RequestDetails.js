"use client";

import { useState } from "react";
import Tag from "./Tag";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCalendarAlt,
  faClock,
  faEnvelope,
  faLocationDot,
  faPhone,
  faUser,
  faUserGroup,
} from "@fortawesome/free-solid-svg-icons";
import Button from "./Button";
import Image from "next/image";

export default function RequestDetails({ requestDetails }) {
  const [activeTab, setActiveTab] = useState("details");

  return (
    <>
      {/* Tabs Navigation */}
      <div className="border-b border-gray-200 mb-6 lg:hidden">
        <nav
          className="flex space-x-6 rtl:space-x-reverse"
          aria-label="تفاصيل الطلب"
        >
          <button
            onClick={() => setActiveTab("details")}
            className={`py-3 px-1 border-b-2 font-medium text-sm ${
              activeTab === "details"
                ? "border-primary-500 text-primary-500"
                : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
            }`}
            aria-current={activeTab === "details" ? "page" : undefined}
          >
            تفاصيل الطلب
          </button>

          <button
            onClick={() => setActiveTab("campaign")}
            className={`py-3 px-1 border-b-2 font-medium text-sm ${
              activeTab === "campaign"
                ? "border-primary-500 text-primary-500"
                : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
            }`}
            aria-current={activeTab === "campaign" ? "page" : undefined}
          >
            معلومات الحملة
          </button>
        </nav>
      </div>

      {/* Main content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left column - Meal details */}
        <section
          className={`lg:col-span-2 ${
            activeTab === "campaign" ? "hidden lg:block" : ""
          }`}
        >
          <article className="bg-white rounded-lg shadow-sm p-6 mb-6">
            <h2 className="text-xl font-bold text-secondary-800 mb-4">
              تفاصيل الوجبة
            </h2>

            <div className="flex flex-col md:flex-row gap-6">
              <div className="md:w-1/3 relative">
                <figure className="aspect-square relative rounded-lg overflow-hidden">
                  <Image
                    src={requestDetails.meal.image}
                    alt={requestDetails.meal.name}
                    fill
                    className="object-cover"
                  />
                </figure>
              </div>

              <div className="md:w-2/3">
                <h3 className="text-lg font-semibold text-secondary-800 mb-2">
                  {requestDetails.meal.name}
                </h3>

                <p className="text-gray-600 mb-4">
                  {requestDetails.meal.description}
                </p>

                <div className="flex flex-wrap gap-1 mb-4">
                  {requestDetails.meal.tags.map((tag, index) => (
                    <Tag key={index} label={tag} />
                  ))}
                </div>

                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <span className="text-sm text-gray-500 block">
                      السعر للوحدة:
                    </span>
                    <span className="font-semibold text-secondary-800">
                      {requestDetails.meal.price.toFixed(2)} ر.س
                    </span>
                  </div>

                  <div>
                    <span className="text-sm text-gray-500 block">الكمية:</span>
                    <span className="font-semibold text-secondary-800">
                      {requestDetails.quantity} وجبة
                    </span>
                  </div>

                  <div className="col-span-2">
                    <span className="text-sm text-gray-500 block">
                      السعر الإجمالي:
                    </span>
                    <span className="font-bold text-primary-600 text-lg">
                      {requestDetails.totalPrice.toFixed(2)} ر.س
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </article>

          <article className="bg-white rounded-lg shadow-sm p-6 mb-6">
            <h2 className="text-xl font-bold text-secondary-800 mb-4">
              تفاصيل التسليم
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h3 className="text-md font-medium text-gray-500 mb-1">
                  تاريخ التسليم المتوقع:
                </h3>
                <p className="font-semibold text-secondary-800 flex items-center">
                  <FontAwesomeIcon
                    icon={faCalendarAlt}
                    className="ml-2 text-primary-400"
                  />
                  {requestDetails.expectedDelivery}
                </p>
              </div>

              <div>
                <h3 className="text-md font-medium text-gray-500 mb-1">
                  وقت التسليم:
                </h3>
                <p className="font-semibold text-secondary-800 flex items-center">
                  <FontAwesomeIcon
                    icon={faClock}
                    className="ml-2 text-primary-400"
                  />
                  {requestDetails.deliveryTime}
                </p>
              </div>

              <div className="md:col-span-2">
                <h3 className="text-md font-medium text-gray-500 mb-1">
                  العنوان:
                </h3>
                <p className="font-semibold text-secondary-800 flex items-center">
                  <FontAwesomeIcon
                    icon={faLocationDot}
                    className="ml-2 text-primary-400"
                  />
                  {requestDetails.campaign.location}
                </p>
              </div>
            </div>
          </article>

          <article className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-xl font-bold text-secondary-800 mb-4">
              طلبات خاصة
            </h2>
            <p className="text-gray-700 bg-gray-50 p-4 rounded-lg">
              {requestDetails.meal.specialRequests || "لا توجد طلبات خاصة"}
            </p>
          </article>
        </section>

        {/* Right column - Campaign details */}
        <section className={activeTab === "details" ? "hidden lg:block" : ""}>
          <article className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center gap-4 mb-6">
              <div className="relative w-16 h-16 rounded-full overflow-hidden">
                <Image
                  src={requestDetails.campaign.logo}
                  alt={requestDetails.campaign.name}
                  fill
                  className="object-cover"
                />
              </div>

              <div>
                <h2 className="text-xl font-bold text-secondary-800">
                  {requestDetails.campaign.name}
                </h2>
                <div className="flex items-center gap-1 text-sm text-gray-500">
                  <span className="font-medium text-amber-500">
                    {requestDetails.campaign.rating}
                  </span>
                  <span className="text-gray-400">•</span>
                  <span>
                    طلبات سابقة: {requestDetails.campaign.previousOrders}
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <h3 className="text-md font-medium text-gray-500 mb-1">
                  المسؤول:
                </h3>
                <p className="font-semibold text-secondary-800 flex items-center">
                  <FontAwesomeIcon
                    icon={faUser}
                    className="ml-2 text-primary-400"
                  />
                  {requestDetails.campaign.contactPerson}
                </p>
              </div>

              <div>
                <h3 className="text-md font-medium text-gray-500 mb-1">
                  رقم الهاتف:
                </h3>
                <p className="font-semibold text-secondary-800 flex items-center">
                  <FontAwesomeIcon
                    icon={faPhone}
                    className="ml-2 text-primary-400"
                  />
                  <a
                    href={`tel:${requestDetails.campaign.phone}`}
                    className="hover:text-primary-500"
                  >
                    {requestDetails.campaign.phone}
                  </a>
                </p>
              </div>

              <div>
                <h3 className="text-md font-medium text-gray-500 mb-1">
                  البريد الإلكتروني:
                </h3>
                <p className="font-semibold text-secondary-800 flex items-center">
                  <FontAwesomeIcon
                    icon={faEnvelope}
                    className="ml-2 text-primary-400"
                  />
                  <a
                    href={`mailto:${requestDetails.campaign.email}`}
                    className="hover:text-primary-500"
                  >
                    {requestDetails.campaign.email}
                  </a>
                </p>
              </div>

              <div>
                <h3 className="text-md font-medium text-gray-500 mb-1">
                  عدد الحجاج:
                </h3>
                <p className="font-semibold text-secondary-800 flex items-center">
                  <FontAwesomeIcon
                    icon={faUserGroup}
                    className="ml-2 text-primary-400"
                  />
                  {requestDetails.campaign.pilgrims} حاج
                </p>
              </div>

              <div>
                <h3 className="text-md font-medium text-gray-500 mb-1">
                  العنوان:
                </h3>
                <p className="font-semibold text-secondary-800 flex items-center">
                  <FontAwesomeIcon
                    icon={faLocationDot}
                    className="ml-2 text-primary-400"
                  />
                  {requestDetails.campaign.location}
                </p>
              </div>
            </div>
          </article>

          <article className="bg-white rounded-lg shadow-sm p-6 mt-6">
            <h2 className="text-xl font-bold text-secondary-800 mb-4">
              معلومات الدفع
            </h2>

            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-500">طريقة الدفع:</span>
                <span className="font-medium">
                  {requestDetails.payment.method}
                </span>
              </div>

              <div className="flex justify-between">
                <span className="text-gray-500">حالة الدفع:</span>
                <span className="font-medium text-green-600">
                  {requestDetails.payment.status}
                </span>
              </div>

              <div className="flex justify-between">
                <span className="text-gray-500">رقم العملية:</span>
                <span className="font-medium">
                  {requestDetails.payment.transactionId}
                </span>
              </div>

              <div className="mt-4 pt-4 border-t border-gray-200 flex justify-center">
                <Button
                  type="custom"
                  classes="bg-gray-50 text-gray-700 hover:bg-gray-100 w-full"
                >
                  عرض إيصال الدفع
                </Button>
              </div>
            </div>
          </article>
        </section>
      </div>
    </>
  );
}
