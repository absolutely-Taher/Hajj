"use client";

import { faFileArrowUp } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useActionState, useMemo, useState } from "react";
import { CountryDropdown } from "react-country-region-selector";
import { signupAction } from "../_lib/actions/auth-action";
import Button from "./Button";
import Input from "./Input";
import SignupFormMessage from "./SignupFormMessage";

export default function CampainSignup({ currentStep, steps }) {
  const [country, setCountry] = useState("Saudi Arabia");
  const [documents, setDocuments] = useState(null);

  const [formState, formAction, isPending] = useActionState(signupAction, {
    name: "Campaign #130",
    email: "campaign130@igatha.com",
    password: "12345Aa$",
    confirmPassword: "12345Aa$",
    role: "Campaign",
    phone: "01000000000",
    country: country,
    pilgrimsCount: 100,
    documents: documents,

    error: "",
  });

  const { error } = formState;

  console.log(formState);

  return (
    <>
      <SignupFormMessage></SignupFormMessage>

      <form
        action={formAction}
        className="flex flex-col gap-4"
        autoComplete="on"
      >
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

        {error && (
          <p className="text-sm px-3 py-1 bg-red-100 border-r-3 border-r-red-500 text-red-500 ">
            {error ? error : "وقعت مشكلة غير متوقعة"}
          </p>
        )}

        {currentStep === steps && (
          <Button classes="w-full" disabled={isPending}>
            إنشاء الحساب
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
          error={error?.name?.[0]}
          required
        />
        <Input
          type="email"
          name="email"
          id="email"
          defaultValue={email}
          label="البريد الإلكتروني"
          placeholder="example@email.com"
          classes="w-full"
          autoComplete="email"
          error={error?.email?.[0]}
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
        error={error?.phone?.[0]}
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
        error={error?.password?.[0]}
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
        error={error?.confirmPassword?.[0]}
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
        error={error?.pilgrimsCount?.[0]}
        label="عدد الحجاج"
        placeholder="عدد الحجاج"
        classes="w-full mb-4"
        autoComplete="name"
        required
      />
      <CountryDropdown
        name="country"
        id="country"
        // className="pr-3 py-2 border-1 border-primary-400 rounded mb-4"
        customRender={customRender}
        value={country}
        onChange={(val) => setCountry(val)}
        priorityOptions={useMemo(() => ["SA"], [])}
      />

      <div className="flex items-center justify-center w-full">
        <label
          htmlFor="documents"
          className="flex flex-col items-center justify-center p-6 w-full h-64 border-2 border-primary-400 border-dashed rounded-lg cursor-pointer bg-primary-100 hover:bg-primary-200"
        >
          <div className="flex flex-col items-center">
            <FontAwesomeIcon
              icon={faFileArrowUp}
              className="text-7xl mb-4 text-primary-500"
            />
            <p className="mb-1 text-sm text-primary-500">
              برجاء رفع
              {country === "Saudi Arabia"
                ? " السجل التجاري "
                : " تصريح من وزارة الحج "}
              صورة أو ملف
            </p>
            <p className="text-xs text-primary-500">PDF or DOCX (MAX. 5MB)</p>
            <p className="mt-2 ltr: max-w-50 text-sm text-primary-500 truncate">
              {documents
                ? `تم رفع ${
                    documents.length === 1
                      ? "ملف واحد"
                      : documents.length === 2
                      ? "ملفين"
                      : documents.length + " ملفات "
                  }`
                : "لم يتم رفع أي مستندات أو صور"}
            </p>
          </div>
          <input
            id="documents"
            name="documents"
            type="file"
            accept=".png, .jpg, .jpeg, .pdf, .docx, .doc"
            multiple
            className="hidden"
            onChange={(e) => setDocuments(e.target.files)}
          />
        </label>
      </div>
    </>
  );
}
