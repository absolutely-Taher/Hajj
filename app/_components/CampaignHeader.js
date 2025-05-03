"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Logo from "../_components/Logo";
import {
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
        <section className="flex items-center gap-2">
          <button className="rotate-180 w-7 h-7 text-sm sm:text-2xl text-secondary-800 sm:w-10 sm:h-10 flex justify-center items-center bg-primary-400 rounded-full hover:bg-red-500 transition-all duration-300 ease-in-out cursor-pointer shadow-button">
            <FontAwesomeIcon icon={faRightFromBracket} />
          </button>

          <Notification />

          <Link
            href="/campaign/profile"
            className="flex items-center gap-2 text-xl"
          >
            <p className="text-secondary-800 font-bold text-sm sm:text-[16px]">
              اسم المستخدم
            </p>
            <span className="text-secondary-500 text-sm sm:text-xl">
              <FontAwesomeIcon icon={faUser} />
            </span>
          </Link>
        </section>

        <section className="flex-1 relative md:flex-0 rtl">
          <button
            onClick={() => setIsOpen((pre) => !pre)}
            className="flex justify-center items-center h-8 w-8 sm:h-10 sm:w-10 bg-grey-300 rounded-full md:hidden cursor-pointer"
          >
            <FontAwesomeIcon icon={faMagnifyingGlass} />
          </button>

          <div
            className={`absolute right-0 top-0 transition-all duration-300 shadow-xl rounded-full backdrop-blur-md md:opacity-100 md:relative md:right-0 md:top-0 md:translate-y-0 md:visible ${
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
        </section>

        <section className="relative w-[40px] h-[60px] overflow-hidden sm:w-[50px] sm:h-[80px]">
          <Logo classes="min-w-[60px] sm:min-w-[90px] absolute top-1/2 left-1/2 -translate-1/2" />
        </section>
      </div>
    </header>
  );
}

export default CampaignHeader;
