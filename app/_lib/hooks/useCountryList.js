"use client";

import countries from "i18n-iso-countries";
import { useEffect, useState } from "react";

export function useCountryList() {
  const [countryList, setCountryList] = useState([]);

  useEffect(() => {
    const loadCountries = async () => {
      const ar = await import("i18n-iso-countries/langs/ar.json");
      countries.registerLocale(ar);

      const names = countries.getNames("ar", { select: "official" });
      const list = Object.entries(names).map(([value, label]) => ({
        value,
        label,
      })); // [['EG', 'مصر'], ['SA', 'السعودية'], ...]
      setCountryList(list);
    };

    loadCountries();
  }, [setCountryList]);

  return countryList;
}
