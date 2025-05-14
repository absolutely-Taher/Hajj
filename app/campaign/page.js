"use client";

import {
  faArrowRightArrowLeft,
  faCheck,
  faChevronLeft,
  faChevronRight,
  faFilter,
  faList,
  faSearch,
  faShoppingCart,
  faSliders,
  faUtensils,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Button from "../_components/Button";

import default_image from "@/public/default-image.svg";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function Page() {
  const [openFilter, setOpenFilter] = useState(false);

  return (
    <div className="flex flex-col gap-6 md:flex-row">
      <aside
        className={`bg-white p-4 fixed z-99 top-0 right-0 md:translate-x-0 ${
          openFilter ? "" : "translate-x-full"
        } transition-transform transition-300 h-screen max-w-60 md:sticky md:top-0 md:h-screen shadow-md rounded-lg overflow-hidden`}
      >
        <section className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-bold text-primary-500 flex gap-2 items-center">
            <FontAwesomeIcon icon={faFilter} />
            فلترة حسب
          </h2>

          <button
            onClick={() => setOpenFilter(false)}
            className="flex justify-center md:hidden cursor-pointer items-center h-8 w-8 rounded-full hover:bg-gray-100"
          >
            <FontAwesomeIcon icon={faXmark} />
          </button>
        </section>

        <section className="mb-6">
          <h3 className="flex gap-2 items-center font-semibold text-gray-800">
            <FontAwesomeIcon icon={faSliders} />
            نطاق السعر
          </h3>

          <div className="py-3">
            <input
              type="range"
              min="0"
              max="100"
              className="w-full accent-primary-500"
            />

            <div className="flex mt-3 gap-3">
              <div className="relative flex-1">
                <input
                  type="number"
                  placeholder="0"
                  min="0"
                  className="w-full border border-gray-300 rounded-lg py-2 px-3 text-center"
                />
                <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">
                  ر.س
                </span>
              </div>

              <div className="relative flex-1">
                <input
                  type="number"
                  placeholder="100"
                  min="0"
                  className="w-full border border-gray-300 rounded-lg py-2 px-3 text-center"
                />
                <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">
                  ر.س
                </span>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-6">
          <h3 className="flex gap-2 items-center font-semibold mb-3 text-gray-800">
            <FontAwesomeIcon
              icon={faArrowRightArrowLeft}
              className="rotate-90"
            />
            ترتيب حسب
          </h3>

          <div className="space-y-2">
            <CustomRadio
              label="السعر: من الأقل إلى الأعلى"
              name="sort"
              id="price-low-high"
            />

            <CustomRadio
              label="السعر: من الأعلى إلى الأقل"
              name="sort"
              id="price-high-low"
            />

            <CustomRadio
              label="الكمية: من الأعلى إلى الأقل"
              name="sort"
              id="amount-high-low"
            />

            <CustomRadio
              label="الكمية: من الأعلى إلى الأقل"
              name="sort"
              id="amount-high-low"
            />
          </div>
        </section>

        {/* <section className="mb-6">
          <h3 className="flex gap-2 items-center font-semibold mb-3 text-gray-800">
            <FontAwesomeIcon icon={faList} />
            التصنيفات
          </h3>

          <div className="space-y-2">
            <CustomCheckbox id="category-main" label="وجبات رئيسية" />
            <CustomCheckbox id="category-side" label="أطباق جانبية" />
            <CustomCheckbox id="category-dessert" label="حلويات" />
            <CustomCheckbox id="category-drinks" label="مشروبات" />
          </div>
        </section> */}

        <section className="mb-6">
          <h3 className="flex gap-2 items-center font-semibold mb-3 text-gray-800">
            <FontAwesomeIcon icon={faUtensils} />
            خيارات غذائية
          </h3>

          <div className="flex flex-wrap gap-2">
            <span className="px-3 py-1 text-xs rounded-full bg-primary-500 text-white cursor-pointer">
              الكل
            </span>
            <span className="px-3 py-1 text-xs rounded-full bg-primary-50 text-primary-500 cursor-pointer hover:bg-primary-100 transition-colors">
              نباتي
            </span>
            <span className="px-3 py-1 text-xs rounded-full bg-primary-50 text-primary-500 cursor-pointer hover:bg-primary-100 transition-colors">
              قليل الدسم
            </span>
            <span className="px-3 py-1 text-xs rounded-full bg-primary-50 text-primary-500 cursor-pointer hover:bg-primary-100 transition-colors">
              حار
            </span>
          </div>
        </section>

        <Button
          type="custom"
          classes="w-full border border-primary-500 text-primary-500 hover:bg-primary-500 hover:text-white"
        >
          إعادة ضبط الفلاتر
        </Button>
      </aside>

      <div
        onClick={() => setOpenFilter(false)}
        className={`absolute top-0 left-0 bottom-0 right-0 z-80 bg-black opacity-50 md:hidden ${
          openFilter ? "" : "hidden"
        }`}
      ></div>

      <main>
        <section className="flex items-center bg-white rounded-lg shadow-sm p-2 mb-6 relative">
          <Button>
            <FontAwesomeIcon icon={faSearch} />
            بحث
          </Button>
          <input
            type="text"
            placeholder="ابحث عن وجبة..."
            className="flex-1 px-4 py-2 outline-none"
          />
          <Button
            onClick={() => setOpenFilter((pre) => !pre)}
            size="custom"
            classes="p-2 absolute md:hidden top-1/2 left-2 -translate-y-1/2"
          >
            <FontAwesomeIcon icon={faSliders} />
          </Button>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 10 }).map((_, index) => (
            <Link key={index} href={`/campain/${""}`}>
              <article className="bg-white rounded-lg overflow-hidden shadow-md transition-transform hover:bg-gray-100 hover:-translate-y-1 hover:shadow-lg">
                <div className="relative h-48 p-2">
                  <Image
                    src={default_image}
                    alt="وجبة غداء كاملة"
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-3 left-3 bg-primary-500 text-white px-2 py-1 rounded-full text-xs font-semibold">
                    متاح
                  </span>
                </div>

                <div className="p-4">
                  <h3 className="text-lg font-semibold mb-2">
                    وجبة غداء كاملة
                  </h3>

                  <div className="flex justify-between text-sm text-gray-600 mb-3">
                    <span className="font-bold text-primary-500">20 ر.س</span>
                    <span>السعر الأصلي: 25</span>
                  </div>

                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                    وجبة متكاملة مكونة من رز وصدر دجاج مطهو بالأعشاب مع سلطة
                    خضراء طازجة...
                  </p>

                  <div className="flex justify-between items-center flex-wrap gap-2">
                    {/* <Button
                    type="custom"
                    classes="border border-primary-500 text-primary-500 hover:bg-green-700 hover:text-white w-full xl:w-fit"
                  >
                    <FontAwesomeIcon icon={faChevronRight} />
                    تفاصيل
                  </Button> */}

                    <Button
                      type="custom"
                      classes="bg-primary-500 hover:bg-green-700 text-white w-full"
                    >
                      إضافة للسلة
                      <FontAwesomeIcon icon={faShoppingCart} />
                    </Button>
                  </div>
                </div>
              </article>
            </Link>
          ))}

          {/* <article className="bg-white rounded-lg overflow-hidden shadow-md transition-transform hover:-translate-y-1 hover:shadow-lg">
            <div className="relative h-48">
              <img
                src="/api/placeholder/400/320"
                alt="وجبة غداء كاملة مميزة"
                className="w-full h-full object-cover"
              />
              <span className="absolute top-3 left-3 bg-red-500 text-white px-2 py-1 rounded-full text-xs font-semibold">
                نفذت الكمية
              </span>
            </div>
            <div className="p-4">
              <h3 className="text-lg font-semibold mb-2">
                وجبة غداء كاملة مميزة
              </h3>
              <div className="flex justify-between text-sm text-gray-600 mb-3">
                <span className="font-bold text-primary-500">25 ر.س</span>
                <span>السعر الأصلي: 30</span>
              </div>
              <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                وجبة متكاملة مكونة من أرز بسمتي ولحم ضأن مطهو على نار هادئة مع
                سلطة طازجة...
              </p>
              <div className="flex justify-between items-center">
                <button className="flex items-center text-gray-600 border border-gray-300 rounded-lg px-3 py-1 hover:bg-primary-50 hover:text-primary-500 hover:border-primary-500 transition-colors">
                  <svg
                    className="ml-1 w-4 h-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M15 19L8 12L15 5"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  </svg>
                  تفاصيل
                </button>
                <button className="flex items-center bg-gray-300 text-gray-500 rounded-lg px-3 py-1 cursor-not-allowed opacity-70">
                  نفذت الكمية
                  <svg
                    className="mr-1 w-4 h-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M3 3H5L5.4 5M5.4 5H21L17 13H7M5.4 5L7 13M7 13L4.707 15.293C4.077 15.923 4.523 17 5.414 17H17M17 17C15.8954 17 15 17.8954 15 19C15 20.1046 15.8954 21 17 21C18.1046 21 19 20.1046 19 19C19 17.8954 18.1046 17 17 17ZM9 19C9 20.1046 8.10457 21 7 21C5.89543 21 5 20.1046 5 19C5 17.8954 5.89543 17 7 17C8.10457 17 9 17.8954 9 19Z"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  </svg>
                </button>
              </div>
            </div>
          </article> */}
        </section>

        <section className="flex justify-center mt-10 gap-2">
          <button className="w-10 h-10 flex items-center justify-center rounded-lg border border-gray-300 hover:bg-primary-50 hover:border-primary-500 transition-colors">
            <FontAwesomeIcon icon={faChevronRight} />
          </button>
          <button className="w-10 h-10 flex items-center justify-center rounded-lg bg-primary-500 text-white">
            1
          </button>
          <button className="w-10 h-10 flex items-center justify-center rounded-lg border border-gray-300 hover:bg-primary-50 hover:border-primary-500 transition-colors">
            2
          </button>
          <button className="w-10 h-10 flex items-center justify-center rounded-lg border border-gray-300 hover:bg-primary-50 hover:border-primary-500 transition-colors">
            3
          </button>
          <button className="w-10 h-10 flex items-center justify-center rounded-lg border border-gray-300 hover:bg-primary-50 hover:border-primary-500 transition-colors">
            <FontAwesomeIcon icon={faChevronLeft} />
          </button>
        </section>
      </main>
    </div>
  );
}

function CustomCheckbox({ label, name, id }) {
  return (
    <div className="flex items-center gap-2">
      <label className="custom-checkbox cursor-pointer w-[16px] h-[16px]">
        <input type="checkbox" id={id} name={name} />
        <span className="text-[12px] bg-primary-500">
          <FontAwesomeIcon icon={faCheck} />
        </span>
      </label>
      <span className="text-gray-700 text-sm">{label}</span>
    </div>
  );
}

function CustomRadio({ label, name, id }) {
  return (
    <div className="custom-radio flex items-center gap-2">
      <label className="cursor-pointer">
        <input type="radio" name={name} id={id} />
        <span></span>
      </label>
      <span className="">{label}</span>
    </div>
  );
}
