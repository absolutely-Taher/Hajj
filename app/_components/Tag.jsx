import { faTag, faXmark } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export default function Tag({ label, className, onDelete = null }) {
  return (
    <span
      className={`flex items-center gap-1 ${
        onDelete ? "pr-2" : "px-2"
      } py-0.5 bg-gray-100 text-gray-700 rounded-full text-xs ${className}`}
    >
      <FontAwesomeIcon icon={faTag} className="text-gray-400 text-xs" />
      {label}
      {onDelete && (
        <button
          type="button"
          onClick={onDelete}
          className="w-4 h-4 text-xs flex justify-center items-center rounded-full bg-gray-300 hover:bg-red-100 hover:text-red-600"
        >
          <FontAwesomeIcon icon={faXmark} />
        </button>
      )}
    </span>
  );
}
