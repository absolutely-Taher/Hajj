"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Avatar from "./Avatar";
import {
  faFacebook,
  faInstagram,
  faTwitter,
} from "@fortawesome/free-brands-svg-icons";

export default function ProfileLeftSide({ user }) {
  return (
    <div className="flex flex-col items-center flex-1/3 bg-white rounded-xl shadow-md p-6 w-full lg:w-auto lg:self-start">
      <div className="w-36 h-36 rounded-full border-1 border-primary overflow-hidden mb-2">
        <Avatar classes="w-full h-full" />
      </div>

      <h2 className="text-xl font-semibold">فهد سريع</h2>
      {/* <p className="text-gray-500 mb-4">مبرمج برمجيات</p> */}

      <div className="flex justify-center gap-3 mt-4">
        <a
          href="#"
          className="w-10 h-10 bg-primary-400 rounded-full flex items-center justify-center text-white hover:bg-primary-500 transition duration-300 hover:-translate-y-1"
        >
          <FontAwesomeIcon icon={faFacebook} />
        </a>
        <a
          href="#"
          className="w-10 h-10 bg-primary-400 rounded-full flex items-center justify-center text-white hover:bg-primary-500 transition duration-300 hover:-translate-y-1"
        >
          <FontAwesomeIcon icon={faTwitter} />
        </a>
        <a
          href="#"
          className="w-10 h-10 bg-primary-400 rounded-full flex items-center justify-center text-white hover:bg-primary-500 transition duration-300 hover:-translate-y-1"
        >
          <FontAwesomeIcon icon={faInstagram} />
        </a>
      </div>
    </div>
  );
}
