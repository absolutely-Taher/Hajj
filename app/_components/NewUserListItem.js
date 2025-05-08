"use client";

import Image from "next/image";

import defaultImage from "@/public/default-image.svg";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEye } from "@fortawesome/free-solid-svg-icons";
import Link from "next/link";

function NewUserListItem({ request }) {
  return (
    <li className="flex gap-2 items-start">
      <h2 className="vertical-words shadow-lg rounded-lg p-2 bg-secondary-400 text-xl font-semibold">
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
      </Link>
    </li>
  );
}

export default NewUserListItem;
