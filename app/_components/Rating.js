import { faStar, faStarHalfStroke } from "@fortawesome/free-solid-svg-icons";
import { faStar as faStarRegular } from "@fortawesome/free-regular-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

function Rating({ rating = 0, classes = "" }) {
  const stars = [];
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.5;
  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

  // Add empty stars
  for (let i = 0; i < emptyStars; i++) {
    stars.push(<FontAwesomeIcon key={`empty-${i}`} icon={faStarRegular} />);
  }

  // Add half star if needed
  if (hasHalfStar) {
    stars.push(<FontAwesomeIcon key="half" icon={faStarHalfStroke} />);
  }

  // Add full stars
  for (let i = 0; i < fullStars; i++) {
    stars.push(<FontAwesomeIcon key={`full-${i}`} icon={faStar} />);
  }

  return (
    <div className={`flex gap-0.5 rtl ${classes || "text-secondary-400"}`}>
      {stars}
    </div>
  );
}

export default Rating;
