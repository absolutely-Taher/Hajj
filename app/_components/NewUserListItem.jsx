"use client";

import {
  faEnvelope,
  faEye,
  faFilePdf,
  faImage,
  faPhone,
  faUser,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { format } from "date-fns";
import Link from "next/link";
import { useCountryList } from "../_lib/hooks/useCountryList";
import Button from "./Button";
import UpdateUserRequestButton from "./UpdateUserRequestButton";

function UserField({ label, value, icon }) {
  return (
    <div className="flex items-center gap-2 min-w-0">
      <span className="flex items-center justify-center h-10 w-10 rounded-full bg-primary-400 text-white">
        <FontAwesomeIcon icon={icon} />
      </span>
      <div className="flex flex-col min-w-0">
        <span className="text-sm text-gray-500 mb-0.5">{label}</span>
        <span className="text-base font-medium text-gray-700 truncate">
          {value || "-"}
        </span>
      </div>
    </div>
  );
}

function DocLink({ doc, label }) {
  if (!doc) return null;
  const url = doc?.file || doc?.image;
  if (!url) return null;
  const isPdf = url.endsWith(".pdf");
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 px-3 py-1 rounded bg-gray-100 hover:bg-gray-200 text-sm text-gray-700 border border-gray-200"
    >
      <FontAwesomeIcon
        icon={isPdf ? faFilePdf : faImage}
        className="text-primary-400"
      />
      <span>{label}</span>
    </a>
  );
}

function renderDocs(requestedData, currentData, role) {
  // Show all relevant docs for the user type
  const docs = [];
  if (role === "Campaign") {
    docs.push(
      <DocLink
        key="cr"
        doc={
          requestedData?.commercialRegister || currentData?.commercialRegister
        }
        label="السجل التجاري"
      />,
      <DocLink
        key="hra"
        doc={
          requestedData?.hajjReferenceArabic || currentData?.hajjReferenceArabic
        }
        label="مرجع الحج (عربي)"
      />,
      <DocLink
        key="hrf"
        doc={
          requestedData?.hajjReferenceForeign ||
          currentData?.hajjReferenceForeign
        }
        label="مرجع الحج (أجنبي)"
      />,
      <DocLink
        key="hr"
        doc={requestedData?.hajjReference || currentData?.hajjReference}
        label="مرجع الحج"
      />
    );
  }
  if (role === "Kitchen" || role === "Supplier") {
    docs.push(
      <DocLink
        key="cr"
        doc={
          requestedData?.commercialRegister || currentData?.commercialRegister
        }
        label="السجل التجاري"
      />,
      <DocLink
        key="wp"
        doc={requestedData?.workPermit || currentData?.workPermit}
        label="تصريح العمل"
      />
    );
  }
  if (role === "Charity") {
    docs.push(
      <DocLink
        key="wp"
        doc={requestedData?.workPermit || currentData?.workPermit}
        label="تصريح العمل"
      />
    );
  }
  return (
    <div className="flex flex-wrap gap-2 mt-2">{docs?.filter(Boolean)}</div>
  );
}

function renderFields(data, role) {
  const countryList = role === "Campaign" ? useCountryList() : null;

  const country =
    role === "Campaign"
      ? countryList?.find((country) => data?.country === country?.value)?.label
      : null;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
      <UserField label="الاسم" value={data?.name} icon={faUser} />
      <UserField
        label="البريد الإلكتروني"
        value={data?.email}
        icon={faEnvelope}
      />
      <UserField label="رقم الجوال" value={data?.phone} icon={faPhone} />
      <UserField label="نوع العضوية" value={role} icon={faUser} />
      {data?.address && (
        <UserField label="العنوان" value={data?.address} icon={faUser} />
      )}
      {data?.country && (
        <UserField label="الدولة" value={country} icon={faUser} />
      )}
      {data?.pilgrimsCount && (
        <UserField
          label="عدد الحجاج"
          value={data?.pilgrimsCount}
          icon={faUser}
        />
      )}
    </div>
  );
}

function NewUserListItem({ user, countryList }) {
  const {
    status,
    type,
    role,
    requestedData,
    currentData,
    createdAt,
    updatedAt,
  } = user;

  const isUpdate = type === "update";
  const statusLabel =
    status === "pending"
      ? "بانتظار الموافقة"
      : status === "approved"
      ? "تمت الموافقة"
      : status === "rejected"
      ? "مرفوض"
      : status;
  const statusColor =
    status === "pending"
      ? "bg-orange-100 text-orange-500"
      : status === "approved"
      ? "bg-green-100 text-green-600"
      : "bg-red-100 text-red-600";

  return (
    <article className="flex flex-col lg:flex-row bg-white rounded-xl shadow-md overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-lg border border-gray-100">
      <section className="flex-1 p-6 flex flex-col justify-between">
        <header className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 gap-2">
          <div className="flex items-center gap-2">
            <span
              className={`px-4 py-1 rounded-full text-sm font-medium ${statusColor}`}
            >
              {statusLabel}
            </span>

            <span className="text-xs text-gray-400">
              {type === "update" ? "تحديث بيانات" : "مستخدم جديد"}
            </span>
          </div>

          <div className="flex flex-wrap gap-4">
            <time className="text-xs text-gray-500" dateTime={createdAt}>
              <span>تاريخ الإنشاء: </span>
              {format(createdAt || new Date(), "MMM dd, yyyy")}
            </time>
            <time className="text-xs text-gray-500" dateTime={updatedAt}>
              <span>تاريخ التحديث: </span>
              {format(updatedAt || new Date(), "MMM dd, yyyy")}
            </time>
          </div>
        </header>

        {isUpdate ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <section
              aria-label="البيانات الحالية"
              className="bg-gray-50 rounded-lg p-4"
            >
              <h3 className="text-base font-semibold text-gray-700 mb-2">
                البيانات الحالية
              </h3>
              {renderFields(currentData, role)}
              {renderDocs(null, currentData, role)}
            </section>

            <section
              aria-label="البيانات المطلوبة"
              className="bg-blue-50 rounded-lg p-4"
            >
              <h3 className="text-base font-semibold text-blue-700 mb-2">
                البيانات المطلوبة
              </h3>
              {renderFields(requestedData, role, countryList)}
              {renderDocs(requestedData, null, role)}
            </section>
          </div>
        ) : (
          <section aria-label="بيانات المستخدم الجديد" className="mb-4">
            {renderFields(requestedData, role)}
            {renderDocs(requestedData, null, role)}
          </section>
        )}

        <footer className="flex flex-wrap gap-2 mt-4">
          {user?.status === "pending" && (
            <UpdateUserRequestButton requestID={user?._id} />
          )}

          <Link href={`/admin/new-users/${user?._id}`}>
            <Button
              type="custom"
              classes="bg-blue-500 hover:bg-blue-700 text-white"
            >
              <span>
                <FontAwesomeIcon icon={faEye} />
              </span>
              <span>عرض التفاصيل</span>
            </Button>
          </Link>
        </footer>
      </section>
    </article>
  );
}

export default NewUserListItem;
