import Button from "@/app/_components/Button";
import PayToOwer from "@/app/_components/PayToOwer";
import { getUser } from "@/app/_lib/api/adminAPI";
import { getKitchenMeals } from "@/app/_lib/api/mealsAPI";
import { getSupplierProducts } from "@/app/_lib/api/productAPI";
import { getUserSurplus } from "@/app/_lib/api/surplusAPI";
import {
  faChevronLeft,
  faDollarSign,
  faEnvelope,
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
import { ar } from "date-fns/locale";
import Image from "next/image";
import Link from "next/link";

const roleMap = {
  Campaign: "حملة",
  Kitchen: "مركز الإعاشة",
  Supplier: "مورد",
  Charity: "جمعية خيرية",
};

const statusMap = {
  pending: { label: "قيد المراجعة", color: "bg-yellow-100 text-yellow-800" },
  approved: { label: "مقبول", color: "bg-green-100 text-green-800" },
  rejected: { label: "مرفوض", color: "bg-red-100 text-red-800" },
};

function InfoField({ label, value, icon }) {
  return (
    <div className="flex items-center gap-3 py-3 px-4 bg-gray-50 rounded-lg">
      <span className="flex items-center justify-center w-10 h-10 rounded-full bg-primary-100 text-primary-600">
        <FontAwesomeIcon icon={icon} className="text-sm" />
      </span>
      <div className="min-w-0 flex-1">
        <div className="text-sm text-gray-500">{label}</div>
        <div className="text-base font-semibold text-gray-800 truncate">
          {value || "-"}
        </div>
      </div>
    </div>
  );
}

function DocLink({ doc, label }) {
  if (!doc) return null;
  const url = doc?.file || doc?.image;
  if (!url) return null;
  const isPdf = url?.endsWith(".pdf");

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center gap-3 p-4 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
    >
      <span className="flex items-center justify-center w-10 h-10 rounded-full bg-primary-100 text-primary-600">
        <FontAwesomeIcon
          icon={isPdf ? faFilePdf : faImage}
          className="text-sm"
        />
      </span>
      <div className="min-w-0 flex-1">
        <div className="text-sm font-medium text-gray-800">{label}</div>
        <div className="text-xs text-gray-500">
          {isPdf ? "ملف PDF" : "صورة"}
        </div>
      </div>
      <FontAwesomeIcon icon={faImage} className="text-gray-400" />
    </a>
  );
}

