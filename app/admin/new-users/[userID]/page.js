import Avatar from "@/app/_components/Avatar";
import Button from "@/app/_components/Button";

export default async function Page({ params }) {
  const { userID } = await params;

  return (
    <>
      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="flex flex-col md:flex-row">
          {/* Side Panel */}
          <div className="w-full md:w-64 bg-green-50 p-6 flex flex-col items-center">
            <Avatar classes="w-[100px]" />

            <h2 className="mt-4 font-bold text-xl text-primary-400 text-center">
              (سالم الدوسري)
            </h2>
            <p className="text-gray-600 text-sm text-center">(ضيوف الرحمن)</p>

            <div className="border-t border-green-200 w-full my-4"></div>

            <div className="w-full mt-2">
              <p className="text-gray-500 text-sm">تم تقديمه:</p>
              <p className="text-primary-400 font-medium">(05-05-2025)</p>
            </div>

            <div className="w-full mt-4">
              <p className="text-gray-500 text-sm">رقم الطلب:</p>
              <p className="text-primary-400 font-medium">(#ORG-2025-063)</p>
            </div>

            <Button rounded="full" classes="my-3 w-full">
              تواصل مع العميل
            </Button>

            <Button rounded="full" type="secondary_border" classes="w-full">
              عرض المستندات
            </Button>
          </div>

          {/* Main Content */}
          <div className="flex-1 p-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-primary-400">
                  طلب من حملة/شركة/جمعية/مورد
                </h1>
                <div className="inline-block bg-green-100 text-primary-400 text-xs font-medium px-3 py-1 rounded-full mt-1">
                  قيد المعالجة
                </div>
              </div>
              <div className="mt-4 md:mt-0">
                <div className="flex space-x-3">
                  <Button>موافقة</Button>
                  <Button type="danger">رفض</Button>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <h2 className="text-lg font-semibold text-gray-800">
                معلومات الحملة/الجمعية/المورد/الشركة
              </h2>

              <div className="mt-4 space-y-3">
                <div className="flex">
                  <span className="w-32 text-gray-500">الاسم التجاري:</span>
                  <span className="text-gray-800">ضيوف الرحمن</span>
                </div>

                <div className="flex">
                  <span className="w-32 text-gray-500">الموقع الالكتروني:</span>
                  <span className="text-gray-800">www.greenfieldcorp.com</span>
                </div>

                {/* <div className="flex">
                  <span className="w-32 text-gray-500">Size:</span>
                  <span className="text-gray-800">100-249 employees</span>
                </div> */}

                <div className="flex">
                  <span className="w-32 text-gray-500">سنة التأسيس:</span>
                  <span className="text-gray-800">2018</span>
                </div>

                {/* <div className="flex">
                  <span className="w-32 text-gray-500">Industry:</span>
                  <span className="text-gray-800">Agriculture Technology</span>
                </div> */}

                <div className="flex">
                  <span className="w-32 text-gray-500">الموقع:</span>
                  <span className="text-gray-800">الرياض</span>
                </div>
              </div>
            </div>

            <div className="border-t border-gray-200 my-6"></div>

            <div>
              <h2 className="text-lg font-semibold text-gray-800">
                الاتصال الأساسي
              </h2>

              <div className="mt-4 space-y-3">
                <div className="flex">
                  <span className="w-32 text-gray-500">الاسم:</span>
                  <span className="text-gray-800">سالم الدوسري</span>
                </div>

                <div className="flex">
                  <span className="w-32 text-gray-500">المنصب:</span>
                  <span className="text-gray-800">مدير الموارد البشرية</span>
                </div>

                <div className="flex">
                  <span className="w-32 text-gray-500">البريد الإلكتروني:</span>
                  <span className="text-gray-800">
                    m.chen@greenfieldcorp.com
                  </span>
                </div>

                <div className="flex">
                  <span className="w-32 text-gray-500">الهاتف:</span>
                  <span className="text-gray-800">(555) 234-5678</span>
                </div>
              </div>
            </div>

            <div className="border-t border-gray-200 my-6"></div>

            <div>
              <h2 className="text-lg font-semibold text-gray-800">
                ملاحظات إضافية
              </h2>

              <div className="mt-4 space-y-3">
                {/* <div className="flex">
                  <span className="w-32 text-gray-500">Purpose:</span>
                  <span className="text-gray-800">
                    API Integration for Agricultural Data Analytics
                  </span>
                </div> */}

                {/* <div className="flex">
                  <span className="w-32 text-gray-500">Users:</span>
                  <span className="text-gray-800">15-20 initial users</span>
                </div> */}

                <div className="flex flex-col">
                  {/* <span className="w-32 text-gray-500">ملاحظات إضافية:</span> */}
                  <p className="text-gray-800 mt-2">
                    هنا معلومات إضافية عن الطلب يود المرسل الإعلام بها
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Admin Notes Section */}
      <div className="bg-white rounded-xl shadow-lg mt-6 p-6">
        <h2 className="text-lg font-semibold text-gray-800">ملاحظات الإدارة</h2>

        <div className="mt-4">
          <textarea
            className="w-full border border-gray-300 rounded-md p-3 h-32 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
            placeholder="أضف ملاحظات عن هذا الطلب..."
          ></textarea>
        </div>

        <div className="mt-3">
          <Button>حفظ الملاحظات</Button>
        </div>
      </div>
    </>
  );
}
