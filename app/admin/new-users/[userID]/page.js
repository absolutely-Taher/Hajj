import Button from "@/app/_components/Button";
import UpdateUserRequestButton from "@/app/_components/UpdateUserRequestButton";
import { getUserRequest } from "@/app/_lib/api/adminAPI";
import {
  faChevronLeft,
  faFilePdf,
  faImage,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";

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
  const url = doc.file?.secure_url || doc.image?.secure_url;
  if (!url) return null;
  const isPdf = url.endsWith(".pdf");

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

function DataSection({ title, data, role, highlightData = {} }) {
  return (
    <section className="bg-white border border-gray-200 rounded-lg p-6">
      <h3 className="text-xl font-bold text-gray-800 mb-6">{title}</h3>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <InfoField
          label="الاسم"
          value={data.name}
          highlight={!!highlightData.name}
        />
        <InfoField
          label="البريد الإلكتروني"
          value={data.email}
          highlight={!!highlightData.email}
        />
        <InfoField
          label="رقم الجوال"
          value={data.phone}
          highlight={!!highlightData.phone}
        />
        {role === "Campaign" && (
          <InfoField
            label="عدد الحجاج"
            value={data.pilgrimsCount}
            highlight={!!highlightData.pilgrimsCount}
          />
        )}
        {(role === "Kitchen" || role === "Supplier" || role === "Charity") && (
          <InfoField
            label="العنوان"
            value={data.address}
            highlight={!!highlightData.address}
          />
        )}
        {role === "Campaign" && (
          <InfoField
            label="الدولة"
            value={data.country}
            highlight={!!highlightData.country}
          />
        )}
      </div>

      <div className="border-t my-6"></div>

      <h4 className="text-lg font-semibold text-gray-700 mb-4">المستندات</h4>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {(role === "Campaign" || role === "Kitchen" || role === "Supplier") && (
          <DocLink
            label="السجل التجاري"
            doc={data.commercialRegister}
            highlight={!!highlightData.commercialRegister}
          />
        )}
        {role === "Campaign" && (
          <DocLink
            label="مرجع الحج"
            doc={data.hajjReference}
            highlight={!!highlightData.hajjReference}
          />
        )}
        {(role === "Kitchen" || role === "Supplier" || role === "Charity") && (
          <DocLink
            label="تصريح عمل"
            doc={data.workPermit}
            highlight={!!highlightData.workPermit}
          />
        )}
      </div>
    </section>
  );
}

export default async function Page({ params }) {
  const resolvedParams = await params;
  const { userID } = resolvedParams;
  const response = await getUserRequest(userID);

  const user = response.data;

  if (!user) {
    return (
      <div className="p-8 text-center text-gray-500">
        <h1 className="text-2xl font-bold">لم يتم العثور على الطلب</h1>
        <p className="mt-2">
          لم نتمكن من العثور على طلب بالمعرف التالي: {userID}
        </p>
      </div>
    );
  }

  const { role, status, type, createdAt, requestedData, currentData } = user;
  const isUpdate = type === "update";

  // For update requests, merge current data with requested changes for the "after" view
  const finalRequestedData = isUpdate
    ? { ...currentData, ...requestedData }
    : requestedData;

  // Determine which fields have changed to highlight them
  const changedFields = {};
  if (isUpdate) {
    for (const key in requestedData) {
      if (
        JSON.stringify(requestedData[key]) !== JSON.stringify(currentData[key])
      ) {
        changedFields[key] = true;
      }
    }
  }

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-8 min-h-screen">
      <nav>
        <Link
          href="/admin/new-users"
          className="flex items-center gap-1 mb-2 text-primary-400 hover:underline text-sm"
        >
          <span>رجوع لطلبات المستخدمين</span>
          <FontAwesomeIcon icon={faChevronLeft} />
        </Link>
      </nav>

      {/* Header */}
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            {isUpdate ? "طلب تحديث بيانات" : "طلب تسجيل جديد"} - {roleMap[role]}
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            تاريخ الطلب: {new Date(createdAt).toLocaleDateString("ar-EG")} | رقم
            الطلب: <span className="font-mono">{user._id}</span>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`px-4 py-1.5 rounded-full text-sm font-semibold ${statusMap[status].color}`}
          >
            {statusMap[status].label}
          </span>
          {/* <span
            className={`px-4 py-1.5 rounded-full text-sm font-semibold ${
              user.isVerified
                ? "bg-green-200 text-green-600"
                : "bg-gray-200 text-gray-600"
            }`}
          >
            {user.isVerified ? "موثق" : "غير موثق"}
          </span> */}

          <UpdateUserRequestButton requestID={userID} status={user.status} />
        </div>
      </header>

      {isUpdate ? (
        <div className="flex flex-col gap-6">
          <DataSection
            title="البيانات الحالية"
            data={currentData}
            role={role}
          />
          <DataSection
            title="البيانات المطلوبة للتحديث"
            data={finalRequestedData}
            role={role}
            highlightData={changedFields}
          />
        </div>
      ) : (
        <DataSection title="تفاصيل الطلب" data={requestedData} role={role} />
      )}

      {/* Admin Notes Section */}
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <h2 className="text-xl font-bold text-gray-800">ملاحظات الإدارة</h2>
        <div className="mt-4">
          <textarea
            className="w-full border border-gray-300 rounded-md p-3 h-32 focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-transparent transition"
            placeholder="أضف ملاحظات داخلية عن هذا الطلب..."
          ></textarea>
        </div>
        <div className="mt-3 flex justify-end">
          <Button>حفظ الملاحظات</Button>
        </div>
      </div>
    </div>
  );
}
