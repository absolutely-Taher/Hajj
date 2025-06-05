"use client";

import { faRightFromBracket, faUser } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";
import { useState } from "react";
import { useFormStatus } from "react-dom";
import { useDispatch, useSelector } from "react-redux";
import Logo from "../_components/Logo";
import Notification from "../_components/Notification";
import { resetUser } from "../_lib/_store/slices/authSlice";
import { logoutAction } from "../_lib/actions/auth-action";
import Spinner from "./Spinner";

function CampaignHeader() {
  const [isOpen, setIsOpen] = useState(false);

  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();

  function handleSubmit(e) {
    e.preventDefault();

    dispatch(resetUser());
    logoutAction();
  }

  return (
    <header className="shadow-header bg-primary-400">
      <div className="custom-container mx-auto px-2 sm:px-4 flex items-center justify-between gap-4">
        <section className="flex items-center gap-3 px-3 py-2 bg-white/20 backdrop-blur-md rounded-full shadow-lg">
          <form onSubmit={handleSubmit}>
            <LogoutButton />
          </form>

          <Notification />

          <Link
            href="/campaign/profile"
            className="flex items-center gap-2 hover:bg-white/50 px-2 py-1 rounded-full transition-all duration-300"
          >
            <p className="text-secondary-800 font-medium text-sm hidden sm:block">
              {user.name}
            </p>
            <span className="flex justify-center items-center w-7 h-7 bg-secondary-800 text-white rounded-full">
              <FontAwesomeIcon icon={faUser} className="text-sm" />
            </span>
          </Link>
        </section>

        <section className="relative w-[40px] h-[60px] overflow-hidden sm:w-[50px] sm:h-[80px]">
          <Logo classes="min-w-[60px] sm:min-w-[90px] absolute top-1/2 left-1/2 -translate-1/2" />
        </section>
      </div>
    </header>
  );
}

function LogoutButton() {
  const { pending } = useFormStatus();

  return (
    <button
      aria-label="تسجيل الخروج"
      className={`w-8 h-8 text-sm text-white flex justify-center items-center ${
        pending
          ? "bg-gray-500 cursor-not-allowed"
          : "hover:bg-red-500 bg-primary-500 cursor-pointer"
      } rounded-full 
              transition-all duration-200 ease-in-out transform hover:scale-105 
              `}
    >
      {!pending ? (
        <FontAwesomeIcon icon={faRightFromBracket} className="rotate-180" />
      ) : (
        <Spinner />
      )}
    </button>
  );
}

export default CampaignHeader;
