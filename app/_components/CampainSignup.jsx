"use client";

import { useActionState, useEffect, useMemo, useState } from "react";
import { CountryDropdown } from "react-country-region-selector";

import { toast } from "react-toastify";
import { campaignSignupAction } from "../_lib/actions/auth-action";
import Button from "./Button";
import FilePicker from "./FilePicker";
import Input from "./Input";
import SignupFormMessage from "./SignupFormMessage";
import Spinner from "./Spinner";

export default function CampainSignup({ currentStep, steps, setStep }) {
  const [country, setCountry] = useState("Saudi Arabia");
  const [documents, setDocuments] = useState(null);

  const [formState, formAction, isPending] = useActionState(
    campaignSignupAction,
    {
      name: "Campaign $1",
      email: "campaign1@gatha.com",
      password: "12345Aa$",
      confirmPassword: "12345Aa$",
      role: "Campaign",
      phone: "01000000000",
      country: country,
      pilgrimsCount: 100,
      documents: documents,

      error: {},
    }
  );

  const { error } = formState;

  function onSubmit(formData) {
    formAction(formData);
  }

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

  useEffect(() => {
    if (!Object.keys(error).length) {
      toast.success("تم إنشاء حساب بنجاح");
    } else if (error && Object.keys(error).length) {
      toast.error(typeof error === "string" ? error : "حدث خطأ ما");
    }
    // Only run when message or error changes
  }, [error]);

  return (
    <>
      <SignupFormMessage></SignupFormMessage>

      <form action={onSubmit} className="flex flex-col gap-4" autoComplete="on">
        <div className={`${currentStep !== 2 && "absolute opacity-0 -z-999"}`}>
          <PersonalInfo state={formState} />
        </div>

        <div className={`${currentStep !== 3 && "absolute opacity-0 -z-999"}`}>
          <LegalDocuments
            state={formState}
            country={country}
            setCountry={setCountry}
            documents={documents}
            setDocuments={setDocuments}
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
  const { name, email, phone, password, confirmPassword, error } = state;

  return (
    <>
      <SignupFormMessage>معلومات الحملة</SignupFormMessage>

      <div className="flex flex-col md:flex-row gap-4">
        <Input
          type="text"
          name="name"
          id="name"
          defaultValue={name}
          label="الاسم الكامل"
          placeholder="اسمك الكامل"
          classes="w-full"
          autoComplete="name"
          error={error?.name?.errors?.[0]}
          required
        />
        <Input
          type="text"
          name="email"
          id="email"
          defaultValue={email}
          label="البريد الإلكتروني"
          placeholder="example@email.com"
          classes="w-full"
          autoComplete="email"
          error={error?.email?.errors?.[0]}
          required
        />
      </div>

      <Input
        type="phone"
        name="phone"
        id="phone"
        defaultValue={phone}
        label="رقم الهاتف"
        placeholder="0123456789"
        classes="w-full"
        autoComplete="phone"
        error={error?.phone?.errors?.[0]}
        required
      />
      <Input
        type="password"
        name="password"
        id="password"
        defaultValue={password}
        label="كلمة المرور"
        placeholder="••••••••"
        classes="w-full"
        autoComplete="new-password"
        error={error?.password?.errors?.[0]}
        required
      />
      <Input
        type="password"
        name="confirmPassword"
        id="confirmPassword"
        defaultValue={confirmPassword}
        label="تأكيد كلمة المرور"
        placeholder="••••••••"
        classes="w-full"
        autoComplete="new-password"
        error={error?.confirmPassword?.errors?.[0]}
        required
      />
    </>
  );
}

function LegalDocuments({
  country,
  setCountry,
  documents,
  setDocuments,
  state,
}) {
  const { pilgrimsCount, error } = state;

  const customRender = ({ options, customProps, ...selectProps }) => (
    <select
      className="custom-select"
      name="country"
      {...selectProps}
      {...customProps}
    >
      {options.map(({ label, value, key }) => (
        <option value={value} key={key}>
          {label}
        </option>
      ))}
    </select>
  );

  return (
    <>
      <SignupFormMessage>المستندات القانونية</SignupFormMessage>

      <input type="text" name="role" id="role" defaultValue="Campaign" hidden />

      <Input
        type="number"
        name="pilgrimsCount"
        id="pilgrimsCount"
        defaultValue={pilgrimsCount}
        error={error?.pilgrimsCount?.errors?.[0]}
        label="عدد الحجاج"
        placeholder="عدد الحجاج"
        classes="w-full"
        autoComplete="name"
        required
      />

      <CountryDropdown
        name="country"
        id="country"
        customRender={customRender}
        value={country}
        onChange={(val) => setCountry(val)}
        priorityOptions={useMemo(() => ["SA"], [])}
      />

      <FilePicker
        documents={documents}
        setDocuments={setDocuments}
        name="documents"
        id="documents"
        error={error?.documents?.errors?.[0] || ""}
      />
    </>
  );
}
