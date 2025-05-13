import { faBell } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

function Notification() {
  return (
    <button
      aria-label="الإشعارات"
      className="w-8 h-8 flex justify-center items-center bg-primary-500 hover:bg-primary-400 text-amber-100 rounded-full
                  cursor-pointer transition-all duration-300 relative"
    >
      <FontAwesomeIcon icon={faBell} />
      <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-red-500 rounded-full"></span>
    </button>
  );
}

export default Notification;