export default async function Page({ params }) {
  const resolvedParams = await params;
  const { userID } = resolvedParams;
  const response = await getUser(userID);

  const user = response.data;

  if (!user) {
    return (
      <div className="p-8 text-center text-gray-500">
        <h1 className="text-2xl font-bold">لم يتم العثور على المستخدم</h1>
        <p className="mt-2">
          لم نتمكن من العثور على مستخدم بالمعرف التالي: {userID}
        </p>
      </div>
    );
  }

  const {
    name,
    email,
    phone,
    role,
    // isVerified,
    status,
    address,
    pilgrimsCount,
    country,
    // rating,
    sales,
    totalBalance,
    currentBalance,
    donations,
    commercialRegister,
    hajjReference,
    workPermit,
    createdAt,
    updatedAt,
  } = user;

  let meals = [];
  let products = [];
  let surplus = (await getUserSurplus(userID)).data;

  if (role === "Kitchen") {
    const response = await getKitchenMeals(userID);
    meals = response?.data;
  }
  if (role === "Supplier") {
    const response = await getSupplierProducts(userID);
    products = response?.data;
  }

  const roleLabel = roleMap?.[role] || role;
  const statusInfo = statusMap?.[status] || {
    label: status,
    color: "bg-gray-100 text-gray-800",
  };
  // const verificationInfo = verificationMap[isVerified] || verificationMap.false;

  return (
    <div className="p-4">
      <nav>
        <Link
          href="/admin/users"
          className="flex items-center gap-1 mb-2 text-primary-400 hover:underline text-sm"
        >
          <span>رجوع لقائمة المستخدمين</span>
          <FontAwesomeIcon icon={faChevronLeft} />
        </Link>
      </nav>

      {/* Header */}
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            تفاصيل المستخدم - {name}
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            نوع العضوية: {roleLabel} | تاريخ التسجيل:{" "}
            {format(
              new Date(createdAt) || new Date(),
              "dd MMM, yyyy | aa hh:mm",
              {
                locale: ar,
              }
            )}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span
            className={`px-4 py-1.5 rounded-full text-sm font-semibold ${statusInfo.color}`}
          >
            {statusInfo.label}
          </span>
          {/* <span
            className={`px-4 py-1.5 rounded-full text-sm font-semibold ${verificationInfo.color}`}
          >
            {verificationInfo.label}
          </span> */}
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <main className="lg:col-span-2 space-y-6">
          {/* Basic Information */}
          <section className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-6">
              المعلومات الأساسية
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <InfoField label="الاسم" value={name} icon={faUser} />
              <InfoField
                label="البريد الإلكتروني"
                value={email}
                icon={faEnvelope}
              />
              <InfoField label="رقم الجوال" value={phone} icon={faPhone} />
              {address && (
                <InfoField
                  label="العنوان"
                  value={address}
                  icon={faMapMarkerAlt}
                />
              )}
            </div>
          </section>

          {/* Role-Specific Information */}
          <section className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-6">
              معلومات {roleLabel}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-3">
              {role === "Campaign" && (
                <>
                  {pilgrimsCount && (
                    <InfoField
                      label="عدد الحجاج"
                      value={pilgrimsCount}
                      icon={faUsers}
                    />
                  )}

                  {country && (
                    <InfoField
                      label="الدولة"
                      value={country}
                      icon={faMapMarkerAlt}
                    />
                  )}
                </>
              )}

              {(role === "Kitchen" || role === "Supplier") && (
                <>
                  {sales !== undefined && (
                    <InfoField
                      label="المبيعات"
                      value={String(sales?.toFixed(2))}
                      icon={faDollarSign}
                    />
                  )}
                  {totalBalance !== undefined && (
                    <InfoField
                      label="الرصيد"
                      value={totalBalance?.toFixed(2)}
                      icon={faDollarSign}
                    />
                  )}
                  {currentBalance !== undefined && (
                    <InfoField
                      label="القيمة المستحقة"
                      value={currentBalance?.toFixed(2)}
                      icon={faDollarSign}
                    />
                  )}
                </>
              )}

              {role === "Charity" && donations !== undefined && (
                <InfoField
                  label="التبرعات"
                  value={donations}
                  icon={faHandHoldingHeart}
                />
              )}
            </div>

            {currentBalance && (
              <PayToOwer userID={user?._id} userType={user?.role} />
            )}
          </section>

          {/* Documents */}
          <section className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-6">
              المستندات المرفقة
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {(role === "Campaign" ||
                role === "Kitchen" ||
                role === "Supplier") && (
                <DocLink doc={commercialRegister} label="السجل التجاري" />
              )}
              {role === "Campaign" && (
                <DocLink doc={hajjReference} label="مرجع الحج" />
              )}
              {(role === "Kitchen" ||
                role === "Supplier" ||
                role === "Charity") && (
                <DocLink doc={workPermit} label="تصريح العمل" />
              )}
            </div>
          </section>
        </main>

        {/* Sidebar */}
        <aside className="space-y-6">
          {/* Account Information */}
          <section className="bg-white rounded-xl shadow-md p-6">
            <h3 className="text-lg font-bold text-gray-800 mb-4">
              معلومات الحساب
            </h3>

            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-500">تاريخ التسجيل:</span>
                <time
                  className="text-sm font-medium text-gray-800"
                  dateTime={createdAt}
                >
                  {format(
                    new Date(createdAt) || new Date(),
                    "dd MMM, yyyy | aa hh:mm",
                    {
                      locale: ar,
                    }
                  )}
                </time>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-500">آخر تحديث:</span>
                <time
                  className="text-sm font-medium text-gray-800"
                  dateTime={updatedAt}
                >
                  {format(
                    new Date(updatedAt) || new Date(),
                    "dd MMM, yyyy | aa hh:mm",
                    {
                      locale: ar,
                    }
                  )}
                </time>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-500">معرف المستخدم:</span>
                <span className="text-sm font-mono text-gray-800 truncate">
                  {user?._id}
                </span>
              </div>
            </div>
          </section>
        </aside>
      </div>

      {/* User Items Section */}
      {(user?.role === "Supplier" || user?.role === "Kitchen") && (
        <>
          {/* Products/Meals List */}
          <section className="bg-white rounded-xl shadow-md p-6 mt-4">
            <h2 className="text-xl font-bold text-gray-800 mb-4">
              قائمة {user?.role === "Kitchen" ? "الوجبات" : "الموارد"}
            </h2>
            {user?.role === "Supplier" && products?.length > 0 ? (
              <ul
                className="flex gap-4 overflow-x-auto pb-2 snap-x"
                style={{ WebkitOverflowScrolling: "touch" }}
              >
                {products?.map((product) => (
                  <li
                    key={product?._id}
                    className="w-[260px] flex-shrink-0 snap-center"
                  >
                    <article className="rounded-lg border border-gray-200 shadow hover:shadow-lg transition bg-gray-50 flex flex-col h-full">
                      <figure className="relative aspect-[4/3] w-full overflow-hidden rounded-t-lg">
                        <Image
                          src={product?.images?.[0]}
                          alt={product?.title}
                          fill
                          className="object-cover w-full h-full"
                        />
                      </figure>

                      <div className="flex-1 flex flex-col p-4">
                        <header className="mb-2">
                          <h3 className="font-bold text-lg text-gray-900 truncate">
                            {product?.title}
                          </h3>
                          <p className="text-sm text-gray-500 truncate">
                            {product?.desc}
                          </p>
                        </header>
                        <dl className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-gray-700 mb-2">
                          <div>
                            <dt className="font-semibold">السعر:</dt>{" "}
                            <dd>{product?.appliedPrice} ر.س</dd>
                          </div>
                          <div>
                            <dt className="font-semibold">الحد الأدنى:</dt>{" "}
                            <dd>{product?.minimumOrderQuantity}</dd>
                          </div>
                          <div>
                            <dt className="font-semibold">المخزون:</dt>{" "}
                            <dd>{product?.stock}</dd>
                          </div>
                        </dl>
                        <footer className="mt-auto flex items-center gap-2">
                          <span
                            className={`px-2 py-0.5 rounded text-xs font-semibold ${
                              product?.isActive
                                ? "bg-green-100 text-green-700"
                                : "bg-gray-200 text-gray-500"
                            }`}
                          >
                            {product?.isActive ? "نشط" : "غير نشط"}
                          </span>
                          <span className="text-xs text-gray-400 ml-auto">
                            مبيعات: {product?.saleCounter}
                          </span>
                        </footer>
                      </div>

                      <div className="p-2">
                        <Link
                          href={`/admin/users/${user?._id}/${product?.slug}/product`}
                        >
                          <Button classes="w-full">التفاصيل</Button>
                        </Link>
                      </div>
                    </article>
                  </li>
                ))}
              </ul>
            ) : user?.role === "Kitchen" && meals?.length > 0 ? (
              <ul
                className="flex gap-4 overflow-x-auto pb-2 snap-x"
                style={{ WebkitOverflowScrolling: "touch" }}
              >
                {meals?.map((meal) => (
                  <li
                    key={meal?._id}
                    className="w-[260px] flex-shrink-0 snap-center"
                  >
                    <article className="rounded-lg border border-gray-200 shadow hover:shadow-lg transition bg-gray-50 flex flex-col h-full">
                      <figure className="relative aspect-[4/3] w-full overflow-hidden rounded-t-lg">
                        <Image
                          src={meal?.images?.[0]}
                          alt={meal?.title}
                          fill
                          className="object-cover w-full h-full"
                        />
                      </figure>

                      <div className="flex-1 flex flex-col p-4">
                        <header className="mb-2">
                          <h3 className="font-bold text-lg text-gray-900 truncate">
                            {meal?.title}
                          </h3>
                          <p className="text-sm text-gray-500 truncate">
                            {meal?.desc}
                          </p>
                        </header>
                        <dl className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-gray-700 mb-2">
                          <div>
                            <dt className="font-semibold">السعر:</dt>{" "}
                            <dd>{meal?.appliedPrice} ر.س</dd>
                          </div>
                          <div>
                            <dt className="font-semibold">الحد الأدنى:</dt>{" "}
                            <dd>{meal?.minimumOrderQuantity}</dd>
                          </div>
                          <div>
                            <dt className="font-semibold">المخزون:</dt>{" "}
                            <dd>{meal?.stock}</dd>
                          </div>
                        </dl>
                        <footer className="mt-auto flex items-center gap-2">
                          <span
                            className={`px-2 py-0.5 rounded text-xs font-semibold ${
                              meal?.isActive
                                ? "bg-green-100 text-green-700"
                                : "bg-gray-200 text-gray-500"
                            }`}
                          >
                            {meal?.isActive ? "نشط" : "غير نشط"}
                          </span>
                          <span className="text-xs text-gray-400 ml-auto">
                            مبيعات: {meal?.saleCounter}
                          </span>
                        </footer>
                      </div>

                      <div className="p-2">
                        <Link
                          href={`/admin/users/${user?._id}/${meal?.slug}/meal`}
                        >
                          <Button classes="w-full">التفاصيل</Button>
                        </Link>
                      </div>
                    </article>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="text-gray-400 text-center py-8">
                لا يوجد عناصر للعرض.
              </div>
            )}
          </section>

          {/* Surplus List */}
          <section className="bg-white rounded-xl shadow-md p-6 mt-4">
            <h2 className="text-xl font-bold text-gray-800 mb-4">
              قائمة الفائض
            </h2>
            {surplus?.length > 0 ? (
              <ul
                className="flex gap-4 overflow-x-auto pb-2 snap-x"
                style={{ WebkitOverflowScrolling: "touch" }}
              >
                {surplus?.map((item) => (
                  <li
                    key={item?._id}
                    className="w-[260px] flex-shrink-0 snap-center"
                  >
                    <article className="rounded-lg border border-gray-200 shadow hover:shadow-lg transition bg-gray-50 flex flex-col h-full">
                      <figure className="relative aspect-[4/3] w-full overflow-hidden rounded-t-lg">
                        <Image
                          src={item?.images?.[0]}
                          alt={item?.description}
                          fill
                          className="object-cover w-full h-full"
                        />
                      </figure>

                      <div className="flex-1 flex flex-col p-4">
                        <header className="mb-2">
                          <h3 className="font-bold text-lg text-gray-900 truncate">
                            {item?.title}
                          </h3>
                          <p className="text-sm text-gray-500 truncate">
                            {item?.description}
                          </p>
                        </header>
                        <footer className="mt-auto flex items-center gap-2">
                          <span
                            className={`px-2 py-0.5 rounded text-xs font-semibold ${
                              item?.isActive
                                ? "bg-green-100 text-green-700"
                                : "bg-gray-200 text-gray-500"
                            }`}
                          >
                            {item?.isActive ? "نشط" : "غير نشط"}
                          </span>
                          <span className="text-xs text-gray-400 ml-auto">
                            {item?.createdAt
                              ? `تاريخ: ${format(
                                  new Date(item?.createdAt) || new Date(),
                                  "dd MMM, yyyy",
                                  {
                                    locale: ar,
                                  }
                                )}`
                              : ""}
                          </span>
                        </footer>
                      </div>

                      <div className="p-2">
                        <Link
                          href={`/admin/users/${user?._id}/${item?.id}/surplus`}
                        >
                          <Button classes="w-full">التفاصيل</Button>
                        </Link>
                      </div>
                    </article>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="text-gray-400 text-center py-8">
                لا يوجد فائض للعرض.
              </div>
            )}
          </section>
        </>
      )}
    </div>
  );
}
