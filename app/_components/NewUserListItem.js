"use client";

import Image from "next/image";

import defaultImage from "@/public/default-image.svg";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCalendar,
  faCheck,
  faEnvelope,
  faEye,
  faPhone,
  faUser,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";
import Link from "next/link";
import Button from "./Button";

function NewUserListItem({ request }) {
  return (
    <>
      <>
        {/* <h2 className="vertical-words shadow-lg rounded-lg p-2 bg-secondary-400 text-xl font-semibold">
          طلب من {request.type}
        </h2>

        <Link
          href={`/admin/new-users/${request.id}`}
          className="flex flex-col lg:flex-row flex-1 gap-4 shadow-lg rounded-lg p-4 bg-grey-200 hover:bg-grey-400 cursor-pointer"
        >
          <Image
            src={request.image || defaultImage}
            alt={`صورة ال${request.type}`}
            // width={350}
            // height={350}
            className="lg:w-[350px] rounded-lg lg:p-1 max-w-full h-auto"
          />

          <section className="flex flex-col flex-1">
            <div className="flex justify-between items-center">
              <h3 className="text- sm:text-2xl font-bold text-secondary-800">
                {request.name}
              </h3>
              <p className="font-semibold text-[12px] sm:text-[15px]">
                {request.date}
              </p>
            </div>

            <p className="flex-1 text-start bg-white p-3 rounded-xl  lg:text-xl font-light mt-4 mb-3 lg:mt-8 lg:mb-4">
              {request.description}
            </p>

            <p className="bg-primary-400 py-2 px-4 flex items-center justify-center gap-2 text-white rounded-lg hover:bg-primary-500">
              <span>تفقد الهوية</span>
              <span>
                <FontAwesomeIcon icon={faEye} />
              </span>
            </p>
          </section>
        </Link> */}
      </>

      <li className="flex flex-col-reverse lg:flex-row bg-white rounded-xl shadow-md mb-6 overflow-auto transition-all duration-300 ease-in-out hover:-translate-y-1 hover:shadow-lg relative">
        <div className="flex-3/4 p-6 relative">
          <div className="absolute top-4 left-4 text-sm text-gray-500">
            18-05-2023
          </div>
          <div className="absolute top-4 right-4 bg-orange-100 text-orange-500 px-4 py-1 rounded-full text-sm font-medium">
            بانتظار الموافقة
          </div>

          <div className="my-6 pb-2 border-b border-gray-100">
            <h2 className="text-2xl font-semibold text-gray-800 mb-3">
              أحمد محمد العامري
            </h2>
            <div className="text-gray-500">طلب تسجيل كمستخدم جديد</div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6">
            <div className="flex items-center gap-2">
              <span className="flex items-center justify-center gap-2 min-h-10 min-w-10 rounded-full bg-primary-400 text-white">
                <FontAwesomeIcon icon={faEnvelope} />
              </span>
              <div className="flex flex-col truncate">
                <span className="text-sm text-gray-500 mb-0.5">
                  البريد الإلكتروني
                </span>
                <span className="text-base font-medium text-gray-700 truncate">
                  ahmed.alamri@example.com
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="flex items-center justify-center gap-2 h-10 w-10 rounded-full bg-primary-400 text-white">
                <FontAwesomeIcon icon={faPhone} />
              </span>
              <div className="flex flex-col">
                <span className="text-sm text-gray-500 mb-0.5">رقم الجوال</span>
                <span className="text-base font-medium text-gray-700">
                  0512345678
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="flex items-center justify-center gap-2 h-10 w-10 rounded-full bg-primary-400 text-white">
                <FontAwesomeIcon icon={faUser} />
              </span>
              <div className="flex flex-col">
                <span className="text-sm text-gray-500 mb-0.5">
                  نوع العضوية
                </span>
                <span className="text-base font-medium text-gray-700">
                  مستخدم عادي
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="flex items-center justify-center gap-2 h-10 w-10 rounded-full bg-primary-400 text-white">
                <FontAwesomeIcon icon={faCalendar} />
              </span>
              <div className="flex flex-col">
                <span className="text-sm text-gray-500 mb-0.5">
                  تاريخ الطلب
                </span>
                <span className="text-base font-medium text-gray-700">
                  18 مايو 2023
                </span>
              </div>
            </div>
          </div>

          <p className="text-gray-600 leading-relaxed mb-6">
            طلب تسجيل جديد للاستفادة من خدمات المنصة وإتمام معاملات إلكترونية.
          </p>

          <div className="flex flex-wrap gap-2 mt-4">
            <Button>
              <span>
                <FontAwesomeIcon icon={faCheck} />
              </span>
              <span>موافقة</span>
            </Button>

            <Button type="danger">
              <span>
                <FontAwesomeIcon icon={faXmark} />
              </span>
              <span>رفض</span>
            </Button>

            <Link href={`/admin/new-users/${request.id}`}>
              <Button
                type="custom"
                classes="bg-blue-500 hover:bg-blue-700 text-white"
              >
                <span>
                  <FontAwesomeIcon icon={faEye} />
                </span>
                <span>عرض التفاصيل</span>
              </Button>
            </Link>
          </div>
        </div>

        <div className="flex-1/4 bg-gray-50 flex items-center justify-center">
          <div className="flex items-center justify-center w-full h-full bg-gray-100">
            <svg
              className="w-1/2 h-1/2 text-gray-300"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
              <circle cx="8.5" cy="8.5" r="1.5"></circle>
              <polyline points="21 15 16 10 5 21"></polyline>
            </svg>
          </div>
        </div>
      </li>
    </>
  );
}

export default NewUserListItem;
