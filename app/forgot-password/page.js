"use client";

import Link from "next/link";
import Button from "../_components/Button";
import Input from "../_components/Input";
import Logo from "../_components/Logo";

import { useActionState, useEffect, useState } from "react";
import { toast } from "react-toastify";
import Spinner from "../_components/Spinner";
import { forgotPasswordAction } from "../_lib/actions/auth-action";

export default function ForgotPasswordPage() {
  const [otpSent, setOtpSent] = useState(false);
  const [formState, formAction, isPending] = useActionState(
    forgotPasswordAction,
    {
      email: "",
      error: null,
      message: "",
    }
  );

  const { email, error, message } = formState;

  useEffect(() => {
    if (error) {
      toast.error(typeof error === "string" ? error : "حدث خطأ ما");
    }
    if (message) {
      toast.success(message);
      setOtpSent(true);
    }

    formState.message = "";
    formState.error = "";
  }, [error, message, formState]);

  function onSubmit(formData) {
    formAction(formData);
  }

  if (otpSent) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-primary-100 rtl">
        <section className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-8 flex flex-col gap-6 animate-slideDown">
          <div className="flex flex-col items-center gap-2">
            <Logo classes="w-[120px] mb-2" />
            <h1 className="text-2xl font-bold text-primary-700">
              تم إرسال رمز التحقق
            </h1>
            <p className="text-gray-500 text-sm text-center">
              تم إرسال رمز التحقق المكون من 6 أرقام إلى بريدك الإلكتروني
            </p>
            <p className="text-gray-500 text-sm text-center">
              يرجى التحقق من صندوق الوارد أو مجلد الرسائل غير المرغوب فيها
            </p>
          </div>

          <div className="text-center">
            <Link
              href="/reset-password"
              className="inline-block px-6 py-3 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors"
            >
              إدخال رمز التحقق
            </Link>
          </div>

          <div className="text-center text-sm text-gray-600">
            <button
              onClick={() => setOtpSent(false)}
              className="text-primary-500 font-bold hover:underline"
            >
              إعادة إرسال الرمز
            </button>
            <span className="mx-2">|</span>
            <Link
              href="/login"
              className="text-primary-500 font-bold hover:underline"
            >
              العودة لتسجيل الدخول
            </Link>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-primary-100 rtl">
      <section className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-8 flex flex-col gap-6 animate-slideDown">
        <div className="flex flex-col items-center gap-2">
          <Logo classes="w-[120px] mb-2" />
          <h1 className="text-2xl font-bold text-primary-700">
            نسيت كلمة المرور؟
          </h1>
          <p className="text-gray-500 text-sm text-center">
            أدخل بريدك الإلكتروني وسنرسل لك رمز التحقق لإعادة تعيين كلمة المرور
          </p>
        </div>

        <form
          className="flex flex-col gap-4"
          autoComplete="on"
          action={onSubmit}
        >
          <Input
            name="email"
            id="email"
            label="البريد الإلكتروني"
            placeholder="example@email.com"
            defaultValue={email}
            error={error?.email}
            classes="w-full"
            autoComplete="email"
            disabled={isPending}
            required
          />
          <Button size="lg" classes="w-full mt-2" disabled={isPending}>
            {isPending ? <Spinner /> : "إرسال رمز التحقق"}
          </Button>
          {error && (
            <p className="text-sm px-3 py-1 bg-red-100 border-r-3 border-r-red-500 text-red-500 ">
              {error.message ? error.message : "وقعت مشكلة غير متوقعة"}
            </p>
          )}
        </form>

        <div className="text-center text-sm text-gray-600">
          تذكرت كلمة المرور؟
          <Link
            href="/login"
            className="text-primary-500 font-bold hover:underline mx-1"
          >
            تسجيل الدخول
          </Link>
        </div>
      </section>
    </main>
  );
}
