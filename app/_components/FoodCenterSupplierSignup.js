"use client";

import { useActionState, useEffect, useState } from "react";
import { kitchenSupplierSignupAction } from "../_lib/actions/auth-action";
import Button from "./Button";
import FilePicker from "./FilePicker";
import Input from "./Input";
import SignupFormMessage from "./SignupFormMessage";
import Spinner from "./Spinner";

export default function FoodCenterSupplierSignup({
  currentStep,
  steps,
  setStep,
  role,
}) {
  const [commercialRegistery, setCommercialRegistery] = useState(null);
  const [workPermit, setWorkPermit] = useState(null);

  const [formState, formAction, isPending] = useActionState(
    kitchenSupplierSignupAction,
    {
      name: "Supplier $1",
      email: "Supplier1@gatha.com",
      password: "12345Aa$",
      confirmPassword: "12345Aa$",
      role: role,
      phone: "01000000000",
      address: "مكة ,السعودية",
      workPermit: workPermit,
      commercialRegistery: commercialRegistery,

      error: {},
    }
  );

  const { error } = formState;

  useEffect(
    function () {
      if (
        error?.email ||
        error?.name ||
        error?.phone ||
        error?.password ||
        error?.confirmPassword
      )
        setStep(2);
    },
    [error, setStep]
  );

  return (
    <>
      <SignupFormMessage></SignupFormMessage>

      <form
        className="flex flex-col gap-4"
        action={formAction}
        autoComplete="on"
      >
        <div className={`${currentStep !== 2 && "absolute opacity-0 -z-999"}`}>
          <PersonalInfo state={formState} />
        </div>

        <div className={`${currentStep !== 3 && "absolute opacity-0 -z-999"}`}>
          <LegalworkPermits
            state={formState}
            workPermit={workPermit}
            setWorkPermit={setWorkPermit}
            commercialRegistery={commercialRegistery}
            setCommercialRegistery={setCommercialRegistery}
          />
        </div>

        {error?.message && (
          <p className="text-sm px-3 py-1 bg-red-100 border-r-3 border-r-red-500 text-red-500 ">
            {error.message ? error.message : "وقعت مشكلة غير متوقعة"}
          </p>
        )}

        {currentStep === steps && (
          <Button classes="w-full" disabled={isPending}>
            {isPending ? <Spinner /> : "إنشاء الحساب"}
          </Button>
        )}
      </form>
    </>
  );
}

function PersonalInfo({ state }) {
  const { name, email, phone, password, confirmPassword, address, error } =
    state;

  return (
    <>
      <SignupFormMessage>معلومات الحملة</SignupFormMessage>

      <div className="flex flex-col md:flex-row gap-4">
        <Input
          type="text"
          name="name"
          id="name"
          label="الاسم الكامل"
          placeholder="اسمك الكامل"
          defaultValue={name}
          error={error?.name?.errors?.[0]}
          classes="w-full"
          autoComplete="name"
          required
        />
        <Input
          type="text"
          name="email"
          id="email"
          label="البريد الإلكتروني"
          placeholder="example@email.com"
          defaultValue={email}
          error={error?.email?.errors?.[0]}
          classes="w-full"
          autoComplete="email"
          required
        />
      </div>

      <Input
        type="address"
        name="address"
        id="address"
        label="العنوان"
        placeholder="المدينة, شارع الحرمين"
        defaultValue={address}
        error={error?.address?.errors?.[0]}
        classes="w-full"
        autoComplete="address"
        required
      />
      <Input
        type="phone"
        name="phone"
        id="phone"
        label="رقم الهاتف"
        placeholder="0123456789"
        defaultValue={phone}
        error={error?.phone?.errors?.[0]}
        classes="w-full"
        autoComplete="phone"
        required
      />
      <Input
        type="password"
        name="password"
        id="password"
        label="كلمة المرور"
        placeholder="••••••••"
        defaultValue={password}
        error={error?.password?.errors?.[0]}
        classes="w-full"
        autoComplete="new-password"
        required
      />
      <Input
        type="password"
        name="confirmPassword"
        id="confirmPassword"
        label="تأكيد كلمة المرور"
        placeholder="••••••••"
        defaultValue={confirmPassword}
        error={error?.confirmPassword?.errors?.[0]}
        classes="w-full"
        autoComplete="new-password"
        required
      />
    </>
  );
}

function LegalworkPermits({
  workPermit,
  setWorkPermit,
  commercialRegistery,
  setCommercialRegistery,
  state,
}) {
  const { error, role } = state;

  return (
    <>
      <SignupFormMessage>المستندات القانونية</SignupFormMessage>

      <input type="text" name="role" id="role" defaultValue={role} hidden />

      <div className="space-y-4">
        <FilePicker
          documents={workPermit}
          name="workPermit"
          id="workPermit"
          setDocuments={setWorkPermit}
          error={error?.workPermit?.errors?.[0] || ""}
          size={32}
          label="برجاء رفع تصريح العمل"
        />

        <FilePicker
          documents={commercialRegistery}
          id="commercialRegistery"
          name="commercialRegistery"
          setDocuments={setCommercialRegistery}
          error={error?.commercialRegistery?.errors?.[0] || ""}
          size={32}
          label="برجاء رفع السجل التجاري"
        />
      </div>
    </>
  );
}
