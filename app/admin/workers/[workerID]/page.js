import Avatar from "@/app/_components/Avatar";
import Button from "@/app/_components/Button";
import WorkerDetailsPolicySection from "@/app/_components/WorkerDetailsPolicySection";
import {
  faCalendar,
  faCheck,
  faClockRotateLeft,
  faFloppyDisk,
  faPenToSquare,
  faShield,
  faTrash,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";

export default function Page() {
  return (
    <>
      {/* <div
        id="deleteConfirmation"
        className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center hidden"
      >
        <div className="bg-white p-6 rounded-lg shadow-lg max-w-md w-full">
          <h3 className="text-xl font-bold text-gray-800 mb-4">تأكيد الحذف</h3>
          <p className="text-gray-600 mb-6">
            هل أنت متأكد من رغبتك في حذف حساب سعيد أحمد الزهراني؟ لا يمكن
            التراجع عن هذا الإجراء.
          </p>
          <div className="flex justify-between">
            <button
              onclick="cancelDelete()"
              className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300 transition-all"
            >
              إلغاء
            </button>
            <button className="px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 transition-all">
              تأكيد الحذف
            </button>
          </div>
        </div>
      </div> */}

      <Link href="/admin/workers">
        <Button type="gray">
          <span>
            <i className="fa fa-arrow-right ml-2"></i>
          </span>
          العودة للقائمة<span></span>
        </Button>
      </Link>

      <section className="p-6 my-6 flex gap-4 flex-col-reverse min-[850px]:gap-0 min-[850px]:flex-row min-[850px]:items-center min-[850px]:justify-between bg-white rounded-xl shadow-md ">
        <div className="flex items-center gap-4">
          <Avatar custom classNamees="w-24 rounded-full" />

          <div>
            <h1 className="text-2xl font-bold text-gray-800">
              سعيد أحمد الزهراني
            </h1>
            <div className="flex items-center gap-2 text-gray-600">
              <FontAwesomeIcon icon={faCalendar} />
              <span>تاريخ التعيين: 10 فبراير 2023</span>
            </div>
          </div>
        </div>

        <div className="flex self-end min-[850px]:self-auto gap-2">
          <Button type="blue">
            <FontAwesomeIcon icon={faPenToSquare} />
            تعديل البيانات
          </Button>

          <Button type="danger">
            <FontAwesomeIcon icon={faTrash} />
            حذف
          </Button>
        </div>
      </section>

      <section className="mb-6 bg-white p-6 rounded-xl shadow-sm">
        <h2 className="text-lg font-bold text-gray-700 mb-4 flex items-center">
          <i className="fa fa-user-circle text-blue-500 ml-2"></i>
          المعلومات الشخصية
        </h2>

        <div className="space-y-4 truncate">
          <div className="flex gap-3 justify-between border-b pb-2">
            <h4 className="text-gray-500">الاسم الكامل</h4>
            <p className="font-medium text-gray-800">سعيد أحمد الزهراني</p>
          </div>
          <div className="flex gap-3 justify-between border-b pb-2">
            <h4 className="text-gray-500">البريد الإلكتروني</h4>
            <p className="font-medium text-gray-800 truncate">
              saeed.alzahrani@example.com
            </p>
          </div>
          <div className="flex gap-3 justify-between border-b pb-2">
            <h4 className="text-gray-500">رقم الهاتف</h4>
            <p className="font-medium text-gray-800" dir="ltr">
              0551234567
            </p>
          </div>
          <div className="flex gap-3 justify-between">
            <h4 className="text-gray-500">تاريخ الميلاد</h4>
            <p className="font-medium text-gray-800">15 يونيو 1990</p>
          </div>
        </div>
      </section>

      <WorkerDetailsPolicySection />

      <section className="bg-white p-6 rounded-xl shadow-sm">
        <h2 className="text-lg font-bold text-gray-700 mb-4 flex gap-2 items-center">
          <FontAwesomeIcon icon={faClockRotateLeft} />
          سجل النشاط
        </h2>

        <div className="space-y-4">
          <div className="flex">
            <div className="flex-shrink-0 h-3 w-3 mt-1.5 bg-blue-500 rounded-full"></div>

            <div className="flex flex-col mr-4">
              <div className="flex items-center">
                <span className="font-medium">تسجيل دخول</span>
                <span className="text-xs text-gray-500 mr-2">
                  اليوم - 08:45 صباحاً
                </span>
              </div>
              <span className="text-sm text-gray-500">
                قام بتسجيل الدخول إلى النظام
              </span>
            </div>
          </div>

          <div className="flex">
            <div className="flex-shrink-0 h-3 w-3 mt-1.5 bg-green-500 rounded-full"></div>
            <div className="flex flex-col mr-4">
              <div className="flex items-center">
                <span className="font-medium">تعديل بيانات</span>
                <span className="text-xs text-gray-500 mr-2">
                  أمس - 15:30 مساءً
                </span>
              </div>
              <span className="text-sm text-gray-500">
                قام بتعديل بيانات المستخدم محمد علي
              </span>
            </div>
          </div>

          <div className="flex">
            <div className="flex-shrink-0 h-3 w-3 mt-1.5 bg-yellow-500 rounded-full"></div>
            <div className="flex flex-col mr-4">
              <div className="flex items-center">
                <span className="font-medium">إنشاء حساب</span>
                <span className="text-xs text-gray-500 mr-2">
                  05 مايو 2025 - 10:15 صباحاً
                </span>
              </div>
              <span className="text-sm text-gray-500">
                قام بإنشاء حساب جديد للمستخدم خالد العمري
              </span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
