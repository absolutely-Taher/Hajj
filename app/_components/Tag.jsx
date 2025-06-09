import { faTag } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export default function Tag({ label }) {
  return (
    <span className="flex items-center gap-1 px-2 py-0.5 bg-gray-100 text-gray-700 rounded-full text-xs">
      <FontAwesomeIcon icon={faTag} className="text-gray-400 text-xs" />
      {label}
    </span>
  );
}
