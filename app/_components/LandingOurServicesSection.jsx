"use client";

import {
  faArrowLeft,
  faArrowTrendUp,
  faCircleNodes,
  faFolderTree,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useState } from "react";

const services = {
  a: {
    icon: faCircleNodes,
    paragraph:
      "منصة موحدة تربط جميع الأطراف نجمع بين الحملات، الموردين، شركات الإعاشة، والمطابخ المركزية في سوق إلكتروني متكامل لتسهيل التواصل والتنسيق",
  },
  b: {
    icon: faFolderTree,
    paragraph:
      "تقليل الهدر وتحقيق الاستدامة عبر تحليل البيانات وتوجيه الموارد بدقة، نُسهم في تقديم خدمات غذائية مستدامة وفعّالة خلال المواسم",
  },
  c: {
    icon: faArrowTrendUp,
    paragraph:
      "نُمكِّن الجهات من متابعة أداء الكوادر بشكل لحظي وتحليل جودة الخدمات المقدمة، مما يساعد في اتخاذ قرارات تطويرية سريعة ورفع كفاءة العمل وتحقيق رضا المستفيدين.",
  },
};

export default function LandingOurServicesSection() {
  const [openArticle, setOpenArticle] = useState("a");

  function showArticle(articleID) {
    setOpenArticle(articleID);
  }

  return (
    <section
      className="bg-primary-600 min-h-[40vh] py-16 flex items-center"
      id="our-services"
      aria-label="ماذا نقدم"
    >
      <div className="main-container py-10 w-full">
        <h2 className="text-5xl font-bold mb-10 text-white text-center">
          ماذا نقدم
        </h2>

        <div className="flex flex-col lg:flex-row gap-4">
          <ul className="lg:max-w-64 grid grid-cols-3 lg:grid-cols-1 gap-4">
            <li>
              <button
                onClick={() => showArticle("a")}
                className={`rounded-lg text-sm md:text-xl font-bold py-3 px-5 flex items-center w-full gap-1 md:gap-2 border-1 ${
                  openArticle === "a"
                    ? "text-secondary-500 border-secondary-500 bg-primary-400"
                    : "bg-special-300 text-secondary-700 border-special-300"
                } hover:text-secondary-500 hover:border-secondary-500 hover:bg-primary-400 cursor-pointer transition max-w-full relative h-full`}
                aria-label="توفير منصة إلكترونية موحدة"
              >
                <span className="truncate pl-3">توفير منصة موحدة</span>
                <span className="absolute top-1/2 left-2 -translate-y-1/2">
                  <FontAwesomeIcon icon={faArrowLeft} />
                </span>
              </button>
            </li>
            <li>
              <button
                onClick={() => showArticle("b")}
                className={`rounded-lg text-sm md:text-xl font-bold py-3 px-5 flex items-center w-full gap-1 md:gap-2 border-1 ${
                  openArticle === "b"
                    ? "text-secondary-500 border-secondary-500 bg-primary-400"
                    : "bg-special-300 text-secondary-700 border-special-300"
                } hover:text-secondary-500 hover:border-secondary-500 hover:bg-primary-400 cursor-pointer transition max-w-full relative h-full`}
                aria-label="تنظيم العمليات الميدانية"
              >
                <span className="truncate pl-3">تنظيم العمليات الميدانية</span>
                <span className="absolute top-1/2 left-2 -translate-y-1/2">
                  <FontAwesomeIcon icon={faArrowLeft} />
                </span>
              </button>
            </li>
            <li>
              <button
                onClick={() => showArticle("c")}
                className={`rounded-lg text-sm md:text-xl font-bold py-3 px-5 flex items-center w-full gap-1 md:gap-2 border-1 ${
                  openArticle === "c"
                    ? "text-secondary-500 border-secondary-500 bg-primary-400"
                    : "bg-special-300 text-secondary-700 border-special-300"
                } hover:text-secondary-500 hover:border-secondary-500 hover:bg-primary-400 cursor-pointer transition max-w-full relative h-full`}
                aria-label="متابعة أداء الكوادر ورفع جودة الخدمات"
              >
                <span className="truncate pl-3">
                  متابعة أداء الكوادر ورفع جودة الخدمات
                </span>
                <span className="absolute top-1/2 left-2 -translate-y-1/2">
                  <FontAwesomeIcon icon={faArrowLeft} />
                </span>
              </button>
            </li>
          </ul>

          <article className="flex-1 bg-primary-100 text-center rounded-lg shadow-lg p-6">
            <h3 className="text-9xl mb-6 text-neutral-900">
              <FontAwesomeIcon icon={services[openArticle].icon} />
            </h3>

            <p className="text-2xl font-bold">
              {services[openArticle].paragraph}
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
