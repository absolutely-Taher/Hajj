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
import Link from "next/link";

function DealsListItem({ deal }) {
  const [openDetails, setOpenDetails] = useState(false);

  function onOpenDetails() {
    setOpenDetails(true);
  }
  function onCloseDetails() {
    setOpenDetails(false);
  }

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 max-w-md border border-gray-100">
      {/* Header with Circles and Arrow */}
      <div className="deal-direction">
        <div className="flex flex-col items-center z-10">
          <span className="flex justify-center items-center rounded-full w-12 lg:w-20 lg:h-20 h-12 text-lg shadow-md mb-2 bg-green-100 lg:text-2xl text-primary-400 border border-grey-200">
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

          <p className="text-xs font-medium text-gray-700">فهد العتيبي</p>
          <p className="text-xs text-gray-500">شركة إعاشة</p>
        </div>

        <div className="flex flex-col items-center z-10">
          <span className="flex justify-center items-center rounded-full w-12 lg:w-20 lg:h-20 h-12 text-lg shadow-md mb-2 bg-green-100 lg:text-2xl text-primary-400">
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

          <p className="text-xs font-medium text-gray-700">فهد العتيبي</p>
          <p className="text-xs text-gray-500">شركة إعاشة</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="mb-6 mt-3">
        <h2 className="text-xl font-bold text-gray-800 mb-5 border-b border-gray-200 pb-1">
          عن المعاملة
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-5">
          <div>
            <p className="text-gray-500 text-xs uppercase tracking-wider mb-1">
              المبلغ
            </p>
            <p className="font-bold text-gray-800 text-lg">$2.5M</p>
          </div>
          <div>
            <p className="text-gray-500 text-xs uppercase tracking-wider mb-1">
              التاريخ
            </p>
            <p className="font-bold text-gray-800">March 15, 2025</p>
          </div>
          <div>
            <p className="text-gray-500 text-xs uppercase tracking-wider mb-1">
              الربح
            </p>
            <p className="font-bold text-gray-800">
              $175K{" "}
              <span className="text-sm font-normal text-gray-500">(15%)</span>
            </p>
          </div>
        </div>

        <div className="mb-5 bg-gray-50 p-4 rounded-lg">
          <h3 className="text-gray-500 text-xs uppercase tracking-wider mb-2">
            الوصف
          </h3>
          <p className="space-y-1 text-gray-800">
            وصف العرض اللي نزلتو شركة الإعاشة
          </p>
        </div>
      </div>

      {/* Footer */}
      <div className="text-xs text-gray-500 text-right border-t border-gray-100 pt-3 flex justify-between items-center">
        <span>Last updated: April 28, 2025</span>
        <Link href={`/admin/bills/${deal.id}`}>
          <Button>عرض التفاصيل</Button>
        </Link>
      </div>
    </div>
  );

  // return (
  //   <>
  //     <li
  //       onClick={onOpenDetails}
  //       className="flex flex-col relative gap-4 p-4 rounded-xl bg-grey-300 shadow-lg hover:bg-grey-400 cursor-pointer"
  //     >
  //       <div className="deal-direction">
  //         <span className="flex justify-center items-center rounded-full lg:w-20 w-12 lg:h-20 h-12 text-lg bg-primary-400 lg:text-2xl text-white border border-grey-200">
  //           {deal.from.type === "campaign" ? (
  //             <FontAwesomeIcon icon={faPeopleGroup} />
  //           ) : deal.from.type === "supplyer" ? (
  //             <FontAwesomeIcon icon={faTruck} />
  //           ) : deal.from.type === "food-center" ? (
  //             <FontAwesomeIcon icon={faTruckRampBox} />
  //           ) : (
  //             <FontAwesomeIcon icon={faHandHoldingDollar} />
  //           )}
  //         </span>
  //         <span className="flex justify-center items-center rounded-full lg:w-20 w-12 lg:h-20 h-12 text-lg bg-primary-400 lg:text-2xl text-white">
  //           {deal.to.type === "campaign" ? (
  //             <FontAwesomeIcon icon={faPeopleGroup} />
  //           ) : deal.to.type === "supplyer" ? (
  //             <FontAwesomeIcon icon={faTruck} />
  //           ) : deal.to.type === "food-center" ? (
  //             <FontAwesomeIcon icon={faTruckRampBox} />
  //           ) : (
  //             <FontAwesomeIcon icon={faHandHoldingDollar} />
  //           )}
  //         </span>
  //       </div>

  //       <div className="flex justify-between -mt-4 text-[8px] lg:text-[12px]">
  //         <span className="block lg:w-20 w-12 text-center">
  //           {deal.from.type === "campaign"
  //             ? "حملة"
  //             : deal.from.type === "supplyer"
  //             ? "مورد"
  //             : deal.from.type === "food-center"
  //             ? "شركة إعاشة"
  //             : "جمعية خيرية"}
  //         </span>
  //         <span className="block lg:w-20 w-12 text-center">
  //           {deal.to.type === "campaign"
  //             ? "حملة"
  //             : deal.to.type === "supplyer"
  //             ? "مورد"
  //             : deal.to.type === "food-center"
  //             ? "شركة إعاشة"
  //             : "جمعية خيرية"}
  //         </span>
  //       </div>

  //       <p className="bg-white p-4 rounded-xl text-sm md:text-[16px]">
  //         {deal.description}
  //       </p>

  //       <div className="flex gap-2 flex-wrap md:gap-4 justify-center items-center text-sm md:text-[16px] text-center">
  //         <h3 className="py-2 px-3 md:py-3 md:px-6 rounded-xl text-white font-bold bg-secondary-500 fleex-1">
  //           السعر: {deal.amount} ريال
  //         </h3>
  //         <h3 className="py-2 px-3 md:py-3 md:px-6 rounded-xl text-white font-bold bg-primary-400 fleex-1">
  //           الربح: {deal.profit} ريال
  //         </h3>
  //       </div>

  //       <div className="rotate-270 absolute left-2 bottom-2 text-sm">
  //         <FontAwesomeIcon icon={faArrowUpRightFromSquare} />
  //       </div>
  //     </li>

  //     <Modal onClose={onCloseDetails} isOpen={openDetails}>
  //       <Modal.Header>تفاصيل المعاملة</Modal.Header>

  //       <Modal.Body className="space-y-4">
  //         <div>
  //           <div className="deal-direction">
  //             <span className="flex justify-center items-center rounded-full lg:w-20 w-12 lg:h-20 h-12 text-lg bg-primary-400 lg:text-2xl text-white border border-grey-200">
  //               {deal.from.type === "campaign" ? (
  //                 <FontAwesomeIcon icon={faPeopleGroup} />
  //               ) : deal.from.type === "supplyer" ? (
  //                 <FontAwesomeIcon icon={faTruck} />
  //               ) : deal.from.type === "food-center" ? (
  //                 <FontAwesomeIcon icon={faTruckRampBox} />
  //               ) : (
  //                 <FontAwesomeIcon icon={faHandHoldingDollar} />
  //               )}
  //             </span>
  //             <span className="flex justify-center items-center rounded-full lg:w-20 w-12 lg:h-20 h-12 text-lg bg-primary-400 lg:text-2xl text-white">
  //               {deal.to.type === "campaign" ? (
  //                 <FontAwesomeIcon icon={faPeopleGroup} />
  //               ) : deal.to.type === "supplyer" ? (
  //                 <FontAwesomeIcon icon={faTruck} />
  //               ) : deal.to.type === "food-center" ? (
  //                 <FontAwesomeIcon icon={faTruckRampBox} />
  //               ) : (
  //                 <FontAwesomeIcon icon={faHandHoldingDollar} />
  //               )}
  //             </span>
  //           </div>

  //           <div className="flex justify-between text-[8px] lg:text-[12px]">
  //             <span className="block lg:w-20 w-12 text-center">
  //               {deal.from.type === "campaign"
  //                 ? "حملة"
  //                 : deal.from.type === "supplyer"
  //                 ? "مورد"
  //                 : deal.from.type === "food-center"
  //                 ? "شركة إعاشة"
  //                 : "جمعية خيرية"}
  //             </span>
  //             <span className="block lg:w-20 w-12 text-center">
  //               {deal.to.type === "campaign"
  //                 ? "حملة"
  //                 : deal.to.type === "supplyer"
  //                 ? "مورد"
  //                 : deal.to.type === "food-center"
  //                 ? "شركة إعاشة"
  //                 : "جمعية خيرية"}
  //             </span>
  //           </div>
  //         </div>

  //         <p className="text-gray-600 border-r-4 border-primary-300 pr-3">
  //           {deal.description}
  //         </p>

  //         <div className="grid grid-cols-2 gap-4 text-sm">
  //           <div>
  //             <div className="font-medium text-gray-800">السعر</div>
  //             <div className="text-secondary-800 font-bold">
  //               {deal.amount} ريال
  //             </div>
  //           </div>
  //           <div>
  //             <div className="font-medium text-gray-800">الربح</div>
  //             <div className="text-green-700">{deal.profit} ريال</div>
  //           </div>
  //         </div>
  //       </Modal.Body>

  //       <Modal.Footer>
  //         <div className="flex justify-end">
  //           <Button onClick={onCloseDetails}>حسنا</Button>
  //         </div>
  //       </Modal.Footer>
  //     </Modal>
  //   </>
  // );
}

