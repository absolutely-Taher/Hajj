import { faBell } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

function Notification() {
  return (
    <button className="w-6 h-6 text-sm transition-all duration-300 ease-in-out mr-1 rounded-full shadow-button hover:bg-secondary-500 text-secondary-800 flex items-center justify-center cursor-pointer sm:text-xl sm:w-10 sm:h-10">
      <FontAwesomeIcon icon={faBell} />
    </button>
  );
}

export default Notification;
