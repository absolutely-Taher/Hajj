"use client";

import { faLocationDot, faPhone } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import Button from "./Button";
import Tag from "./Tag";

export default function RequestDetails({ meal }) {
  const [activeTab, setActiveTab] = useState("details");

  const pathname = usePathname();
  const seller = pathname.split("/")[1];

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
                ? "border-primary-500 cursor-pointer text-primary-500"
                : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
            }`}
            aria-current={activeTab === "details" ? "page" : undefined}
          >
            تفاصيل الطلب
          </button>

          <button
            onClick={() => setActiveTab(seller)}
            className={`py-3 px-1 border-b-2 font-medium text-sm ${
              activeTab === seller
                ? "border-primary-500 cursor-pointer text-primary-500"
                : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
            }`}
            aria-current={activeTab === seller ? "page" : undefined}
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
            activeTab === seller ? "hidden lg:block" : ""
          }`}
        >
          <article className="bg-white rounded-lg shadow-sm p-6 mb-6">
            <h2 className="text-xl font-bold text-secondary-800 mb-4">
              تفاصيل الوجبات
            </h2>

            {meal?.orderItems?.map((item) => (
              <div key={item?.id} className="flex flex-col md:flex-row gap-6">
                <div className="md:w-1/3">
                  <figure className="aspect-square relative rounded-lg overflow-hidden">
                    <Image
                      src={item?.image}
                      alt={item?.title}
                      fill
                      className="object-cover"
                    />
                  </figure>
                </div>

                <div className="md:w-2/3">
                  <h3 className="text-lg font-semibold text-secondary-800 mb-2">
                    {item?.title}
                  </h3>

                  <p className="text-gray-600 mb-4">{item?.desc}</p>

                  <div className="flex flex-wrap gap-1 mb-4">
                    {item?.tags?.map((tag, index) => (
                      <Tag key={index} label={tag} />
                    ))}
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div>
                      <span className="text-sm text-gray-500 block">
                        السعر للوحدة:
                      </span>
                      <span className="font-semibold text-secondary-800">
                        {item?.price?.toFixed(2)} ر.س
                      </span>
                    </div>

                    <div>
                      <span className="text-sm text-gray-500 block">
                        الكمية:
                      </span>
                      <span className="font-semibold text-secondary-800">
                        {item?.quantity} وجبة
                      </span>
                    </div>

                    <div className="col-span-2">
                      <span className="text-sm text-gray-500 block">
                        السعر الإجمالي:
                      </span>
                      <span className="font-bold text-primary-600 text-lg">
                        {(item?.price * item?.quantity)?.toFixed(2)} ر.س
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </article>

          <article className="bg-white rounded-lg shadow-sm p-6 mb-6">
            <h2 className="text-xl font-bold text-secondary-800 mb-4">
              تفاصيل التسليم
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/*  */}
              {/* <div>
                <h3 className="text-md font-medium text-gray-500 mb-1">
                  تاريخ التسليم المتوقع:
                </h3>
                <p className="font-semibold text-secondary-800 flex items-center">
                  <FontAwesomeIcon
                    icon={faCalendarAlt}
                    className="ml-2 text-primary-400"
                  />
                  {meal?.expectedDelivery}
                </p>
              </div> */}

              {/*  */}
              {/* <div>
                <h3 className="text-md font-medium text-gray-500 mb-1">
                  وقت التسليم:
                </h3>
                <p className="font-semibold text-secondary-800 flex items-center">
                  <FontAwesomeIcon
                    icon={faClock}
                    className="ml-2 text-primary-400"
                  />
                  {meal?.deliveryTime}
                </p>
              </div> */}

              <div className="md:col-span-2">
                <h3 className="text-md font-medium text-gray-500 mb-1">
                  العنوان:
                </h3>
                <p className="font-semibold text-secondary-800 flex items-center">
                  <FontAwesomeIcon
                    icon={faLocationDot}
                    className="ml-2 text-primary-400"
                  />
                  {meal?.shippingAddressData?.state},{" "}
                  {meal?.shippingAddressData?.city}
                </p>
                <p className="font-semibold text-secondary-800 flex items-center">
                  <FontAwesomeIcon
                    icon={faLocationDot}
                    className="ml-2 text-primary-400"
                  />
                  {meal?.shippingAddressData?.district},{" "}
                  {meal?.shippingAddressData?.street}
                </p>
              </div>
            </div>
          </article>

          {/* <article className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-xl font-bold text-secondary-800 mb-4">
              طلبات خاصة
            </h2>
            <p className="text-gray-700 bg-gray-50 p-4 rounded-lg">
              {meal?.meal?.specialRequests || "لا توجد طلبات خاصة"}
            </p>
          </article> */}
        </section>

        {/* Right column - Buyer details */}
        <section className={activeTab === "details" ? "hidden lg:block" : ""}>
          <article className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center gap-4 mb-6">
              <h2 className="text-xl font-bold text-secondary-800">
                {meal?.campaignData?.name}
              </h2>
            </div>

            <div className="space-y-4">
              <h3 className="text-md font-medium text-gray-500 mb-1">
                رقم الهاتف:
              </h3>
              <p className="font-semibold text-secondary-800 flex items-center">
                <FontAwesomeIcon
                  icon={faPhone}
                  className="ml-2 text-primary-400"
                />
                <a
                  href={`tel:${meal?.shippingAddressData?.phone_number}`}
                  className="hover:text-primary-500"
                >
                  {meal?.shippingAddressData?.phone_number}
                </a>
              </p>
            </div>
          </article>

          <article className="bg-white rounded-lg shadow-sm p-6 mt-6">
            <h2 className="text-xl font-bold text-secondary-800 mb-4">
              معلومات الدفع
            </h2>

            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-500">طريقة الدفع:</span>
                {/* <span className="font-medium">{meal?.payment?.method}</span> */}
              </div>

              <div className="flex justify-between">
                <span className="text-gray-500">حالة الدفع:</span>
                <span className="font-medium text-green-600">
                  {/* {meal?.payment?.status} */}
                </span>
              </div>

              <div className="flex justify-between">
                <span className="text-gray-500">رقم العملية:</span>
                <span className="font-medium">
                  {/* {meal?.payment?.transactionId} */}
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
