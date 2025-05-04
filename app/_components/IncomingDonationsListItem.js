"use client";

import Image from "next/image";
import avatar from "../../public/default-user.svg";
import Rating from "./Rating";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowUpRightFromSquare } from "@fortawesome/free-solid-svg-icons";

function IncomingDonationsListItem({ donation }) {
  return (
    <li className="bg-grey-300 rounded-md p-4 shadow-lg">
      <div className="flex items-center gap-4 mb-3">
        <Image
          src={donation.imageUrl || avatar}
          width={82}
          height={82}
          alt="Donator's picture"
        />
        <div>
          <h3 className="font-bold mb-1 text-secondary-800 md:text-xl">
            {donation.name}
          </h3>
          <p className="text-[12px] mb-1">تاريخ: {donation.date}</p>
          <Rating rating={donation.rating} classes="" />
        </div>
      </div>

      <textarea
        disabled
        value={donation.description}
        className="w-full h-30 p-4 rounded-lg bg-white mb-2 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-grey-300"
      ></textarea>

      <button className="flex items-center gap-1.5 bg-primary-400 rounded-lg px-4 py-2 text-white hover:bg-primary-500 cursor-pointer">
        <span>تفاصيل</span>
        <span className="rotate-y-180">
          <FontAwesomeIcon icon={faArrowUpRightFromSquare} />
        </span>
      </button>
    </li>
  );
}

export default IncomingDonationsListItem;
