"use client";

import countries from "i18n-iso-countries";
import { useEffect, useState } from "react";
import Select from "react-select";

// Minimal Arabic country names mapping (expand as needed)
const arabicCountryNames = {
  SA: "المملكة العربية السعودية",
  EG: "مصر",
  AE: "الإمارات العربية المتحدة",
  KW: "الكويت",
  QA: "قطر",
  OM: "عمان",
  BH: "البحرين",
  JO: "الأردن",
  IQ: "العراق",
  SY: "سوريا",
  LB: "لبنان",
  MA: "المغرب",
  DZ: "الجزائر",
  TN: "تونس",
  SD: "السودان",
  YE: "اليمن",
  PS: "فلسطين",
  // ...add more as needed
};

export default function CountryDropdownInput({ value, onChange, error }) {
  // // Get all countries and map to Arabic label + code value
  // const options = countryList()
  //   .getData()
  //   .map((opt) => ({
  //     value: opt.value, // country code
  //     label: arabicCountryNames[opt.value] || opt.label, // Arabic or fallback
  //   }));

  // // Find the selected option by value (country code)

  const [countryList, setCountryList] = useState([]);
  const selectedOption = countryList.find((opt) => opt?.[0] === value);

  useEffect(() => {
    const loadCountries = async () => {
      const ar = await import("i18n-iso-countries/langs/ar.json");
      countries.registerLocale(ar);

      const names = countries.getNames("ar", { select: "official" });
      console.log(names);
      const list = Object.entries(names); // [['EG', 'مصر'], ['SA', 'السعودية'], ...]
      setCountryList(list);
    };

    loadCountries();
  }, []);

  return (
    <div className="w-full">
      <label htmlFor="country" className="block mb-1 font-medium text-gray-700">
        الدولة
      </label>
      <Select
        inputId="country"
        name="country"
        options={countryList}
        value={selectedOption}
        defaultValue="SA"
        onChange={(option) => onChange(option.value)}
        classNamePrefix="react-select"
        placeholder="اختر الدولة"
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
