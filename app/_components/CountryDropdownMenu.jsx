import { useMemo } from "react";
import { CountryDropdown } from "react-country-region-selector";

function CountryDropdownMenu({ country, setCountry, disabled }) {
  const customRender = ({ options, customProps, ...selectProps }) => (
    <select
      className="custom-select"
      name="country"
      defaultValue={country}
      disabled={disabled}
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
    <div className="relative z-10">
      {/* {disabled && (
        <div className="absolute z-20 top-0 left-0 bottom-0 right-0">hello</div>
      )} */}
      <CountryDropdown
        name="country"
        id="country"
        customRender={customRender}
        value={country}
        onChange={(val) => setCountry(val)}
        priorityOptions={useMemo(() => ["SA"], [])}
      />
    </div>
  );
}

export default CountryDropdownMenu;
