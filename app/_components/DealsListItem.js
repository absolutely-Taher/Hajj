import {
  faHandHoldingDollar,
  faPeopleGroup,
  faTruck,
  faTruckRampBox,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

function DealsListItem({ deal }) {
  return (
    <li className="flex flex-col gap-4 p-4 rounded-xl bg-grey-300 shadow-lg">
      <div className="flex justify-between relative after:content-[''] after:absolute after:top-1/2 after:-translate-y-1/2 after:left-21 after:right-20 after:h-2 after:bg-primary-400 before:content-[''] before:absolute before:top-1/2 before:-translate-y-1/2 before:left-15 before:border-18 before:border-r-primary-400 before:border-transparent">
        <span className="flex justify-center items-center rounded-full w-20 h-20 bg-primary-400 text-2xl text-white border border-grey-200">
          {deal.from.type === "campaign" ? (
            <FontAwesomeIcon icon={faPeopleGroup} />
          ) : deal.from.type === "supplyer" ? (
            <FontAwesomeIcon icon={faTruck} />
          ) : deal.from.type === "food-center" ? (
            <FontAwesomeIcon icon={faTruckRampBox} />
          ) : (
            <FontAwesomeIcon icon={faHandHoldingDollar} />
          )}
        </span>
        <span className="flex justify-center items-center rounded-full w-20 h-20 bg-primary-400 text-2xl text-white">
          {deal.to.type === "campaign" ? (
            <FontAwesomeIcon icon={faPeopleGroup} />
          ) : deal.to.type === "supplyer" ? (
            <FontAwesomeIcon icon={faTruck} />
          ) : deal.to.type === "food-center" ? (
            <FontAwesomeIcon icon={faTruckRampBox} />
          ) : (
            <FontAwesomeIcon icon={faHandHoldingDollar} />
          )}
        </span>
      </div>

      <p className="bg-white p-4 rounded-xl">{deal.description}</p>

      <div className="flex gap-4 justify-center items-center">
        <h3 className="py-3 px-6 rounded-xl text-white font-bold bg-secondary-500">
          السعر: {deal.amount} ريال
        </h3>
        <h3 className="py-3 px-6 rounded-xl text-white font-bold bg-primary-500">
          الربح: {deal.profit} ريال
        </h3>
      </div>
    </li>
  );
}

export default DealsListItem;
