"use client";

import Link from "next/link";
import { useState } from "react";
import CampainSignup from "../_components/CampainSignup";
import CharitySignup from "../_components/CharitySignup";
import FoodCenterSignup from "../_components/FoodCenterSignup";
import Logo from "../_components/Logo";
import ProgressBar from "../_components/ProgressBar";
import SupplyerSignup from "../_components/SupplyerSignup";
import UserTypePicker from "../_components/UserTypePicker";

export default function Page() {
  const [type, setType] = useState("");
  const [step, setStep] = useState(1);

  const SIGNUP_STEPS = 3;

  return (
    <main className="min-h-screen px-2 flex items-center justify-center bg-primary-100 rtl">
      <section
        className={`w-full ${
          step === 2 ? "max-w-2xl" : "max-w-md"
        } bg-white rounded-2xl shadow-2xl p-8 flex flex-col gap-6 animate-slideDown overflow-hidden`}
      >
        <div className="flex flex-col items-center gap-2">
          <Logo classes="w-[120px] mb-2" />
          <h1 className="text-2xl font-bold text-primary-700">
            إنشاء حساب جديد
          </h1>
        </div>

        <div>
          <ProgressBar steps={SIGNUP_STEPS} currentStep={step} />

          {step === 1 && (
            <UserTypePicker type={type} setType={setType} setStep={setStep} />
          )}

          {step >= 2 && type === "campaign" && (
            <CampainSignup
              currentStep={step}
              steps={SIGNUP_STEPS}
              setStep={setStep}
            />
          )}
          {step >= 2 && type === "food-center" && (
            <FoodCenterSignup
              currentStep={step}
              steps={SIGNUP_STEPS}
              setStep={setStep}
            />
          )}
          {step >= 2 && type === "supplyer" && (
            <SupplyerSignup
              currentStep={step}
              steps={SIGNUP_STEPS}
              setStep={setStep}
            />
          )}
          {step >= 2 && type === "charity" && (
            <CharitySignup
              currentStep={step}
              steps={SIGNUP_STEPS}
              setStep={setStep}
            />
          )}
        </div>

        <div className="text-center text-sm text-gray-600">
          لديك حساب بالفعل؟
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
