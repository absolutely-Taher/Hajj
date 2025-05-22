"use client";

import Link from "next/link";
import { useState } from "react";
import Button from "../_components/Button";
import Input from "../_components/Input";
import Logo from "../_components/Logo";

export default function Page() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    // Simulate login logic
    setTimeout(() => {
      setLoading(false);
      if (!email || !password) {
        setError("يرجى إدخال البريد الإلكتروني وكلمة المرور.");
      } else {
        // Redirect or handle login
      }
    }, 1000);
  };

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
        <form
          className="flex flex-col gap-4"
          onSubmit={handleSubmit}
          autoComplete="on"
        >
          <Input
            type="email"
            name="email"
            id="email"
            label="البريد الإلكتروني"
            placeholder="example@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            classes="w-full"
            autoComplete="email"
            required
          />
          <Input
            type="password"
            name="password"
            id="password"
            label="كلمة المرور"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            classes="w-full"
            autoComplete="current-password"
            required
          />
          {error && (
            <div className="text-red-600 text-sm text-center mt-1">{error}</div>
          )}
          <Button
            type="regular"
            size="lg"
            classes="w-full mt-2"
            disabled={loading}
          >
            {loading ? "جاري الدخول..." : "دخول"}
          </Button>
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
