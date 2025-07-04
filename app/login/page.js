"use client";

import Link from "next/link";
import Button from "../_components/Button";
import Input from "../_components/Input";
import Logo from "../_components/Logo";

import { useRouter } from "next/navigation";
import { useActionState, useEffect } from "react";
import { toast } from "react-toastify";
import Spinner from "../_components/Spinner";
import { loginAction } from "../_lib/actions/auth-action";

export default function Page() {
  const router = useRouter();
  const [formState, formAction, isPending] = useActionState(loginAction, {
    email: "admin@igatha.com",
    password: "12345Aa$",
    error: null,
    message: "",
    role: "",
  });

  const { email, password, error, message, role } = formState;

  useEffect(() => {
    if (error) {
      toast.error(typeof error === "string" ? error : "حدث خطأ ما");
    }
    if (message) {
      toast.success(message);
      router.push(`/${role}`);
    }

    formState.message = "";
    formState.error = "";
  }, [error, message, formState, role, router]);

  function onSubmit(formData) {
    formAction(formData);
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-primary-100 rtl">
      <section className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-8 flex flex-col gap-6 animate-slideDown">
        <div className="flex flex-col items-center gap-2">
          <Logo classes="w-[120px] mb-2" />
          <h1 className="text-2xl font-bold text-primary-700">تسجيل الدخول</h1>
          <p className="text-gray-500 text-sm">
            مرحباً بعودتك! الرجاء تسجيل الدخول للمتابعة.
          </p>
        </div>

        <p className="flex flex-wrap justify-end gap-1 text-left text-[10px]">
          <span className="flex  flex-col border-1 p-4 flex-1">
            Supplyer <span className="ml-10">supplier0@igatha.com</span>
            <span className="ml-10">12345Aa$</span>
          </span>

          <span className="flex  flex-col border-1 p-4 flex-1">
            Kitchen <span className="ml-10">kitchen0@igatha.com</span>
            <span className="ml-10">12345Aa$</span>
          </span>

          <span className="flex  flex-col border-1 p-4 flex-1">
            Charity <span className="ml-10">charity0@igatha.com</span>
            <span className="ml-10">12345Aa$</span>
          </span>

          <span className="flex  flex-col border-1 p-4 flex-1">
            Campaign <span className="ml-10">campaign0@igatha.com</span>
            <span className="ml-10">12345Aa$</span>
          </span>

          <span className="flex  flex-col border-1 p-4 flex-1">
            Admin <span className="ml-10">admin@igatha.com</span>
            <span className="ml-10">12345Aa$</span>
          </span>
        </p>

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
            error={error?.email?.errors?.[0] ?? ""}
            classes="w-full"
            autoComplete="email"
            disabled={isPending}
            required
          />
          <Input
            type="password"
            name="password"
            id="password"
            label="كلمة المرور"
            placeholder="••••••••"
            defaultValue={password}
            error={error?.password?.errors?.[0] ?? ""}
            classes="w-full"
            autoComplete="current-password"
            disabled={isPending}
            required
          />

          <div className="text-left text-sm">
            <Link
              href="/forgot-password"
              className="text-primary-500 font-bold hover:underline"
            >
              نسيت كلمة المرور؟
            </Link>
          </div>

          <Button size="lg" classes="w-full mt-2" disabled={isPending}>
            {isPending ? <Spinner /> : "دخول"}
          </Button>
          {error && (
            <p className="text-sm px-3 py-1 bg-red-100 border-r-3 border-r-red-500 text-red-500 ">
              {error.message ? error.message : "وقعت مشكلة غير متوقعة"}
            </p>
          )}
        </form>

        <div className="text-center text-sm text-gray-600">
          ليس لديك حساب؟
          <Link
            href="/signup"
            className="text-primary-500 font-bold hover:underline mx-1"
          >
            إنشاء حساب جديد
          </Link>
        </div>
      </section>
    </main>
  );
}
