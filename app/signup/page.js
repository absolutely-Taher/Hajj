"use client";

import { faArrowLeft, faArrowRight } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";
import { useState } from "react";
import Button from "../_components/Button";
import CampainSignup from "../_components/CampainSignup";
import CharitySignup from "../_components/CharitySignup";
import FoodCenterSignup from "../_components/FoodCenterSignup";
import Logo from "../_components/Logo";
import ProgressBar from "../_components/ProgressBar";
import SupplierSignup from "../_components/SupplierSignup";
import UserRolePicker from "../_components/UserRolePicker";

const SIGNUP_STEPS = 3;

export default function Page() {
  const [role, setRole] = useState("");
  const [step, setStep] = useState(1);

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
            <UserRolePicker role={role} setRole={setRole} setStep={setStep} />
          )}

          {step >= 2 && role === "campaign" && (
            <CampainSignup
              currentStep={step}
              steps={SIGNUP_STEPS}
              setStep={setStep}
            />
          )}
          {step >= 2 && role === "food-center" && (
            <FoodCenterSignup
              currentStep={step}
              steps={SIGNUP_STEPS}
              setStep={setStep}
            />
          )}
          {step >= 2 && role === "supplier" && (
            <SupplierSignup
              currentStep={step}
              steps={SIGNUP_STEPS}
              setStep={setStep}
            />
          )}
          {step >= 2 && role === "charity" && (
            <CharitySignup
              currentStep={step}
              steps={SIGNUP_STEPS}
              setStep={setStep}
            />
          )}

          <div className="flex flex-wrap gap-2 mt-4">
            {/* {role && step === SIGNUP_STEPS && (
              <Button size="lg" classes="flex-1" disabled={isPending}>
                {isPending ? "جاري التسجيل..." : "إنشاء حساب"}
              </Button>
            )} */}
            {role && step !== SIGNUP_STEPS && (
              <Button classes="w-full" onClick={() => setStep((pre) => ++pre)}>
                <span>
                  <FontAwesomeIcon icon={faArrowRight} />
                </span>
                <span>التالي</span>
              </Button>
            )}

            {step > 1 && (
              <Button
                onClick={() => setStep((pre) => --pre)}
                classes="w-full"
                type="secondary"
              >
                <span>رجوع</span>
                <span>
                  <FontAwesomeIcon icon={faArrowLeft} />
                </span>
              </Button>
            )}
          </div>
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
