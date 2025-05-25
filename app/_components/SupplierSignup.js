"use client";

import {
  faArrowLeft,
  faArrowRight,
  faFileArrowUp,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useReducer } from "react";
import Button from "./Button";
import Input from "./Input";
import SignupFormMessage from "./SignupFormMessage";

const initialState = {
  name: "",
  email: "",
  phone: "",
  password: "",
  confirmPassword: "",
  address: "",
  workPermit: "",
  commercialRegister: "",

  error: "",
  loading: "",
};

function reducer(state, action) {
  switch (action.type) {
    case "setName":
      return { ...state, name: action.payload };

    case "setEmail":
      return { ...state, email: action.payload };

    case "setPhone":
      return { ...state, phone: action.payload };

    case "setPassword":
      return { ...state, password: action.payload };

    case "setConfirmPassword":
      return { ...state, confirmPassword: action.payload };

    case "setAddress":
      return { ...state, address: action.payload };

    case "setWorkPermit":
      return { ...state, workPermit: action.payload };

    case "setCommercialRegister":
      return { ...state, commercialRegister: action.payload };

    case "setLoading":
      return { ...state, loading: action.payload };
    case "setWorkPermit":
      return { ...state, workPermit: action.payload };

    default:
      break;
  }
}

export default function SupplierSignup({ currentStep, steps, setStep }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  const { name, email, phone, password, confirmPassword, loading } = state;

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    // Simulate signup logic
    setTimeout(() => {
      setLoading(false);
      if (!name || !email || !phone || !password || !confirmPassword) {
        setError("يرجى ملء جميع الحقول.");
      } else if (password !== confirmPassword) {
        setError("كلمتا المرور غير متطابقتين.");
      } else {
        // Redirect or handle signup
      }
    }, 1000);
  };

  return (
    <>
      <SignupFormMessage></SignupFormMessage>

      <form
        className="flex flex-col gap-4"
        onSubmit={handleSubmit}
        autoComplete="on"
      >
        {currentStep === 2 && (
          <PersonalInfo state={state} dispatch={dispatch} />
        )}
        {currentStep === 3 && (
          <LegalworkPermits state={state} dispatch={dispatch} />
        )}
      </form>

      <div className="flex justify-between gap-3 flex-wrap mt-4">
        {currentStep === steps ? (
          <Button size="lg" classes="flex-1" disabled={loading}>
            {loading ? "جاري التسجيل..." : "إنشاء حساب"}
          </Button>
        ) : (
          <Button onClick={() => setStep((pre) => ++pre)}>
            <span>
              <FontAwesomeIcon icon={faArrowRight} />
            </span>
            <span>التالي</span>
          </Button>
        )}

        <Button onClick={() => setStep((pre) => --pre)} type="secondary">
          <span>رجوع</span>
          <span>
            <FontAwesomeIcon icon={faArrowLeft} />
          </span>
        </Button>
      </div>
    </>
  );
}

function PersonalInfo({ state, dispatch }) {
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
          value={name}
          onChange={(e) =>
            dispatch({ type: "setName", payload: e.target.value })
          }
          classes="w-full"
          autoComplete="name"
          required
        />
        <Input
          type="email"
          name="email"
          id="email"
          label="البريد الإلكتروني"
          placeholder="example@email.com"
          value={email}
          onChange={(e) =>
            dispatch({ type: "setEmail", payload: e.target.value })
          }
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
        value={address}
        onChange={(e) =>
          dispatch({ type: "setAddress", payload: e.target.value })
        }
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
        value={phone}
        onChange={(e) =>
          dispatch({ type: "setPhone", payload: e.target.value })
        }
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
        value={password}
        onChange={(e) =>
          dispatch({ type: "setPassword", payload: e.target.value })
        }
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
        value={confirmPassword}
        onChange={(e) =>
          dispatch({ type: "setConfirmPassword", payload: e.target.value })
        }
        classes="w-full"
        autoComplete="new-password"
        required
      />
      {error && (
        <div className="text-red-600 text-sm text-center mt-1">{error}</div>
      )}
    </>
  );
}

function LegalworkPermits({ state, dispatch }) {
  const { workPermit, commercialRegister } = state;

  return (
    <>
      <SignupFormMessage>المستندات القانونية</SignupFormMessage>

      <div className="flex items-center justify-center w-full">
        <label
          htmlFor="workPermit"
          className="flex items-center justify-start w-full h-32 p-5 border-2 border-primary-400 border-dashed rounded-lg cursor-pointer bg-primary-100 hover:bg-primary-200"
        >
          <div className="flex items-center gap-5">
            <FontAwesomeIcon
              icon={faFileArrowUp}
              className="text-5xl text-primary-500"
            />
            <p className="flex flex-col gap-2">
              <span className="text-sm text-primary-500">
                برجاء رفع السجل التجاري
              </span>
              <span className="text-xs text-primary-500">
                PDF or DOCX (MAX. 5MB)
              </span>
              <span className="max-w-50 text-sm text-primary-500 truncate">
                {workPermit ? workPermit : "لم يتم رفع أي مستندات"}
              </span>
            </p>
          </div>
          <input
            id="workPermit"
            type="file"
            className="hidden"
            // value={workPermit}
            onChange={(e) =>
              dispatch({ type: "setWorkPermit", payload: e.target.value })
            }
          />
        </label>
      </div>

      <div className="flex items-center justify-center w-full">
        <label
          htmlFor="commercialRegister"
          className="flex items-center justify-start w-full h-32 p-5 border-2 border-primary-400 border-dashed rounded-lg cursor-pointer bg-primary-100 hover:bg-primary-200"
        >
          <div className="flex items-center gap-5">
            <FontAwesomeIcon
              icon={faFileArrowUp}
              className="text-5xl text-primary-500"
            />
            <p className="flex flex-col gap-2">
              <span className="text-sm text-primary-500">
                برجاء رفع تصريح العمل
              </span>
              <span className="text-xs text-primary-500">
                PDF or DOCX (MAX. 5MB)
              </span>
              <span className="max-w-50 text-sm text-primary-500 truncate">
                {commercialRegister
                  ? commercialRegister
                  : "لم يتم رفع أي مستندات"}
              </span>
            </p>
          </div>
          <input
            id="commercialRegister"
            type="file"
            className="hidden"
            // value={commercialRegister}
            onChange={(e) =>
              dispatch({
                type: "setCommercialRegister",
                payload: e.target.value,
              })
            }
          />
        </label>
      </div>
    </>
  );
}
