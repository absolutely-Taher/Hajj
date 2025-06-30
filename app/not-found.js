import { faExclamation } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";

function NotFound() {
  return (
    <main
      className="flex flex-col items-center justify-center min-h-[60vh] py-16 px-4 bg-white rounded-xl shadow-sm border border-gray-200 max-w-2xl mx-auto mt-12"
      dir="rtl"
    >
      <div className="flex flex-col items-center gap-4">
        <div className="flex items-center justify-center w-20 h-20 rounded-full bg-red-50 border-2 border-red-200 mb-2">
          <FontAwesomeIcon
            icon={faExclamation}
            className="text-3xl text-red-400"
          />
        </div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          الصفحة غير موجودة
        </h1>
        <p className="text-gray-600 text-center max-w-md mb-4">
          عذراً، لم نتمكن من العثور على الصفحة التي تبحث عنها. قد يكون الرابط
          غير صحيح أو تم حذف الصفحة.
        </p>
        <Link
          href="/"
          className="inline-block px-6 py-2 rounded-lg bg-primary-600 text-white font-semibold shadow hover:bg-primary-700 transition-colors text-base"
        >
          العودة إلى الصفحة الرئيسية
        </Link>
      </div>
    </main>
  );
}

export default NotFound;
