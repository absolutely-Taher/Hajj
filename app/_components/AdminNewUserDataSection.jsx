"use client";

import { faFilePdf, faImage } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useCountryList } from "../_lib/hooks/useCountryList";

export default function DataSection({ title, data, role, highlightData = {} }) {
  const countryList = role === "Campaign" ? useCountryList() : null;

  const country =
    role === "Campaign"
      ? countryList?.find((country) => data?.country === country?.value)?.label
      : null;

  return (
    <section className="bg-white border border-gray-200 rounded-lg p-6">
      <h3 className="text-xl font-bold text-gray-800 mb-6">{title}</h3>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <InfoField
          label="الاسم"
          value={data?.name}
          highlight={!!highlightData?.name}
        />
        <InfoField
          label="البريد الإلكتروني"
          value={data?.email}
          highlight={!!highlightData?.email}
        />
        <InfoField
          label="رقم الجوال"
          value={data?.phone}
          highlight={!!highlightData?.phone}
        />
        {role === "Campaign" && (
          <InfoField
            label="عدد الحجاج"
            value={data?.pilgrimsCount}
            highlight={!!highlightData?.pilgrimsCount}
          />
        )}
        {(role === "Kitchen" || role === "Supplier" || role === "Charity") && (
          <InfoField
            label="العنوان"
            value={data?.address}
            highlight={!!highlightData?.address}
          />
        )}
        {role === "Campaign" && (
          <InfoField
            label="الدولة"
            value={country}
            highlight={!!highlightData?.country}
          />
        )}
      </div>

      <div className="border-t my-6"></div>

      <h4 className="text-lg font-semibold text-gray-700 mb-4">المستندات</h4>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {(role === "Campaign" || role === "Kitchen" || role === "Supplier") && (
          <DocLink
            label="السجل التجاري"
            doc={data?.commercialRegister}
            highlight={!!highlightData?.commercialRegister}
          />
        )}
        {role === "Campaign" && (
          <DocLink
            label="مرجع الحج"
            doc={data?.hajjReference}
            highlight={!!highlightData?.hajjReference}
          />
        )}
        {(role === "Kitchen" || role === "Supplier" || role === "Charity") && (
          <DocLink
            label="تصريح عمل"
            doc={data?.workPermit}
            highlight={!!highlightData?.workPermit}
          />
        )}
      </div>
    </section>
  );
}

function InfoField({ label, value, highlight = false }) {
  return (
    <div
      className={`py-3 px-4 rounded-lg ${
        highlight ? "bg-blue-50 border border-blue-200" : "bg-gray-50"
      }`}
    >
      <div className="text-sm text-gray-500">{label}</div>

      <div className="text-md font-semibold truncate text-gray-800 mt-1">
        {value || "-"}
      </div>
    </div>
  );
}

function DocLink({ doc, label, highlight = false }) {
  if (!doc) return null;
  const url = doc?.file || doc?.image;
  if (!url) return null;
  const isPdf = url?.endsWith(".pdf");

  return (
    <div
      className={`py-3 px-4 rounded-lg ${
        highlight ? "bg-blue-50 border border-blue-200" : "bg-gray-50"
      }`}
    >
      <div className="text-sm text-gray-500">{label}</div>
      <div className="mt-2">
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-white hover:bg-gray-100 text-sm text-gray-700 border border-gray-200 shadow-sm"
        >
          <FontAwesomeIcon
            icon={isPdf ? faFilePdf : faImage}
            className="text-primary-400"
          />
          <span>عرض المستند</span>
        </a>
      </div>
    </div>
  );
}
