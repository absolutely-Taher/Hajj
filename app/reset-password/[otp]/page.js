"use client";

import Link from "next/link";
import Button from "../../_components/Button";
import Input from "../../_components/Input";
import Logo from "../../_components/Logo";

import { useParams } from "next/navigation";
import { useActionState, useEffect } from "react";
import { toast } from "react-toastify";
import Spinner from "../../_components/Spinner";
import { resetPasswordAction } from "../../_lib/actions/auth-action";

export default function ResetPasswordPage() {
  const { otp } = useParams();

  const [formState, formAction, isPending] = useActionState(
    resetPasswordAction,
    {
      error: null,
      message: "",
    }
  );

  const { error, message } = formState;

  useEffect(() => {
    if (error) {
      toast.error(typeof error === "string" ? error : "حدث خطأ ما");
    }
    if (message) {
      toast.success(message);
      // Redirect to login after successful password reset
      window.location.href = "/login";
    }

    formState.message = "";
    formState.error = "";
  }, [error, message, formState]);

  function onSubmit(formData) {
    if (!otp) {
      toast.warning("يرجى التحقق من رسالة البريد الإلكتروني");
      return;
    }

    formData.append("otp", otp);

    formAction(formData);
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-primary-100 rtl">
      <section className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-8 flex flex-col gap-6 animate-slideDown">
        <div className="flex flex-col items-center gap-2">
          <Logo classes="w-[120px] mb-2" />
          <h1 className="text-2xl font-bold text-primary-700">
            إعادة تعيين كلمة المرور
          </h1>
          <p className="text-gray-500 text-sm text-center">
            أدخل رمز التحقق المرسل إلى بريدك الإلكتروني وكلمة المرور الجديدة
          </p>
        </div>

        <form
          autoComplete="on"
          action={onSubmit}
          className="flex flex-col gap-4"
        >
          {/* <Input
            name="otp"
            id="otp"
            label="رمز التحقق"
            placeholder="أدخل رمز التحقق المكون من 6 أرقام"
            error={error?.otp}
            classes="w-full"
            autoComplete="one-time-code"
            disabled={isPending}
            required
            maxLength={6}
            pattern="[0-9]{6}"
          /> */}

          <Input
            type="password"
            name="password"
            id="password"
            label="كلمة المرور الجديدة"
            placeholder="••••••••"
            error={error?.password}
            classes="w-full"
            autoComplete="new-password"
            disabled={isPending}
            required
          />
          <Input
            type="password"
            name="confirmPassword"
            id="confirmPassword"
            label="تأكيد كلمة المرور"
            placeholder="••••••••"
            error={error?.confirmPassword}
            classes="w-full"
            autoComplete="new-password"
            disabled={isPending}
            required
          />
          <Button size="lg" classes="w-full mt-2" disabled={isPending}>
            {isPending ? <Spinner /> : "إعادة تعيين كلمة المرور"}
          </Button>
          {error && (
            <p className="text-sm px-3 py-1 bg-red-100 border-r-3 border-r-red-500 text-red-500 ">
              {error.message ? error.message : "وقعت مشكلة غير متوقعة"}
            </p>
          )}
        </form>

        <div className="text-center text-sm text-gray-600">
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
