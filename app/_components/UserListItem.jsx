"use client";

import {
  faDollarSign,
  faEnvelope,
  faEye,
  faFilePdf,
  faHandHoldingHeart,
  faImage,
  faMapMarkerAlt,
  faPhone,
  faUser,
  faUsers,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { format } from "date-fns";
import Link from "next/link";
import { useCountryList } from "../_lib/hooks/useCountryList";
import Button from "./Button";

const roleMap = {
  Campaign: "حملة",
  Kitchen: "مطبخ",
  Supplier: "مورد",
  Charity: "جمعية خيرية",
};

const statusMap = {
  pending: { label: "قيد المراجعة", color: "bg-yellow-100 text-yellow-800" },
  approved: { label: "مقبول", color: "bg-green-100 text-green-800" },
  rejected: { label: "مرفوض", color: "bg-red-100 text-red-800" },
};

// const verificationMap = {
//   true: { label: "موثق", color: "bg-blue-100 text-blue-800" },
//   false: { label: "غير موثق", color: "bg-gray-100 text-gray-600" },
// };

function DocPreview({ doc, label }) {
  if (!doc) return null;
  const url = doc?.file || doc?.image;
  if (!url) return null;
  const isPdf = url?.endsWith(".pdf");

  return (
    <Link
      href={url}
      target="_blank"
      className="flex items-center gap-2 px-2 py-1 bg-gray-50 rounded-md hover:bg-gray-100 "
    >
      <FontAwesomeIcon
        icon={isPdf ? faFilePdf : faImage}
        className="text-primary-400 text-sm"
      />
      <span className="text-xs text-gray-600">{label}</span>
    </Link>
  );
}

function UserListItem({ user }) {
  const countryList = useCountryList();

  const {
    _id,
    name,
    email,
    phone,
    role,
    isVerified,
    status,
    address,
    pilgrimsCount,
    country,
    sales,
    currentBalance,
    totalBalance,
    donations,
    commercialRegister,
    hajjReference,
    workPermit,
    createdAt,
    updatedAt,
  } = user;

  const countryLabel = countryList?.find((opt) => opt?.value === country);
  // console.log(countryList);
  // console.log(country);
  // console.log(countryLabel);

  const roleLabel = roleMap[role] || role;
  const statusInfo = statusMap[status] || {
    label: status,
    color: "bg-gray-100 text-gray-800",
  };
  // const verificationInfo = verificationMap[isVerified] || verificationMap.false;

  return (
    <article className="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className="flex flex-col">
        {/* Main Content */}
        <section className="flex-1 p-6">
          {/* Header */}
          <header className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 gap-2">
            <div className="flex flex-wrap items-center gap-3">
              <h3 className="text-xl font-bold text-gray-800">{name}</h3>
              <span
                className={`px-3 py-1 rounded-full text-xs font-medium ${statusInfo?.color}`}
              >
                {statusInfo?.label}
              </span>
              {/* <span
                className={`px-3 py-1 rounded-full text-xs font-medium ${verificationInfo?.color}`}
              >
                {verificationInfo?.label}
              </span> */}
            </div>

            <div className="flex flex-wrap gap-4">
              <time className="text-xs text-gray-500" dateTime={createdAt}>
                <span>تاريخ الإنشاء: </span>
                {format(createdAt, "MMM dd, yyyy")}
              </time>
              <time className="text-xs text-gray-500" dateTime={updatedAt}>
                <span>تاريخ التحديث: </span>
                {format(updatedAt, "MMM dd, yyyy")}
              </time>
            </div>
          </header>

          {/* Role Badge */}
          <div className="mb-4">
            <span className="inline-flex items-center gap-2 px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-medium">
              <FontAwesomeIcon icon={faUser} className="text-xs" />
              {roleLabel}
            </span>
          </div>

          {/* Contact Information */}
          <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
            <div className="flex items-center gap-2">
              <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary-100 text-primary-600">
                <FontAwesomeIcon icon={faEnvelope} className="text-sm" />
              </span>

              <div className="min-w-0">
                <div className="text-xs text-gray-500">البريد الإلكتروني</div>
                <div className="text-sm font-medium text-gray-700 truncate">
                  {email}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary-100 text-primary-600">
                <FontAwesomeIcon icon={faPhone} className="text-sm" />
              </span>
              <div className="min-w-0">
                <div className="text-xs text-gray-500">رقم الجوال</div>
                <div className="text-sm font-medium text-gray-700">{phone}</div>
              </div>
            </div>

            {address && (
              <div className="flex items-center gap-2">
                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary-100 text-primary-600">
                  <FontAwesomeIcon icon={faMapMarkerAlt} className="text-sm" />
                </span>
                <div className="min-w-0">
                  <div className="text-xs text-gray-500">العنوان</div>
                  <div className="text-sm font-medium text-gray-700 truncate">
                    {address || "-"}
                  </div>
                </div>
              </div>
            )}
          </section>

          {/* Role-Specific Information */}
          <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
            {role === "Campaign" && (
              <>
                {pilgrimsCount && (
                  <div className="flex items-center gap-2">
                    <span className="flex items-center justify-center w-8 h-8 rounded-full bg-green-100 text-green-600">
                      <FontAwesomeIcon icon={faUsers} className="text-sm" />
                    </span>
                    <div>
                      <div className="text-xs text-gray-500">عدد الحجاج</div>
                      <div className="text-sm font-medium text-gray-700">
                        {pilgrimsCount}
                      </div>
                    </div>
                  </div>
                )}
                {country && (
                  <div className="flex items-center gap-2">
                    <span className="flex items-center justify-center w-8 h-8 rounded-full bg-blue-100 text-blue-600">
                      <FontAwesomeIcon
                        icon={faMapMarkerAlt}
                        className="text-sm"
                      />
                    </span>
                    <div>
                      <div className="text-xs text-gray-500">الدولة</div>
                      <div className="text-sm font-medium text-gray-700">
                        {/* {country} */}
                        {countryLabel?.label ?? country}
                      </div>
                    </div>
                  </div>
                )}
              </>
            )}

            {(role === "Kitchen" || role === "Supplier") && (
              <>
                {/* {rating !== undefined && (
                  <div className="flex items-center gap-2">
                    <span className="flex items-center justify-center w-8 h-8 rounded-full bg-yellow-100 text-yellow-600">
                      <FontAwesomeIcon icon={faStar} className="text-sm" />
                    </span>
                    <div>
                      <div className="text-xs text-gray-500">التقييم</div>
                      <div className="text-sm font-medium text-gray-700">
                        {rating}/5
                      </div>
                    </div>
                  </div>
                )} */}
                {sales !== undefined && (
                  <div className="flex items-center gap-2">
                    <span className="flex items-center justify-center w-8 h-8 rounded-full bg-green-100 text-green-600">
                      <FontAwesomeIcon
                        icon={faDollarSign}
                        className="text-sm"
                      />
                    </span>
                    <div>
                      <div className="text-xs text-gray-500">المبيعات</div>
                      <div className="text-sm font-medium text-gray-700">
                        {sales}
                      </div>
                    </div>
                  </div>
                )}
                {totalBalance !== undefined && (
                  <div className="flex items-center gap-2">
                    <span className="flex items-center justify-center w-8 h-8 rounded-full bg-purple-100 text-purple-600">
                      <FontAwesomeIcon
                        icon={faDollarSign}
                        className="text-sm"
                      />
                    </span>
                    <div>
                      <div className="text-xs text-gray-500">الرصيد</div>
                      <div className="text-sm font-medium text-gray-700">
                        {totalBalance?.toFixed(2) || "-"}
                      </div>
                    </div>
                  </div>
                )}
                {currentBalance !== undefined && (
                  <div className="flex items-center gap-2">
                    <span className="flex items-center justify-center w-8 h-8 rounded-full bg-purple-100 text-purple-600">
                      <FontAwesomeIcon
                        icon={faDollarSign}
                        className="text-sm"
                      />
                    </span>
                    <div>
                      <div className="text-xs text-gray-500">
                        القيمة المستحقة
                      </div>
                      <div className="text-sm font-medium text-gray-700">
                        {currentBalance?.toFixed(2) || "-"}
                      </div>
                    </div>
                  </div>
                )}
              </>
            )}

            {role === "Charity" && donations !== undefined && (
              <div className="flex items-center gap-2">
                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-red-100 text-red-600">
                  <FontAwesomeIcon
                    icon={faHandHoldingHeart}
                    className="text-sm"
                  />
                </span>
                <div>
                  <div className="text-xs text-gray-500">التبرعات</div>
                  <div className="text-sm font-medium text-gray-700">
                    {donations || "-"}
                  </div>
                </div>
              </div>
            )}
          </section>

          {/* Documents */}
          <section className="border-t border-gray-100 pt-4">
            <h4 className="text-sm font-semibold text-gray-700 mb-3">
              المستندات المرفقة
            </h4>
            <div className="flex flex-wrap gap-2">
              {(role === "Campaign" ||
                role === "Kitchen" ||
                role === "Supplier") && (
                <DocPreview doc={commercialRegister} label="السجل التجاري" />
              )}
              {role === "Campaign" && (
                <DocPreview doc={hajjReference} label="مرجع الحج" />
              )}
              {(role === "Kitchen" ||
                role === "Supplier" ||
                role === "Charity") && (
                <DocPreview doc={workPermit} label="تصريح العمل" />
              )}
            </div>
          </section>
        </section>

        {/* Actions */}
        <section className="bg-gray-50 p-4 flex justify-end">
          <Button size="lg" classes="w-fit">
            <Link href={`/admin/users/${_id}`}>
              <FontAwesomeIcon icon={faEye} className="ml-2" />
              عرض التفاصيل
            </Link>
          </Button>
        </section>
      </div>
    </article>
  );
}

export default UserListItem;
