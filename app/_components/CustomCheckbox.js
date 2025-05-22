import { faCheck } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export default function CustomCheckbox({ label, name, id, checked, onChange }) {
  return (
    <div className="flex items-center gap-2">
      <label className="custom-checkbox cursor-pointer w-[24px] h-[24px]">
        <input
          type="checkbox"
          id={id}
          name={name}
          checked={checked}
          onChange={onChange}
        />
        <span className="text-[16px] bg-primary-500">
          <FontAwesomeIcon icon={faCheck} />
        </span>
      </label>
      <span className="text-gray-700 text-sm">{label}</span>
    </div>
  );
}
