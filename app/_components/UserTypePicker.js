"use client";

import {
  faArrowRight,
  faHandHoldingDollar,
  faPeopleGroup,
  faTruck,
  faTruckRampBox,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Button from "./Button";
import SignupFormMessage from "./SignupFormMessage";

export default function UserTypePicker({ type, setType, setStep }) {
  return (
    <div className="flex flex-col gap-4">
      <SignupFormMessage>من تكون؟</SignupFormMessage>

      <button
        onClick={() => setType("campaign")}
        className={`flex flex-col items-center justify-center gap-1 border border-gray-300 rounded-lg py-2 px-4 transition duration-200 cursor-pointer hover:bg-green-300 ${
          type === "campaign" && "bg-green-300"
        }`}
      >
        <span className="h-10 w-10 flex items-center justify-center rounded-full bg-primary-400 text-white">
          <FontAwesomeIcon icon={faPeopleGroup} />
        </span>
        <span className="text-lg text-primary-700 font-bold">حملة</span>
      </button>

      <button
        onClick={() => setType("food-center")}
        className={`flex flex-col items-center justify-center gap-1 border border-gray-300 rounded-lg py-2 px-4 transition duration-200 cursor-pointer hover:bg-green-300 ${
          type === "food-center" && "bg-green-300"
        }`}
      >
        <span className="h-10 w-10 flex items-center justify-center rounded-full bg-primary-400 text-white">
          <FontAwesomeIcon icon={faTruckRampBox} />
        </span>
        <span className="text-lg text-primary-700 font-bold">مركز إعاشة</span>
      </button>

      <button
        onClick={() => setType("supplyer")}
        className={`flex flex-col items-center justify-center gap-1 border border-gray-300 rounded-lg py-2 px-4 transition duration-200 cursor-pointer hover:bg-green-300 ${
          type === "supplyer" && "bg-green-300"
        }`}
      >
        <span className="h-10 w-10 flex items-center justify-center rounded-full bg-primary-400 text-white">
          <FontAwesomeIcon icon={faTruck} />
        </span>
        <span className="text-lg text-primary-700 font-bold">مورد</span>
      </button>

      <button
        onClick={() => setType("charity")}
        className={`flex flex-col items-center justify-center gap-1 border border-gray-300 rounded-lg py-2 px-4 transition duration-200 cursor-pointer hover:bg-green-300 ${
          type === "charity" && "bg-green-300"
        }`}
      >
        <span className="h-10 w-10 flex items-center justify-center rounded-full bg-primary-400 text-white">
          <FontAwesomeIcon icon={faHandHoldingDollar} />
        </span>
        <span className="text-lg text-primary-700 font-bold">جمعية خيرية</span>
      </button>

      {type && (
        <Button classes="mt-4" onClick={() => setStep(2)}>
          <span>
            <FontAwesomeIcon icon={faArrowRight} />
          </span>
          <span>التالي</span>
        </Button>
      )}
    </div>
  );
}
