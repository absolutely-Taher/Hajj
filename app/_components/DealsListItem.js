"use client";

import {
  faArrowUpRightFromSquare,
  faHandHoldingDollar,
  faPeopleGroup,
  faTruck,
  faTruckRampBox,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Modal from "./Modal";
import { useState } from "react";
import Button from "./Button";

function DealsListItem({ deal }) {
  const [openDetails, setOpenDetails] = useState(false);

  function onOpenDetails() {
    setOpenDetails(true);
  }
  function onCloseDetails() {
    setOpenDetails(false);
  }

  return (
    <>
      <li
        onClick={onOpenDetails}
        className="flex flex-col relative gap-4 p-4 rounded-xl bg-grey-300 shadow-lg hover:bg-grey-400 cursor-pointer"
      >
        <div className="deal-direction">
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

        <div className="flex justify-between -mt-4 text-[8px] lg:text-[12px]">
          <span className="block lg:w-20 w-12 text-center">
            {deal.from.type === "campaign"
              ? "حملة"
              : deal.from.type === "supplyer"
              ? "مورد"
              : deal.from.type === "food-center"
              ? "شركة إعاشة"
              : "جمعية خيرية"}
          </span>
          <span className="block lg:w-20 w-12 text-center">
            {deal.to.type === "campaign"
              ? "حملة"
              : deal.to.type === "supplyer"
              ? "مورد"
              : deal.to.type === "food-center"
              ? "شركة إعاشة"
              : "جمعية خيرية"}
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

        <div className="rotate-270 absolute left-2 bottom-2 text-sm">
          <FontAwesomeIcon icon={faArrowUpRightFromSquare} />
        </div>
      </li>

      <Modal onClose={onCloseDetails} isOpen={openDetails}>
        <Modal.Header>تفاصيل المعاملة</Modal.Header>

        <Modal.Body className="space-y-4">
          <div>
            <div className="deal-direction">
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

            <div className="flex justify-between text-[8px] lg:text-[12px]">
              <span className="block lg:w-20 w-12 text-center">
                {deal.from.type === "campaign"
                  ? "حملة"
                  : deal.from.type === "supplyer"
                  ? "مورد"
                  : deal.from.type === "food-center"
                  ? "شركة إعاشة"
                  : "جمعية خيرية"}
              </span>
              <span className="block lg:w-20 w-12 text-center">
                {deal.to.type === "campaign"
                  ? "حملة"
                  : deal.to.type === "supplyer"
                  ? "مورد"
                  : deal.to.type === "food-center"
                  ? "شركة إعاشة"
                  : "جمعية خيرية"}
              </span>
            </div>
          </div>

          <p className="text-gray-600 border-r-4 border-primary-300 pr-3">
            {deal.description}
          </p>

          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <div className="font-medium text-gray-800">السعر</div>
              <div className="text-secondary-800 font-bold">
                {deal.amount} ريال
              </div>
            </div>
            <div>
              <div className="font-medium text-gray-800">الربح</div>
              <div className="text-green-700">{deal.profit} ريال</div>
            </div>
          </div>
        </Modal.Body>

        <Modal.Footer>
          <div className="flex justify-end">
            <Button onClick={onCloseDetails}>حسنا</Button>
          </div>
        </Modal.Footer>
      </Modal>
    </>
  );
}

export default DealsListItem;
