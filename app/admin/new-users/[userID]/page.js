import DataSection from "@/app/_components/AdminNewUserDataSection";
import UpdateUserRequestButton from "@/app/_components/UpdateUserRequestButton";
import { getUserRequest } from "@/app/_lib/api/adminAPI";
import { faChevronLeft } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { format } from "date-fns";
import { ar } from "date-fns/locale";
import Link from "next/link";
import { redirect } from "next/navigation";

const roleMap = {
  Campaign: "حملة",
  Kitchen: "مركز إعاشة",
  Supplier: "مورد",
  Charity: "جمعية خيرية",
};

const statusMap = {
  pending: { label: "قيد المراجعة", color: "bg-yellow-100 text-yellow-800" },
  approved: { label: "مقبول", color: "bg-green-100 text-green-800" },
  rejected: { label: "مرفوض", color: "bg-red-100 text-red-800" },
};

export default async function Page({ params }) {
  const resolvedParams = await params;
  const { userID } = resolvedParams;
  const response = await getUserRequest(userID);

  const user = response?.data;

  if (!user) {
    redirect("/admin/new-users");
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
    <div className="p-4">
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
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-2">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            {isUpdate ? "طلب تحديث بيانات" : "طلب تسجيل جديد"} - {roleMap[role]}
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            تاريخ الطلب:{" "}
            {format(new Date(createdAt) || new Date(), "dd MMM, yyyy", {
              locale: ar,
            })}{" "}
            | رقم الطلب: <span className="font-mono">{user?._id}</span>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`px-4 py-1.5 rounded-full text-sm font-semibold ${statusMap[status]?.color}`}
          >
            {statusMap[status]?.label}
          </span>
          {/* <span
            className={`px-4 py-1.5 rounded-full text-sm font-semibold ${
              user?.isVerified
                ? "bg-green-200 text-green-600"
                : "bg-gray-200 text-gray-600"
            }`}
          >
            {user?.isVerified ? "موثق" : "غير موثق"}
          </span> */}

          {status === "pending" && (
            <UpdateUserRequestButton requestID={userID} status={user?.status} />
          )}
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
      {user?.rejectionReason && (
        <div className="bg-red-100 text-red-600 border border-red-600 rounded-lg p-6 text-center">
          سبب آخر رفض:{" "}
          <span className="font-bold">{user?.rejectionReason}</span>
        </div>
      )}
    </div>
  );
}