export default DealsListItem;

// Header with Circles and Arrow
//       <div className="flex items-center justify-between mb-8 px-4 relative">
//         {/* Left Circle and Label */}
//         <div className="flex flex-col items-center z-10">
//           <div className="flex items-center justify-center w-10 h-10 rounded-full bg-green-100 text-green-600 font-semibold text-sm shadow-md mb-2">
//             A
//           </div>
//           <p className="text-xs font-medium text-gray-700">فهد العتيبي</p>
//           <p className="text-xs text-gray-500">شركة إعاشة</p>
//         </div>

//         {/* Arrow Line - Now a single SVG */}
//         <div className="absolute left-0 right-0 top-5 px-5">
//           <svg width="100%" height="8" xmlns="http://www.w3.org/2000/svg">
//             <line
//               x1="0"
//               y1="4"
//               x2="97%"
//               y2="4"
//               stroke="#22c55e"
//               strokeWidth="2"
//             />
//             <polygon points="97%,4 92%,1 92%,7" fill="#22c55e" />
//           </svg>
//         </div>

//         {/* Right Circle and Label */}
//         <div className="flex flex-col items-center z-10">
//           <div className="flex items-center justify-center w-10 h-10 rounded-full bg-green-100 text-green-600 font-semibold text-sm shadow-md mb-2">
//             B
//           </div>
//           <p className="text-xs font-medium text-gray-700">محمد العتيبي</p>
//           <p className="text-xs text-gray-500">حملة</p>
//         </div>
//       </div>
