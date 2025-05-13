import Button from "@/app/_components/Button";
import {
  faArrowRight,
  faComments,
  faDownload,
  faHandshakeSimple,
  faHome,
  faMessage,
  faMoneyBill,
  faPeopleGroup,
  faTruck,
  faUser,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";

export default async function Page({ params }) {
  const { billID } = await params;

  return (
    <>
      <section className="flex justify-between items-center flex-wrap gap-4 mb-4">
        <Link href="/admin/bills">
          <Button type="gray">
            <FontAwesomeIcon icon={faArrowRight} />
            <span className="hidden sm:block">العودة للقائمة</span>
          </Button>
        </Link>

        <Button>
          <FontAwesomeIcon icon={faDownload} />
          <span className="hidden sm:block">تحميل الفاتورة</span>
        </Button>
      </section>

      <section className="bg-white shadow-md rounded-xl p-6 mb-8 overflow-auto">
        <h2 className="text-xl flex items-center gap-2 font-semibold text-gray-800 mb-4">
          <FontAwesomeIcon icon={faHandshakeSimple} />
          الأطراف المشاركة
        </h2>

        <div className="grid lg:grid-cols-2 gap-6">
          <div>
            <div className="flex items-center space-x-4 reverse-space-x mb-4">
              <span className="flex justify-center items-center rounded-full w-12 lg:w-16 lg:h-16 h-12 text-lg shadow-md mb-2 bg-green-100 lg:text-2xl text-primary-400 border border-grey-200">
                <FontAwesomeIcon icon={faPeopleGroup} />
              </span>
              <div>
                <span className="block font-semibold text-gray-800">
                  فهد العتيبي
                </span>
                <span className="text-sm text-gray-500">الطرف الأول</span>
              </div>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="flex justify-between mb-2">
                <span className="text-sm text-gray-500">البريد الإلكتروني</span>
                <span className="text-gray-700">fahad@example.com</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-500">رقم الهاتف</span>
                <span className="text-gray-700">+966 55 123 4567</span>
              </div>
            </div>
          </div>

          <div>
            <div className="flex items-center space-x-4 reverse-space-x mb-4">
              <span className="flex justify-center items-center rounded-full w-12 lg:w-16 lg:h-16 h-12 text-lg shadow-md mb-2 bg-green-100 lg:text-2xl text-primary-400 border border-grey-200">
                <FontAwesomeIcon icon={faTruck} />
              </span>

              <div>
                <span className="block font-semibold text-gray-800">
                  شركة إغاثة
                </span>
                <span className="text-sm text-gray-500">الطرف الثاني</span>
              </div>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="flex justify-between mb-2">
                <span className="text-sm text-gray-500">البريد الإلكتروني</span>
                <span className="text-gray-700">info@eghatha.com</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-500">رقم السجل التجاري</span>
                <span className="text-gray-700">1234567890</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white shadow-md rounded-xl p-6 mb-8">
        <h2 className="text-xl flex items-center gap-2 font-semibold text-gray-800 mb-4">
          <FontAwesomeIcon icon={faMessage} />
          وصف المعاملة
        </h2>

        <p className="text-gray-600 leading-relaxed">
          وصف العرض اللي نفذته شركة الإغاثة. تفاصيل دقيقة عن طبيعة المعاملة
          والخدمات المقدمة والأهداف المحققة.
        </p>
      </section>

      <section className="bg-white shadow-md rounded-xl p-6">
        <h2 className="text-xl flex items-center gap-2 font-semibold text-gray-800 mb-4">
          <FontAwesomeIcon icon={faMoneyBill} />
          التفاصيل المالية
        </h2>

        <div className="grid md:grid-cols-3 gap-4">
          <div>
            <span className="text-sm text-gray-500 block mb-2">
              القيمة الإجمالية
            </span>
            <span className="text-lg font-bold text-gray-800">$2,500,000</span>
          </div>

          <div>
            <span className="text-sm text-gray-500 block mb-2">صافي الربح</span>
            <span className="text-lg font-bold text-green-600">$175,000</span>
          </div>

          <div>
            <span className="text-sm text-gray-500 block mb-2">نسبة الربح</span>
            <span className="text-lg font-bold text-gray-800">15%</span>
          </div>

          <div>
            <span className="text-sm text-gray-500 block mb-2">تاريخ</span>
            <span className="text-lg font-bold text-gray-800">
              15 مارس 2025
            </span>
          </div>
        </div>
      </section>
    </>
  );
}
