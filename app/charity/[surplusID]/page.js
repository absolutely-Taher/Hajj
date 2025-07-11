import ImageSlider from "@/app/_components/ImageSlider";
import SurplusOrderButton from "@/app/_components/SurplusOrderButton";
import { getSurplus } from "@/app/_lib/api/surplusAPI";
import {
  faCalendarAlt,
  faChevronLeft,
  faEdit,
  faFileAlt,
  faInfoCircle,
  faStore,
  faTruck,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { format } from "date-fns";
import { ar } from "date-fns/locale";
import Link from "next/link";
import { redirect } from "next/navigation";

export default async function Page({ params }) {
  const resolvedParams = await params;
  const { surplusID } = resolvedParams;
  const surplusResponse = await getSurplus(surplusID);

  if (!surplusResponse?.success) return redirect("/charity");

  const surplus = surplusResponse?.data;

  const user = surplus?.userData;

  return (
    <div className="p-4">
      {/* Back Navigation */}
      <nav className="mb-6">
        <Link
          href="/charity"
          className="flex items-center gap-1 text-sm text-gray-600 hover:text-primary-500 transition-colors"
        >
          <span>العودة إلى قائمة التبرعات</span>
          <FontAwesomeIcon icon={faChevronLeft} className="ml-2" />
        </Link>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content: Surplus Details */}
        <main className="lg:col-span-2">
          <header className="mb-6">
            <h1 className="text-3xl md:text-4xl font-bold text-secondary-800">
              {surplus?.title}
            </h1>
          </header>

          {/* Image Slider */}
          <section className="mb-8">
            <ImageSlider images={surplus?.images} />
          </section>

          {/* Surplus Details */}
          <section className="bg-white rounded-lg shadow-sm p-6 space-y-6">
            <div>
              <h2 className="text-xl font-semibold text-secondary-800 mb-3 flex items-center gap-2">
                <FontAwesomeIcon
                  icon={faFileAlt}
                  className="text-primary-500"
                />
                الوصف
              </h2>
              <p className="text-gray-700 leading-relaxed">
                {surplus?.description}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <FontAwesomeIcon
                  icon={faCalendarAlt}
                  className="text-primary-400"
                />
                <span>تاريخ الإنشاء:</span>
                <span className="font-medium">
                  {format(
                    new Date(surplus?.createdAt ?? new Date()),
                    "dd MMM, yyyy",
                    { locale: ar }
                  )}
                </span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <FontAwesomeIcon icon={faEdit} className="text-primary-400" />
                <span>آخر تحديث:</span>
                <span className="font-medium">
                  {format(
                    new Date(surplus?.updatedAt ?? new Date()),
                    "dd MMM, yyyy",
                    { locale: ar }
                  )}
                </span>
              </div>
            </div>

            {surplus?.adminNotes && (
              <div className="bg-blue-50 p-4 rounded-lg mt-4">
                <div className="flex items-center gap-2 text-blue-700 mb-2">
                  <FontAwesomeIcon icon={faInfoCircle} />
                  <h3 className="font-semibold">ملاحظات إدارية</h3>
                </div>
                <p className="text-blue-600 text-sm">{surplus?.adminNotes}</p>
              </div>
            )}
          </section>
        </main>

        {/* Sidebar: User Info and Actions */}
        <aside className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-sm p-6 sticky top-24">
            <h2 className="text-xl font-semibold text-secondary-800 border-bb pb-3 mb-4">
              معلومات المتبرع
            </h2>

            <div className="flex items-center gap-4 mb-6">
              <h3 className="font-bold text-xl text-secondary-800">
                {user?.name}
              </h3>
              <div
                className={`w-fit text-xs space-x-1 px-2 py-1 bg-green-100 text-green-700 rounded-full ${
                  user?.role === "Supplier" ? "" : ""
                }`}
              >
                <FontAwesomeIcon
                  icon={user?.role === "Supplier" ? faTruck : faStore}
                />
                <span className="font-semibold ml-1">
                  {user?.role === "Supplier" ? "مورد" : "مركز إعاشة"}
                </span>
              </div>
            </div>
            <p className="text-gray-700 leading-relaxed">
              العنوان: {surplus?.userData?.address}
            </p>

            <div className="mt-6 pt-6 border-t">
              <SurplusOrderButton surplusID={surplusID} />
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
