"use client";

import { faLocationDot, faPhone } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import Button from "./Button";
import Tag from "./Tag";

const meal = {
  _id: "6845b7eb6c97578a31b770c2",
  orderCode: "436642",
  kitchenId: "682c5bc1d018cafe0a7a36ef",
  campaignId: "6845ad832202231151429f4c",
  shippingAddressId: "682c631f255386c6f86ed510",
  orderItems: [
    {
      image: {
        secure_url:
          "https://res.cloudinary.com/dcgq0qrza/image/upload/v1749395435/Igatha/Public/Meals/pqoihmlaz2lq5gohu0rv.jpg",
        public_id: "Igatha/Public/Meals/pqoihmlaz2lq5gohu0rv",
      },
      mealId: "6845a7eb2202231151429f28",
      title: "meal 0 from kitchen  0",
      tags: ["tag1", "tag2", "tag3"],
      slug: "meal-0-from-kitchen--0",
      price: 100,
      quantity: 10,
      note: "اي حاجة",
      _id: "6845b7eb6c97578a31b770c3",
      id: "6845b7eb6c97578a31b770c33",
    },
    {
      image: {
        secure_url:
          "https://res.cloudinary.com/dcgq0qrza/image/upload/v1749395435/Igatha/Public/Meals/pqoihmlaz2lq5gohu0rv.jpg",
        public_id: "Igatha/Public/Meals/pqoihmlaz2lq5gohu0rv",
      },
      mealId: "6845a7eb2202231151429f28",
      title: "meal 0 from kitchen  0",
      tags: ["tag1", "tag2", "tag3"],
      slug: "meal-0-from-kitchen--0",
      price: 100,
      quantity: 10,
      note: "اي حاجة",
      _id: "6845b7eb6c97578a31b770c3",
      id: "6845b7eb6c97578a31b770c3",
    },
  ],
  subtotalPrice: 1000,
  shippingPrice: 0,
  totalPrice: 1000,
  timeline: [
    {
      status: "pending",
      occuredAt: "2025-06-08T16:18:51.980Z",
      _id: "6845b7eb6c97578a31b770c4",
      id: "6845b7eb6c97578a31b770c4",
    },
    {
      status: "shipped",
      occuredAt: "2025-06-08T16:24:27.520Z",
      _id: "6845b93b160f9e85d49b4149",
      id: "6845b93b160f9e85d49b4149",
    },
    {
      status: "delivered",
      occuredAt: "2025-06-08T16:24:42.179Z",
      _id: "6845b94a160f9e85d49b4158",
      id: "6845b94a160f9e85d49b4158",
    },
  ],
  isPaid: false,
  createdAt: "2025-06-08T16:18:52.004Z",
  updatedAt: "2025-06-08T16:24:42.181Z",
  kitchenData: {
    _id: "682c5bc1d018cafe0a7a36ef",
    name: "Kitchen #0",
    role: "Kitchen",
    rating: 0,
  },
  campaignData: {
    _id: "6845ad832202231151429f4c",
    name: "Campaign #0",
    role: "Campaign",
  },
  shippingAddressData: {
    _id: "682c631f255386c6f86ed510",
    userId: "682c5bc1d018cafe0a7a36ef",
    first_name: "Abdelrahman",
    last_name: "Mohamad",
    phone_number: "01020187993",
    apartment: "1",
    floor: "2",
    building: "2",
    street: "2",
    city: "Mecca",
    state: "Mecca",
    postal_code: "45645",
    createdAt: "2025-05-20T11:10:23.057Z",
    updatedAt: "2025-06-08T06:47:13.238Z",
    id: "682c631f255386c6f86ed510",
  },
  id: "6845b7eb6c97578a31b770c2",
};

export default function RequestDetails({ meall }) {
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

            {meal.orderItems.map((item) => (
              <div key={item.id} className="flex flex-col md:flex-row gap-6">
                <div className="md:w-1/3">
                  <figure className="aspect-square relative rounded-lg overflow-hidden">
                    <Image
                      src={item.image.secure_url}
                      alt={item.title}
                      fill
                      className="object-cover"
                    />
                  </figure>
                </div>

                <div className="md:w-2/3">
                  <h3 className="text-lg font-semibold text-secondary-800 mb-2">
                    {item.title}
                  </h3>

                  <p className="text-gray-600 mb-4">{item.desc}</p>

                  <div className="flex flex-wrap gap-1 mb-4">
                    {item.tags.map((tag, index) => (
                      <Tag key={index} label={tag} />
                    ))}
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div>
                      <span className="text-sm text-gray-500 block">
                        السعر للوحدة:
                      </span>
                      <span className="font-semibold text-secondary-800">
                        {item.price.toFixed(2)} ر.س
                      </span>
                    </div>

                    <div>
                      <span className="text-sm text-gray-500 block">
                        الكمية:
                      </span>
                      <span className="font-semibold text-secondary-800">
                        {item.quantity} وجبة
                      </span>
                    </div>

                    <div className="col-span-2">
                      <span className="text-sm text-gray-500 block">
                        السعر الإجمالي:
                      </span>
                      <span className="font-bold text-primary-600 text-lg">
                        {(item.price * item.quantity).toFixed(2)} ر.س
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
                  {meal.expectedDelivery}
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
                  {meal.deliveryTime}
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
                  {meal.shippingAddressData.city},{" "}
                  {meal.shippingAddressData.state}
                </p>
              </div>
            </div>
          </article>

          {/* <article className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-xl font-bold text-secondary-800 mb-4">
              طلبات خاصة
            </h2>
            <p className="text-gray-700 bg-gray-50 p-4 rounded-lg">
              {meal.meal.specialRequests || "لا توجد طلبات خاصة"}
            </p>
          </article> */}
        </section>

        {/* Right column - Buyer details */}
        <section className={activeTab === "details" ? "hidden lg:block" : ""}>
          <article className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center gap-4 mb-6">
              <h2 className="text-xl font-bold text-secondary-800">
                {meal.campaignData.name}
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
                  href={`tel:${meal.shippingAddressData.phone_number}`}
                  className="hover:text-primary-500"
                >
                  {meal.shippingAddressData.phone_number}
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
                {/* <span className="font-medium">{meal.payment.method}</span> */}
              </div>

              <div className="flex justify-between">
                <span className="text-gray-500">حالة الدفع:</span>
                <span className="font-medium text-green-600">
                  {/* {meal.payment.status} */}
                </span>
              </div>

              <div className="flex justify-between">
                <span className="text-gray-500">رقم العملية:</span>
                <span className="font-medium">
                  {/* {meal.payment.transactionId} */}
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
