import Logo from "../_components/Logo";

export default function PoliciesPage() {
  return (
    <main className="bg-primary-100 min-h-screen py-16 flex items-center justify-center">
      <section className="bg-white rounded-2xl shadow-xl max-w-2xl w-full px-8 py-10 border border-primary-200">
        <header className="mb-8 text-center">
          <Logo classes="w-[320px]" />
          <h1 className="text-4xl font-extrabold text-primary-700 mb-2">
            سياسة الخصوصية لمنصة سفراء الإعاشة
          </h1>
          <p className="text-lg text-primary-500 font-medium">
            نحن في منصة سفراء الإعاشة نلتزم بحماية خصوصية جميع مستخدمينا من
            حملات الحج، الموردين، الجمعيات الخيرية، وجميع المستفيدين من خدماتنا.
          </p>
        </header>
        <ol className="space-y-6 text-right rtl text-primary-900">
          <li>
            <h2 className="text-2xl font-bold text-primary-700 mb-1">
              1. جمع المعلومات:
            </h2>
            <p className="text-base leading-relaxed">
              عند التسجيل في المنصة، نقوم بجمع بعض المعلومات الشخصية الضرورية
              مثل الاسم، رقم الهوية، بيانات التواصل، والمعلومات المرتبطة
              بالخدمات مثل بيانات الطلبات والمعاملات.
            </p>
          </li>
          <li>
            <h2 className="text-2xl font-bold text-primary-700 mb-1">
              2. استخدام المعلومات:
            </h2>
            <ul className="list-disc pr-6 text-base leading-relaxed space-y-1">
              <li>إدارة حساب المستخدم وتقديم الخدمات المطلوبة</li>
              <li>التنسيق بين الأطراف داخل المنصة</li>
              <li>تحسين تجربة المستخدم وجودة الخدمات</li>
              <li>
                التواصل مع المستخدمين في ما يخص الطلبات أو التنبيهات المهمة
              </li>
            </ul>
          </li>
          <li>
            <h2 className="text-2xl font-bold text-primary-700 mb-1">
              3. حماية المعلومات:
            </h2>
            <p className="text-base leading-relaxed">
              نلتزم بحماية البيانات وفق معايير الأمان المتبعة، ولا يتم مشاركة
              المعلومات مع أي جهة خارجية بدون إذن صريح من المستخدم، باستثناء
              الحالات التي يفرضها القانون.
            </p>
          </li>
          <li>
            <h2 className="text-2xl font-bold text-primary-700 mb-1">
              4. مشاركة البيانات:
            </h2>
            <p className="text-base leading-relaxed">
              قد يتم مشاركة البيانات فقط مع الأطراف المرتبطة بالمنصة مثل
              الموردين أو الحملات أو الجمعيات الخيرية، وذلك بهدف تنفيذ الخدمات
              المطلوبة فقط.
            </p>
          </li>
          <li>
            <h2 className="text-2xl font-bold text-primary-700 mb-1">
              5. حقوق المستخدم:
            </h2>
            <p className="text-base leading-relaxed">
              يحق للمستخدم الاطلاع على بياناته الشخصية، وتحديثها أو تعديلها،
              ويحق له طلب حذف حسابه وفقًا لسياسات المنصة.
            </p>
          </li>
          <li>
            <h2 className="text-2xl font-bold text-primary-700 mb-1">
              6. التعديلات:
            </h2>
            <p className="text-base leading-relaxed">
              يحق للمنصة تحديث سياسة الخصوصية في أي وقت، وسيتم إشعار المستخدمين
              بذلك عبر المنصة.
            </p>
          </li>
          <li>
            <h2 className="text-2xl font-bold text-primary-700 mb-1">
              7. التواصل معنا:
            </h2>
            <p className="text-base leading-relaxed">
              للاستفسارات أو ملاحظات الخصوصية، يمكنكم التواصل معنا عبر البريد
              الإلكتروني أو قنوات الدعم الرسمية.
            </p>
          </li>
        </ol>
      </section>
    </main>
  );
}
