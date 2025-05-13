"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Logo from "../_components/Logo";
import {
  faBell,
  faMagnifyingGlass,
  faRightFromBracket,
  faUser,
} from "@fortawesome/free-solid-svg-icons";
import Notification from "../_components/Notification";
import Link from "next/link";
import { useState } from "react";

function CampaignHeader() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="shadow-header bg-primary-400">
      <div className="custom-container mx-auto px-2 sm:px-4 flex items-center justify-between gap-4">
        <section className="flex items-center gap-3 px-3 py-2 bg-white/20 backdrop-blur-md rounded-full shadow-lg">
          <button
            aria-label="تسجيل الخروج"
            className="w-8 h-8 text-sm text-white flex justify-center items-center bg-primary-500 rounded-full 
                  hover:bg-red-500 transition-all duration-300 ease-in-out transform hover:scale-105 
                   cursor-pointer"
          >
            <FontAwesomeIcon icon={faRightFromBracket} className="rotate-180" />
          </button>

          <Notification />

          <Link
            href="/campaign/profile"
            className="flex items-center gap-2 hover:bg-white/50 px-2 py-1 rounded-full transition-all duration-300"
          >
            <p className="text-secondary-800 font-medium text-sm">
              اسم المستخدم
            </p>
            <span className="flex justify-center items-center w-7 h-7 bg-secondary-800 text-white rounded-full">
              <FontAwesomeIcon icon={faUser} className="text-sm" />
            </span>
          </Link>
        </section>

        {/* <section className="flex items-center gap-3 px-3 py-2 bg-white/10 backdrop-blur-sm rounded-full shadow-lg">
          <button
            aria-label="تسجيل الخروج"
            className="w-8 h-8 text-sm text-white flex justify-center items-center bg-red-500 rounded-full 
                    hover:bg-red-600 transition-all duration-300 ease-in-out transform hover:scale-105 
                    focus:outline-none focus:ring-2 focus:ring-red-400"
          >
            <FontAwesomeIcon icon={faRightFromBracket} className="rotate-180" />
          </button>

          <button
            aria-label="الإشعارات"
            className="w-8 h-8 flex justify-center items-center bg-white text-blue-600 rounded-full
                    hover:bg-gray-100 transition-all duration-300 relative
                    focus:outline-none focus:ring-2 focus:ring-blue-400"
          >
            <FontAwesomeIcon icon={faBell} />
            <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-orange-500 rounded-full ring-2 ring-white"></span>
          </button>

          <div className="flex items-center gap-2 hover:bg-white/20 px-3 py-1 rounded-full transition-all duration-300 cursor-pointer">
            <p className="text-white font-medium text-sm">اسم المستخدم</p>
            <span className="flex justify-center items-center w-8 h-8 bg-indigo-800 text-white rounded-full shadow-sm">
              <FontAwesomeIcon icon={faUser} className="text-sm" />
            </span>
          </div>
        </section>

         <section className="flex-1 relative md:flex-0 rtl">
          <button
            onClick={() => setIsOpen((pre) => !pre)}
            className="flex justify-center items-center h-8 w-8 sm:h-10 sm:w-10 bg-grey-300 rounded-full md:hidden cursor-pointer"
          >
            <FontAwesomeIcon icon={faMagnifyingGlass} />
          </button>

          <div
            className={`absolute z-100 right-0 top-0 transition-all duration-300 shadow-xl rounded-full backdrop-blur-md md:opacity-100 md:relative md:right-0 md:top-0 md:translate-y-0 md:visible ${
              isOpen
                ? "opacity-100 translate-y-11 visible"
                : "opacity-0 invisible"
            }`}
          >
            <span className="flex justify-center items-center h-10 w-10 absolute right-0 top-0">
              <FontAwesomeIcon icon={faMagnifyingGlass} />
            </span>
            <input
              placeholder="ابحث عن وجبة"
              id="search"
              name="search"
              className="h-10 w-[300px] lg:w-[400px] bg-grey-300 rounded-full pl-4 pr-10 focus:outline-none focus:ring-2 focus:ring-grey-300 focus:ring-offset-2 focus:ring-offset-primary-400 "
            />
          </div>
        </section> */}

        <section className="relative w-[40px] h-[60px] overflow-hidden sm:w-[50px] sm:h-[80px]">
          <Logo classes="min-w-[60px] sm:min-w-[90px] absolute top-1/2 left-1/2 -translate-1/2" />
        </section>
      </div>
    </header>
  );
}

export default CampaignHeader;
