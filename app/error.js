"use client";

import { faTriangleExclamation } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";

export default function ErrorPage({ error, reset }) {
  return (
    <main className="min-h-[60vh] flex flex-col items-center justify-center bg-white rtl p-6">
      <section className="flex flex-col items-center gap-6 max-w-md w-full">
        <FontAwesomeIcon
          icon={faTriangleExclamation}
          className="text-red-400 text-6xl drop-shadow-lg"
          aria-hidden="true"
        />
        <h1 className="text-3xl font-bold text-primary-500 text-center">
          حدث خطأ غير متوقع
        </h1>

        <p className="text-gray-600 text-center text-lg">
          عذراً، حدث خطأ أثناء المعالجة.
          <br />
          يرجى المحاولة مرة أخرى أو العودة إلى الصفحة الرئيسية.
        </p>

        <div className="flex gap-3 justify-center w-full">
          <button
            onClick={reset}
            className="bg-primary-500 hover:bg-primary-600 text-white font-bold py-2 px-6 cursor-pointer rounded-full shadow transition-colors"
          >
            إعادة المحاولة
          </button>

          <Link
            href="/"
            className="bg-gray-100 hover:bg-gray-200 text-primary-500 font-bold py-2 px-6 rounded-full shadow border border-primary-200 transition-colors"
          >
            العودة للرئيسية
          </Link>
        </div>
        {error?.message && (
          <div className="bg-red-50 border border-red-200 text-red-500 rounded p-3 text-sm w-full text-center">
            {error.message}
          </div>
        )}
      </section>
    </main>
  );
}
