"use client";

import { faBasketShopping } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Button from "./Button";
import { useState } from "react";

export default function MealOrderBox({ price, max }) {
  const [quantity, setQuantity] = useState(1);

  const handleQuantityChange = (change) => {
    setQuantity((prev) => Math.max(1, prev + change));
  };

  // Total price based on quantity
  const totalPrice = price * quantity;

  return (
    <div className="rounded-lg border border-gray-200 p-4 mb-6">
      <div className="font-medium text-sm text-secondary-800 mb-4">الكمية</div>

      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center">
          <button
            onClick={() => handleQuantityChange(-1)}
            className="h-8 w-8 cursor-pointer bg-gray-100 hover:bg-gray-200 rounded-full flex items-center justify-center"
            disabled={quantity <= 1}
          >
            <span className="text-xl font-medium leading-none pb-0.5">-</span>
          </button>

          <span className="mx-4 font-medium text-lg min-w-8 text-center">
            {quantity}
          </span>

          <button
            onClick={() => handleQuantityChange(1)}
            className="h-8 w-8 cursor-pointer bg-gray-100 hover:bg-gray-200 rounded-full flex items-center justify-center"
            disabled={quantity >= max}
          >
            <span className="text-xl font-medium leading-none pb-0.5">+</span>
          </button>
        </div>
        <div className="font-semibold text-primary-600">
          {totalPrice.toFixed(2)} ر.س
        </div>
      </div>

      <Button type="regular" size="lg" className="w-full">
        <FontAwesomeIcon icon={faBasketShopping} className="ml-2" />
        إضافة إلى السلة
      </Button>
    </div>
  );
}
