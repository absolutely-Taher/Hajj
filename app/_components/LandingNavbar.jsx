"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Image from "next/image";
import Button from "./Button";

// import logo from "@/public/logo-.png";
import logo from "@/public/logo.svg";
import {
  faArrowLeft,
  faBars,
  faUser,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";
import Link from "next/link";
import { useEffect, useState } from "react";
import Logo from "./Logo";

export default function LandingNavbar() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    function handleResize() {
      if (window.innerWidth >= 768) setIsOpen(false);
    }
    window.addEventListener("resize", handleResize);
    // Call once in case the component mounts on a large screen
    handleResize();
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <header className="md:overflow-hidden landing-header shadow-[0_5px_40px_0_rgba(0,0,0,0.5)] fixed top-0 left-0 right-0 z-50">
      <div className="main-container flex items-center justify-between max-h-[85px]">
        <div className="flex items-center gap-6">
          <figure className="h-[85px] w-[60px] relative">
            <Image src={logo} alt="logo" fill className="object-cover" />
          </figure>

          <button
            onClick={() => setIsOpen((pre) => !pre)}
            className="md:hidden cursor-pointer text-2xl"
          >
            <FontAwesomeIcon icon={faBars} />
          </button>
        </div>

        <nav
          className={`p-4 bg-white z-20 rounded-lg shadow-md fixed top-0 right-0 h-screen transition-all w-50 duration-300 ${
            isOpen
              ? "visible -translate-x-0 opacity-100"
              : "invisible translate-x-2 opacity-0"
          } md:static md:p-0 md:bg-transparent md:w-fit md:h-fit md:shadow-none md:-translate-x-0 md:opacity-100 md:visible md:text-sm lg:text-base`}
        >
          <button
            onClick={() => setIsOpen(false)}
            className="h-8 w-8 flex justify-center items-center rounded-full hover:bg-gray-200 cursor-pointer absolute top-4 left-4 md:hidden"
          >
            <FontAwesomeIcon icon={faXmark} />
          </button>

          <ul className="flex flex-col gap-4 md:flex-row items-center">
            <li
              className={`md:hidden transition duration-300 ${
                !isOpen && "opacity-0"
              }`}
            >
              <Logo onClick={() => setIsOpen(false)} classes="w-[120px]" />
            </li>
            <li className="hover:bg-secondary-400 px-4 py-2 md:px-2 lg:px-4 md:py-1 lg:py-2 rounded-full transition-all duration-200 text-black md:text-white font-bold">
              <a onClick={() => setIsOpen(false)} href="#home">
                من نحن؟
              </a>
            </li>
            <li className="hover:bg-secondary-400 px-4 py-2 md:px-2 lg:px-4 md:py-1 lg:py-2 rounded-full transition-all duration-200 text-black md:text-white font-bold">
              <a onClick={() => setIsOpen(false)} href="#our-goals">
                هدفنا
              </a>
            </li>
            <li className="hover:bg-secondary-400 px-4 py-2 md:px-2 lg:px-4 md:py-1 lg:py-2 rounded-full transition-all duration-200 text-black md:text-white font-bold">
              <a onClick={() => setIsOpen(false)} href="#our-vision">
                رؤيتنا
              </a>
            </li>
            <li className="hover:bg-secondary-400 px-4 py-2 md:px-2 lg:px-4 md:py-1 lg:py-2 rounded-full transition-all duration-200 text-black md:text-white font-bold">
              <a onClick={() => setIsOpen(false)} href="#our-clients">
                من نخدم؟
              </a>
            </li>
            <li className="hover:bg-secondary-400 px-4 py-2 md:px-2 lg:px-4 md:py-1 lg:py-2 rounded-full transition-all duration-200 text-black md:text-white font-bold">
              <a onClick={() => setIsOpen(false)} href="#our-services">
                ماذا نقدم
              </a>
            </li>
          </ul>
        </nav>
        {isOpen && (
          <div
            onClick={() => setIsOpen(false)}
            className="md:hidden absolute top-0 left-0 w-full h-screen z-15 bg-black/40"
          ></div>
        )}

        <Link href="/login">
          <Button type="warning">
            <span>
              <FontAwesomeIcon icon={faUser} />
            </span>
            <span>سجل دخول</span>
            <span>
              <FontAwesomeIcon icon={faArrowLeft} />
            </span>
          </Button>
        </Link>
      </div>
    </header>
  );
}
