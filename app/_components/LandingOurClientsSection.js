"use client";

import {
  faChevronDown,
  faHandHoldingDollar,
  faPeopleGroup,
  faTruck,
  faTruckRampBox,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Image from "next/image";
import Button from "./Button";

import green_dots from "@/public/our-clients-image.png";
import { useState } from "react";

const aboutClientsArticle = {
  a: {
    title: "Title",
    paragraph: "lorem paragraph",
  },
  b: {
    title: "Title",
    paragraph: "lorem paragraph",
  },
  c: {
    title: "Title",
    paragraph: "lorem paragraph",
  },
  d: {
    title: "Title",
    paragraph: "lorem paragraph",
  },
};

export default function LandingOurClientsSection() {
  const [openDetails, setOpenDetails] = useState("");

  function toggleDetailsOf(detailsName) {
    if (detailsName === openDetails) setOpenDetails("");
    else setOpenDetails(detailsName);
  }

  return (
    <section className="bg-primary-200 relative" id="our-clients">
      <Image
        src={green_dots}
        alt="Green Dots"
        width={766}
        height={108}
        className="absolute bottom-0 left-1/2 -translate-x-1/2 z-5"
      />

      <div className="main-container relative z-10 py-10 flex flex-col gap-10 items-center">
        <h2 className="text-6xl font-bold text-primary-500">عملاؤنا</h2>

        <ul className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 justify-center">
          <li
            className={`bg-white p-4 shadow-lg rounded-lg flex flex-col gap-3 justify-center items-center relative ${
              openDetails === "a" &&
              "before:content-[''] before:absolute before:bg-white before:top-full before:left-1/2 before:-translate-x-1/2 before:h-5 before:w-20"
            }`}
          >
            <FontAwesomeIcon
              icon={faHandHoldingDollar}
              className="text-9xl text-gray-900"
            />
            <h3 className="text-3xl font-bold my-2">الجمعيات الخيرية</h3>
            <Button
              onClick={() => toggleDetailsOf("a")}
              size="md"
              type="warning"
              classes="mx-auto"
            >
              <span>التفاصيل</span>
              <span>
                <FontAwesomeIcon icon={faChevronDown} />
              </span>
            </Button>
          </li>

          <li
            className={`bg-white p-4 shadow-lg rounded-lg flex flex-col gap-3 justify-center items-center relative ${
              openDetails === "b" &&
              "before:content-[''] before:absolute before:bg-white before:top-full before:left-1/2 before:-translate-x-1/2 before:h-5 before:w-20"
            }`}
          >
            <FontAwesomeIcon
              icon={faTruck}
              className="text-9xl text-gray-900"
            />
            <h3 className="text-3xl font-bold my-2">الموردين</h3>
            <Button
              onClick={() => toggleDetailsOf("b")}
              size="md"
              type="warning"
              classes="mx-auto"
            >
              <span>التفاصيل</span>
              <span>
                <FontAwesomeIcon icon={faChevronDown} />
              </span>
            </Button>
          </li>

          {/* {(openDetails === "a" || openDetails === "b") && (
            <article className="col-span-full bg-white p-4 shadow-lg rounded-lg">
              <h3>{aboutClientsArticle[openDetails].title}</h3>
              <p>{aboutClientsArticle[openDetails].paragraph}</p>
            </article>
          )} */}

          <li
            className={`bg-white p-4 shadow-lg rounded-lg flex flex-col gap-3 justify-center items-center relative ${
              openDetails === "c" &&
              "before:content-[''] before:absolute before:bg-white before:top-full before:left-1/2 before:-translate-x-1/2 before:h-5 before:w-20"
            }`}
          >
            <FontAwesomeIcon
              icon={faTruckRampBox}
              className="text-9xl text-gray-900"
            />
            <h3 className="text-3xl font-bold my-2">مراكز الإعاشة</h3>
            <Button
              onClick={() => toggleDetailsOf("c")}
              size="md"
              type="warning"
              classes="mx-auto"
            >
              <span>التفاصيل</span>
              <span>
                <FontAwesomeIcon icon={faChevronDown} />
              </span>
            </Button>
          </li>

          <li
            className={`bg-white p-4 shadow-lg rounded-lg flex flex-col gap-3 justify-center items-center relative ${
              openDetails === "d" &&
              "before:content-[''] before:absolute before:bg-white before:top-full before:left-1/2 before:-translate-x-1/2 before:h-5 before:w-20"
            }`}
          >
            <FontAwesomeIcon
              icon={faPeopleGroup}
              className="text-9xl text-gray-900"
            />
            <h3 className="text-3xl font-bold my-2">الحملات</h3>
            <Button
              onClick={() => toggleDetailsOf("d")}
              size="md"
              type="warning"
              classes="mx-auto"
            >
              <span>التفاصيل</span>
              <span>
                <FontAwesomeIcon icon={faChevronDown} />
              </span>
            </Button>
          </li>

          {/* {(openDetails === "c" || openDetails === "d") && (
            <article className="col-span-full bg-white p-4 shadow-lg rounded-lg">
              <h3>{aboutClientsArticle[openDetails].title}</h3>
              <p>{aboutClientsArticle[openDetails].paragraph}</p>
            </article>
          )} */}
        </ul>
      </div>
    </section>
  );
}
