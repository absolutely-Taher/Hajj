"use client";

import Select from "react-select";
import { SAUDI_STATES } from "../_lib/utils/constants";

export default function SaudiStatesDropdownInput({ value, onChange, error }) {
  const saudiStates = SAUDI_STATES;
  const selectedOption = saudiStates.find((opt) => opt.value === value);

  return (
    <div className="w-full my-4">
      <label htmlFor="state" className="block mb-1 text-sm text-gray-700">
        المحافظة
      </label>
      <Select
        inputId="state"
        name="state"
        options={saudiStates}
        value={selectedOption}
        defaultValue={value}
        onChange={(option) => onChange(option)}
        classNamePrefix="react-select"
        placeholder="برجاء اختيار الدولة"
        isSearchable
        styles={{
          control: (base, state) => ({
            ...base,
            borderColor: error ? "#f87171" : "#d1d5db",
            boxShadow: state.isFocused ? "0 0 0 2px #2563eb" : undefined,
            borderRadius: "0.5rem",
            minHeight: "48px",
            fontSize: "1rem",
            direction: "rtl",
          }),
        }}
        theme={(theme) => ({
          ...theme,
          borderRadius: 8,
          colors: {
            ...theme.colors,
            primary25: "#f3f4f6",
            primary: "#2563eb",
            danger: "#f87171",
            neutral0: "#fff",
          },
        })}
        aria-invalid={!!error}
      />
      {error && <p className="text-sm mt-1 text-red-500">{error}</p>}
    </div>
  );
}
