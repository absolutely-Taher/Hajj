import AdminNote from "@/app/_components/AdminNote";
import ImageSlider from "@/app/_components/ImageSlider";
import { getMeal } from "@/app/_lib/api/mealsAPI";
import { getProduct } from "@/app/_lib/api/productAPI";
import { getSurplus } from "@/app/_lib/api/surplusAPI";
import { faChevronLeft } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { format } from "date-fns";
import { ar } from "date-fns/locale";
import Link from "next/link";

export default async function Page({ params }) {
  const resolvedParams = await params;
  const { itemID, type, userID } = resolvedParams;

  let item;
  let itemType;
  if (type === "product") {
    const response = await getProduct(itemID);
    item = response?.data;
    itemType = "product";
  } else if (type === "meal") {
    const response = await getMeal(itemID);
    item = response?.data;
    itemType = "meal";
  } else if (type === "surplus") {
    item = (await getSurplus(itemID)).data;
    itemType = "surplus";
  }

  if (!item) {
    return (
      <div className="p-8 text-center text-gray-500">
        <h1 className="text-2xl font-bold">العنصر غير موجود</h1>
        <p className="mt-2">لم نتمكن من العثور على العنصر المطلوب.</p>
        <Link
          href={`/admin/users/${userID}`}
          className="text-primary-500 hover:underline mt-4 inline-block"
        >
          رجوع لصفحة المستخدم
        </Link>
      </div>
    );
  }

  const images = (item?.images || [])?.map((img) => img);

  return (
    <main className="max-w-6xl mx-auto p-4 sm:p-8 space-y-8">
      <nav className="mb-2">
        <Link
          href={`/admin/users/${userID}`}
          className="text-primary-500 flex items-center gap-2 hover:underline text-sm"
        >
          رجوع لصفحة المستخدم
          <FontAwesomeIcon icon={faChevronLeft} />
        </Link>
      </nav>

      {/* Header */}
      <header className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b pb-6">
        <div>
          <span className="flex flex-wrap items-center gap-3 mb-2">
            <h1 className="text-3xl font-bold text-gray-900">{item?.title}</h1>
            <div className="flex flex-wrap gap-2">
              {item?.isActive !== undefined && (
                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    item?.isActive
                      ? "bg-green-100 text-green-700"
                      : "bg-gray-200 text-gray-500"
                  }`}
                >
                  {item?.isActive ? "نشط" : "غير نشط"}
                </span>
              )}
              {item?.isDeleted && (
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-red-100 text-red-700">
                  محذوف
                </span>
              )}
              {item?.sales !== undefined && (
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-700">
                  مبيعات: {item?.sales}
                </span>
              )}
              {/* {item?.rating !== undefined && (
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-yellow-100 text-yellow-700">
                تقييم: {item?.rating}
              </span>
            )} */}
            </div>
          </span>
          {item?.desc && (
            <p className="text-gray-700 text-lg mb-1">{item?.desc}</p>
          )}
          {item?.description && (
            <p className="text-gray-700 text-lg mb-1">{item?.description}</p>
          )}
        </div>

        <div className="flex flex-col gap-2 text-sm text-gray-500">
          {item?.createdAt && (
            <span>
              تاريخ الإضافة:{" "}
              {format(item?.createdAt || new Date(), "dd MMM, yyyy", {
                locale: ar,
              })}
            </span>
          )}
          {item.updatedAt && (
            <span>
              آخر تحديث:{" "}
              {format(item?.updatedAt || new Date(), "dd MMM, yyyy", {
                locale: ar,
              })}
            </span>
          )}
        </div>
      </header>

      {/* Main Content Grid */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
        {/* Image Gallery */}
        <figure className="w-full max-w-xl mx-auto lg:mx-0">
          <ImageSlider
            images={images}
            discount={item?.discount || 0}
            name={item?.title}
            showThumbnails={true}
            padding="p-0"
          />
        </figure>

        {/* Details Section */}
        <section className="bg-white rounded-xl shadow-md p-6 flex flex-col gap-6">
          <h2 className="text-xl font-bold text-gray-800 mb-2">
            تفاصيل {itemType}
          </h2>

          <dl
            className={
              itemType !== "surplus"
                ? "grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3"
                : null
            }
          >
            {item?.appliedPrice !== undefined && (
              <div className="flex justify-between">
                <dt className="font-semibold text-gray-700">السعر:</dt>
                <dd>{item?.appliedPrice} ر.س</dd>
              </div>
            )}
            {item?.price !== undefined && item?.discount > 0 && (
              <div className="flex justify-between">
                <dt className="font-semibold text-gray-700">السعر الأصلي:</dt>
                <dd className="line-through text-gray-400">
                  {item?.price} ر.س
                </dd>
              </div>
            )}
            {item?.discount > 0 && (
              <div className="flex justify-between">
                <dt className="font-semibold text-gray-700">نسبة الخصم:</dt>
                <dd>{item?.discount}%</dd>
              </div>
            )}
            {item?.minimumOrderQuantity !== undefined && (
              <div className="flex justify-between">
                <dt className="font-semibold text-gray-700">
                  الحد الأدنى للطلب:
                </dt>
                <dd>{item?.minimumOrderQuantity}</dd>
              </div>
            )}
            {item?.stock !== undefined && (
              <div className="flex justify-between">
                <dt className="font-semibold text-gray-700">المخزون:</dt>
                <dd>{item?.stock}</dd>
              </div>
            )}
            {itemType === "product" && item?.supplierData && (
              <div className="flex justify-between">
                <dt className="font-semibold text-gray-700">اسم المورد:</dt>
                <dd>{item?.supplierData?.name}</dd>
              </div>
            )}
            {itemType === "meal" && item?.kitchenData && (
              <div className="flex justify-between">
                <dt className="font-semibold text-gray-700">
                  اسم مركز الإعاشة:
                </dt>
                <dd>{item?.kitchenData?.name}</dd>
              </div>
            )}
            {itemType === "surplus" && item?.userData && (
              <div className="flex gap-x-4 gap-y-1 flex-wrap">
                <dt className="font-semibold text-gray-700">
                  اسم{" "}
                  {item?.userData?.role === "Kitchen"
                    ? "مركز الإعاشة"
                    : "المورد"}
                  :
                </dt>
                <dd>{item?.userData?.name}</dd>
              </div>
            )}
          </dl>
        </section>
      </section>

      {/* Admin Note Section */}
      <section className="max-w-2xl mx-auto w-full">
        <AdminNote
          itemID={item?.slug || item?.id}
          itemType={itemType}
          currentNote={item?.adminNotes ?? ""}
        />
      </section>
    </main>
  );
}
