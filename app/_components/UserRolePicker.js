"use client";

import {
  faHandHoldingDollar,
  faPeopleGroup,
  faTruck,
  faTruckRampBox,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import SignupFormMessage from "./SignupFormMessage";

export default function UserRolePicker({ role, setRole }) {
  return (
    <div className="flex flex-col gap-4">
      <SignupFormMessage>من تكون؟</SignupFormMessage>

      <label className="custom-role-pick">
        <input
          type="radio"
          name="role"
          value="campaign"
          id="campaign"
          className="appearance-none absolute"
        />
        <span
          onClick={() => setRole("campaign")}
          className={`flex flex-col items-center justify-center gap-1 border border-gray-300 rounded-lg py-2 px-4 transition duration-200 cursor-pointer hover:bg-green-300 ${
            role === "campaign" && "bg-green-300"
          }`}
        >
          <span className="h-10 w-10 flex items-center justify-center rounded-full bg-primary-400 text-white">
            <FontAwesomeIcon icon={faPeopleGroup} />
          </span>
          <span className="text-lg text-primary-700 font-bold">حملة</span>
        </span>
      </label>

      <label className="custom-role-pick">
        <input
          type="radio"
          name="role"
          value="food-center"
          id="food-center"
          className="appearance-none absolute"
        />

        <span
          onClick={() => setRole("food-center")}
          className={`flex flex-col items-center justify-center gap-1 border border-gray-300 rounded-lg py-2 px-4 transition duration-200 cursor-pointer hover:bg-green-300 ${
            role === "food-center" && "bg-green-300"
          }`}
        >
          <span className="h-10 w-10 flex items-center justify-center rounded-full bg-primary-400 text-white">
            <FontAwesomeIcon icon={faTruckRampBox} />
          </span>
          <span className="text-lg text-primary-700 font-bold">مركز إعاشة</span>
        </span>
      </label>

      <label className="custom-role-pick">
        <input
          type="radio"
          name="role"
          value="supplier"
          id="supplier"
          className="appearance-none absolute"
        />

        <span
          onClick={() => setRole("supplier")}
          className={`flex flex-col items-center justify-center gap-1 border border-gray-300 rounded-lg py-2 px-4 transition duration-200 cursor-pointer hover:bg-green-300 ${
            role === "supplier" && "bg-green-300"
          }`}
        >
          <span className="h-10 w-10 flex items-center justify-center rounded-full bg-primary-400 text-white">
            <FontAwesomeIcon icon={faTruck} />
          </span>
          <span className="text-lg text-primary-700 font-bold">مورد</span>
        </span>
      </label>

      <label className="custom-role-pick">
        <input
          type="radio"
          name="role"
          value="charity"
          id="charity"
          className="appearance-none absolute"
        />

        <span
          onClick={() => setRole("charity")}
          className={`flex flex-col items-center justify-center gap-1 border border-gray-300 rounded-lg py-2 px-4 transition duration-200 cursor-pointer hover:bg-green-300 ${
            role === "charity" && "bg-green-300"
          }`}
        >
          <span className="h-10 w-10 flex items-center justify-center rounded-full bg-primary-400 text-white">
            <FontAwesomeIcon icon={faHandHoldingDollar} />
          </span>
          <span className="text-lg text-primary-700 font-bold">
            جمعية خيرية
          </span>
        </span>
      </label>
    </div>
  );
}
