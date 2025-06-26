"use client";

import { useActionState, useEffect, useMemo, useState } from "react";
import { CountryDropdown } from "react-country-region-selector";

import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { campaignSignupAction } from "../_lib/actions/auth-action";
import Button from "./Button";
import FilePicker from "./FilePicker";
import Input from "./Input";
import SignupFormMessage from "./SignupFormMessage";
import Spinner from "./Spinner";

export default function CampainSignup({ currentStep, steps, setStep }) {
  const router = useRouter();
  const [country, setCountry] = useState("Saudi Arabia");
  const [commercialRegistery, setCommercialRegistery] = useState([]);
  const [hajjReference, setHajjReference] = useState([]);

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
      hajjReference: hajjReference,
      commercialRegistery: commercialRegistery,

      error: {},
      message: "",
    }
  );

  const { error, message } = formState;

  function onSubmit(formData) {
    formData.delete("hajjReference");
    formData.delete("commercialRegistery");

    hajjReference.forEach((file) => {
      formData.append("hajjReference", file);
    });
    commercialRegistery.forEach((file) => {
      formData.append("commercialRegistery", file);
    });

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
    if (message) {
      toast.success("تم إنشاء حساب بنجاح");
      router.push("/campaign");
    } else if (error.message) {
      toast.error(
        typeof error.message === "string" ? error.message : "حدث خطأ ما"
      );
    }

    formState.message = "";
  }, [error, message, router, formState]);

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
            hajjReference={hajjReference}
            setHajjReference={setHajjReference}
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
          containerClasses="grow"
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
          containerClasses="grow"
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
  hajjReference,
  setHajjReference,
  commercialRegistery,
  setCommercialRegistery,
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

      <div className="space-y-4">
        <FilePicker
          documents={hajjReference}
          setDocuments={setHajjReference}
          label="برجاء رفع تصريح من وزارة الحج"
          name="hajjReference"
          id="hajjReference"
          size={32}
          error={error?.hajjReference?.errors?.[0] || ""}
        />

        <FilePicker
          documents={commercialRegistery}
          setDocuments={setCommercialRegistery}
          label="برجاء رفع السجل التجاري"
          name="commercialRegistery"
          id="commercialRegistery"
          size={32}
          error={error?.commercialRegistery?.errors?.[0] || ""}
        />

        {error?.documents?.errors?.[0] && (
          <p className="text-sm px-3 py-1 bg-red-100 border-r-3 border-r-red-500 text-red-500 ">
            {error?.documents?.errors?.[0]}
          </p>
        )}
      </div>
    </>
  );
}
