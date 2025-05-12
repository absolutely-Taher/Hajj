import Avatar from "@/app/_components/Avatar";
import Button from "@/app/_components/Button";
import RequestDetailsButtons from "@/app/_components/RequestDetailsButtons";

export default async function Page({ params }) {
  const { userID } = await params;

  return (
    <>
      <div class="bg-white shadow-md rounded-xl p-6 mb-8">
        <div class="flex justify-between items-center mb-6">
          <div class="flex items-center space-x-4 reverse-space-x">
            <div class="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
              <i data-feather="users" class="text-green-600 w-8 h-8"></i>
            </div>
            <div>
              <h1 class="text-2xl font-bold text-gray-800">
                المعاملة بين فهد العتيبي
              </h1>
              <p class="text-gray-500">شركة إغاثة</p>
            </div>
          </div>
          <div class="text-left">
            <span class="text-sm text-gray-500 block">التاريخ</span>
            <span class="text-lg font-semibold text-gray-700">
              15 مارس 2025
            </span>
          </div>
        </div>

        <div class="grid grid-cols-2 md:grid-cols-4 gap-4 border-t border-gray-100 pt-6">
          <div>
            <span class="text-sm text-gray-500 block mb-1">
              القيمة الإجمالية
            </span>
            <span class="text-lg font-bold text-gray-800">$2.5M</span>
          </div>
          <div>
            <span class="text-sm text-gray-500 block mb-1">الربح</span>
            <span class="text-lg font-bold text-green-600">$175K (15%)</span>
          </div>
          <div>
            <span class="text-sm text-gray-500 block mb-1">الحالة</span>
            <span class="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">
              مكتملة
            </span>
          </div>
          <div>
            <span class="text-sm text-gray-500 block mb-1">آخر تحديث</span>
            <span class="text-gray-700">28 أبريل 2025</span>
          </div>
        </div>
      </div>

      <div class="bg-white shadow-md rounded-xl p-6 mb-8">
        <h2 class="text-xl font-semibold text-gray-800 mb-4">وصف المعاملة</h2>
        <p class="text-gray-600 leading-relaxed">
          وصف العرض اللي نفذته شركة الإغاثة. تفاصيل دقيقة عن طبيعة المعاملة
          والخدمات المقدمة والأهداف المحققة.
        </p>
      </div>

      <div class="bg-white shadow-md rounded-xl p-6 mb-8">
        <h2 class="text-xl font-semibold text-gray-800 mb-4">
          الأطراف المشاركة
        </h2>
        <div class="grid md:grid-cols-2 gap-6">
          <div>
            <div class="flex items-center space-x-4 reverse-space-x mb-4">
              <div class="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                <i data-feather="user" class="text-blue-600 w-6 h-6"></i>
              </div>
              <div>
                <span class="block font-semibold text-gray-800">
                  فهد العتيبي
                </span>
                <span class="text-sm text-gray-500">المالك</span>
              </div>
            </div>
            <div class="bg-gray-50 p-4 rounded-lg">
              <div class="flex justify-between mb-2">
                <span class="text-sm text-gray-500">البريد الإلكتروني</span>
                <span class="text-gray-700">fahad@example.com</span>
              </div>
              <div class="flex justify-between">
                <span class="text-sm text-gray-500">رقم الهاتف</span>
                <span class="text-gray-700">+966 55 123 4567</span>
              </div>
            </div>
          </div>
          <div>
            <div class="flex items-center space-x-4 reverse-space-x mb-4">
              <div class="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                <i data-feather="home" class="text-purple-600 w-6 h-6"></i>
              </div>
              <div>
                <span class="block font-semibold text-gray-800">
                  شركة إغاثة
                </span>
                <span class="text-sm text-gray-500">الطرف الثاني</span>
              </div>
            </div>
            <div class="bg-gray-50 p-4 rounded-lg">
              <div class="flex justify-between mb-2">
                <span class="text-sm text-gray-500">البريد الإلكتروني</span>
                <span class="text-gray-700">info@eghatha.com</span>
              </div>
              <div class="flex justify-between">
                <span class="text-sm text-gray-500">رقم السجل التجاري</span>
                <span class="text-gray-700">1234567890</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="bg-white shadow-md rounded-xl p-6 mb-8">
        <h2 class="text-xl font-semibold text-gray-800 mb-4">
          التفاصيل المالية
        </h2>
        <div class="grid md:grid-cols-3 gap-4">
          <div>
            <span class="text-sm text-gray-500 block mb-2">
              القيمة الإجمالية
            </span>
            <span class="text-lg font-bold text-gray-800">$2,500,000</span>
          </div>
          <div>
            <span class="text-sm text-gray-500 block mb-2">صافي الربح</span>
            <span class="text-lg font-bold text-green-600">$175,000</span>
          </div>
          <div>
            <span class="text-sm text-gray-500 block mb-2">نسبة الربح</span>
            <span class="text-lg font-bold text-gray-800">15%</span>
          </div>
        </div>
      </div>

      <div class="flex justify-between items-center">
        <button class="bg-green-500 text-white px-6 py-3 rounded-lg hover:bg-green-600 transition-colors flex items-center space-x-2 reverse-space-x">
          <i data-feather="download" class="w-5 h-5"></i>
          <span>تحميل الفاتورة</span>
        </button>
        <a
          href="#"
          class="text-gray-500 hover:text-gray-700 flex items-center space-x-2 reverse-space-x"
        >
          <i data-feather="arrow-right" class="w-5 h-5"></i>
          <span>العودة للقائمة</span>
        </a>
      </div>
    </>
  );
}
