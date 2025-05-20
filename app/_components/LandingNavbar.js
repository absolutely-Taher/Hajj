"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Image from "next/image";
import Button from "./Button";

// import logo from "@/public/logo-.png";
import logo from "@/public/logo.svg";
import { faArrowLeft, faBars, faUser } from "@fortawesome/free-solid-svg-icons";
import Link from "next/link";
import { useState } from "react";

export default function LandingNavbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="md:overflow-hidden landing-header shadow-[0_5px_40px_0_rgba(0,0,0,0.5)] fixed top-0 left-0 right-0 z-50">
      <div className="main-container relative flex items-center justify-between max-h-[85px]">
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
          className={`p-4 bg-white z-20 rounded-lg shadow-md absolute top-full right-21 transition-all duration-300 ${
            isOpen
              ? "visible translate-y-0 opacity-100"
              : "invisible -translate-y-2 opacity-0"
          } md:static md:p-0 md:bg-transparent md:shadow-none md:translate-y-0 md:opacity-100 md:visible`}
        >
          <ul className="flex flex-col gap-4 md:flex-row items-center">
            <li>
              <a
                href="#home"
                className="hover:bg-secondary-400 /80 px-4 py-2 rounded-full transition-all duration-200 text-black md:text-white font-bold"
              >
                من نحن؟
              </a>
            </li>
            <li>
              <a
                href="#our-goals"
                className="hover:bg-secondary-400 /80 px-4 py-2 rounded-full transition-all duration-200 text-black md:text-white font-bold"
              >
                هدفنا
              </a>
            </li>
            <li>
              <a
                href="#our-vision"
                className="hover:bg-secondary-400 /80 px-4 py-2 rounded-full transition-all duration-200 text-black md:text-white font-bold"
              >
                رؤيتنا
              </a>
            </li>
            <li>
              <a
                href="#our-clients"
                className="hover:bg-secondary-400 /80 px-4 py-2 rounded-full transition-all duration-200 text-black md:text-white font-bold"
              >
                من نخدم؟
              </a>
            </li>
            <li>
              <a
                href="#our-services"
                className="hover:bg-secondary-400 /80 px-4 py-2 rounded-full transition-all duration-200 text-black md:text-white font-bold"
              >
                ماذا نقدم
              </a>
            </li>
          </ul>
        </nav>
        {isOpen && (
          <div
            onClick={() => setIsOpen(false)}
            className="absolute top-0 left-0 w-full h-screen z-15 bg-transparent"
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
