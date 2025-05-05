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
      <div className="flex justify-between relative after:content-[''] after:absolute after:top-1/2 after:-translate-y-1/2 after:left-14 lg:after:left-21 after:right-12 lg:after:right-20 after:h-1 lg:after:h-2 after:bg-primary-400 before:content-[''] before:absolute before:top-1/2 before:-translate-y-1/2 before:left-9 lg:before:left-15 before:border-10 lg:before:border-18 before:border-r-primary-400 before:border-transparent ">
        <span className="flex justify-center items-center rounded-full lg:w-20 w-12 lg:h-20 h-12 text-lg bg-primary-400 lg:text-2xl text-white border border-grey-200">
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
        <span className="flex justify-center items-center rounded-full lg:w-20 w-12 lg:h-20 h-12 text-lg bg-primary-400 lg:text-2xl text-white">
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

      <p className="bg-white p-4 rounded-xl text-sm md:text-[16px]">
        {deal.description}
      </p>

      <div className="flex gap-2 flex-wrap md:gap-4 justify-center items-center text-sm md:text-[16px] text-center">
        <h3 className="py-2 px-3 md:py-3 md:px-6 rounded-xl text-white font-bold bg-secondary-500 fleex-1">
          السعر: {deal.amount} ريال
        </h3>
        <h3 className="py-2 px-3 md:py-3 md:px-6 rounded-xl text-white font-bold bg-primary-400 fleex-1">
          الربح: {deal.profit} ريال
        </h3>
      </div>
    </li>
  );
}

export default DealsListItem;
