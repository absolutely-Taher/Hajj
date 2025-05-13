"use client";

import {
  faCheck,
  faFloppyDisk,
  faShield,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useState } from "react";
import Button from "./Button";

export default function WorkerDetailsPolicySection() {
  const [policy1, setPolicy1] = useState(true);
  const [policy2, setPolicy2] = useState(true);
  const [policy3, setPolicy3] = useState(false);
  const [policy4, setPolicy4] = useState(false);
  const [policy5, setPolicy5] = useState(false);
  const [policy6, setPolicy6] = useState(false);

  return (
    <section className="bg-white p-6 rounded-xl shadow-sm mb-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-bold text-gray-700 flex items-center gap-2">
          <FontAwesomeIcon icon={faShield} />
          الصلاحيات
        </h2>

        <Button
          type="custom"
          classes="text-blue-500 hover:text-blue-700 hover:bg-blue-200 text-sm font-medium flex items-center gap-2"
        >
          <span>
            <FontAwesomeIcon icon={faFloppyDisk} />
          </span>
          <span>حفظ التغييرات</span>
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        <PolicyCheckbox policy="الصلاحية الأولي" />
        <PolicyCheckbox policy="الصلاحية الثانية" />
        <PolicyCheckbox policy="الصلاحية الثالثة" />
        <PolicyCheckbox policy="الصلاحية الرابعة" />
        <PolicyCheckbox policy="الصلاحية الخامسة" />
        <PolicyCheckbox policy="الصلاحية السادسة" />
      </div>
    </section>
  );
}

function PolicyCheckbox({ policy }) {
  const [active, setActive] = useState(true);

  return (
    <div
      className={`${
        active ? "bg-green-50 text-green-600" : "bg-gray-100 text-gray-600"
      } p-4 rounded-lg cursor-pointer hover:shadow-md transition-all flex items-center justify-between`}
    >
      <div className="flex items-center gap-2">
        <label className="custom-checkbox cursor-pointer">
          <input
            type="checkbox"
            checked={active}
            onChange={() => setActive((pre) => !pre)}
            id={policy}
          />
          <span>
            <FontAwesomeIcon icon={faCheck} />
          </span>
        </label>
        <span className="text-gray-700 text-sm">{policy}</span>
      </div>
    </div>
  );
}
