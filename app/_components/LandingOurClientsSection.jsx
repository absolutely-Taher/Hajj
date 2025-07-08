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

import green_dots from "@/public/our-clients-image.png";
import { useState } from "react";

const aboutClientsArticle = {
  a: {
    title: "من هم الجمعيات الخيرية؟",
    paragraph:
      "الجمعيات الخيرية هي جهات غير ربحية تعمل على تقديم المساعدات والدعم للفئات المحتاجة، وقد تشمل خدماتها توزيع الوجبات، توفير السلال الغذائية، تقديم الدعم المالي أو الخدمات الاجتماعية، وتشارك في مواسم الحج أحيانًا عبر تقديم الوجبات المجانية أو الخدمات التطوعية للحجاج المحتاجين أو حملات الحج منخفضة التكلفة.",
  },
  b: {
    title: "من هم الموردين",
    paragraph:
      "الموردون هم الجهات أو الشركات التي تقدم الخدمات أو المنتجات لحملات الحج، مثل خدمات النقل، الوجبات الغذائية، تأجير الخيام، التنظيف، أو الرعاية الصحية، حيث يتعاملون مع الحملات لتلبية احتياجات الحجاج خلال فترة الحج",
  },
  c: {
    title: "من هم مراكز الإعاشة",
    paragraph:
      "شركات الإعاشة هي الشركات المتخصصة في تجهيز وتقديم الوجبات الغذائية، وتوفير خدمات الطعام والشراب للحملات والحجاج، وتشمل خدماتها إعداد الطعام بكميات كبيرة، توزيعه، وتقديمه وفق معايير الصحة والسلامة، وتعمل غالبًا مع حملات الحج والعمرة أو الجهات المنظمة لتوفير الإعاشة في المشاعر المقدسة ومناطق الإقامة.",
  },
  d: {
    title: "من هم حملات الحج",
    paragraph:
      "حملات الحج هي الجهات أو المؤسسات المرخصة التي تتولى تنظيم رحلات الحج، وتشرف على توفير جميع الخدمات اللازمة للحجاج مثل النقل، السكن، الإعاشة، والإرشاد الديني، وتنسق مع مختلف الأطراف لضمان راحة الحجاج وأداء المناسك بيسر وسهولة.",
  },
};

export default function LandingOurClientsSection() {
  const [openDetails, setOpenDetails] = useState("");

  function toggleDetailsOf(detailsName) {
    if (detailsName === openDetails) setOpenDetails("");
    else setOpenDetails(detailsName);
  }

  const clients = [
    {
      key: "a",
      icon: faHandHoldingDollar,
      title: "الجمعيات الخيرية",
    },
    {
      key: "b",
      icon: faTruck,
      title: "الموردين",
    },
    {
      key: "c",
      icon: faTruckRampBox,
      title: "مراكز الإعاشة",
    },
    {
      key: "d",
      icon: faPeopleGroup,
      title: "الحملات",
    },
  ];

  return (
    <section
      className="bg-primary-200 relative min-h-[40vh] py-16"
      id="our-clients"
      aria-label="عملاؤنا"
    >
      <Image
        src={green_dots}
        alt="Green Dots"
        width={766}
        height={108}
        className="absolute bottom-0 left-1/2 -translate-x-1/2 z-5"
      />

      <div className="main-container relative z-10 py-10 flex flex-col gap-10 items-center">
        <h2 className="text-6xl font-bold text-primary-500 mb-8">عملاؤنا</h2>
        <ul className="flex flex-col gap-5 w-full max-w-3xl mx-auto">
          {clients.map((client) => (
            <li key={client.key} className="w-full">
              <button
                onClick={() => toggleDetailsOf(client.key)}
                aria-expanded={openDetails === client.key}
                aria-controls={`client-details-${client.key}`}
                className={`w-full bg-white p-6 shadow-lg rounded-lg flex items-center justify-between gap-4 transition-all duration-300 text-right focus:outline-none ${
                  openDetails === client.key ? "ring-2 ring-primary-400" : ""
                }`}
                tabIndex={0}
              >
                <div className="flex items-center gap-4">
                  <FontAwesomeIcon
                    icon={client.icon}
                    className="text-4xl text-gray-900"
                  />
                  <span className="text-2xl font-bold">{client.title}</span>
                </div>
                <FontAwesomeIcon
                  icon={faChevronDown}
                  className={`text-xl text-primary-600 transition-transform duration-200 ${
                    openDetails === client.key ? "rotate-180" : ""
                  }`}
                />
              </button>
              <div
                id={`client-details-${client.key}`}
                className={`overflow-hidden transition-all duration-300 ${
                  openDetails === client.key
                    ? "max-h-60 opacity-100 mt-2"
                    : "max-h-0 opacity-0 mt-0"
                }`}
                aria-hidden={openDetails !== client.key}
              >
                <article className="bg-white rounded-lg p-6 shadow-inner text-center">
                  <h4 className="text-xl font-bold mb-2 text-primary-700">
                    {aboutClientsArticle[client.key].title}
                  </h4>
                  <p className="text-gray-700 text-lg">
                    {aboutClientsArticle[client.key].paragraph}
                  </p>
                </article>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
