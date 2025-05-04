import { faStar, faStarHalfStroke } from "@fortawesome/free-solid-svg-icons";
import { faStar as faStarRegular } from "@fortawesome/free-regular-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

function Rating() {
  return (
    <div className="text-secondary-500 text-sm">
      <FontAwesomeIcon icon={faStarRegular} />
      <FontAwesomeIcon icon={faStarHalfStroke} />
      <FontAwesomeIcon icon={faStar} />
      <FontAwesomeIcon icon={faStar} />
      <FontAwesomeIcon icon={faStar} />
    </div>
  );
}

export default Rating;
