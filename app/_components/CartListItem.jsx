"use client";

import { faPlus, faTrash } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Image from "next/image";
import { useState } from "react";
import Button from "./Button";
import TextArea from "./TextArea";

function CartListItem({ item }) {
  const [quantity, setQuantity] = useState(item.minimumOrderQuantity || 1);
  const [note, setNote] = useState(item.note);
  console.log(item);

  return (
    <li className="bg-white rounded-xl shadow-md p-4 md:p-6 border border-gray-100">
      {/* Product Image */}
      <div
        className="flex flex-col flex-wrap md:flex-row items-center gap-4 md:gap-6 relative"
        aria-label={`عنصر في السلة: ${item.title}`}
      >
        <figure className="relative w-full max-w-[96px] aspect-square flex-shrink-0 overflow-hidden rounded-lg border md:w-28 md:max-w-[112px]">
          <Image
            src={item.images[0].secure_url}
            alt={item.title || "صورة المنتج"}
            fill
            sizes="(max-width: 640px) 96px, (max-width: 1024px) 112px, 112px"
            className="object-cover"
            priority={false}
          />
        </figure>

        <div className="flex-1 w-full">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-2">
            <h3 className="text-lg font-bold text-secondary-800">
              {item.title}
            </h3>
          </div>

          <p className="text-gray-500 text-sm mb-3">{item.desc}</p>

          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <form className="flex gap-2">
              <input
                type="number"
                name="quantity"
                min={item.minimumOrderQuantity}
                max={item.stock ?? 100}
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                className="w-20 py-1 px-3 rounded-lg border-1 border-gray-300 focus:outline-none focus:border-primary-400"
              />
              {quantity !== item.minimumOrderQuantity && (
                <Button
                  size="sm"
                  onClick={(e) => {
                    e.preventDefault();
                  }}
                >
                  إضافة
                  <FontAwesomeIcon icon={faPlus} />
                </Button>
              )}
            </form>

            <div className="font-bold text-primary-500 text-lg whitespace-nowrap">
              {(item.price * quantity).toFixed(2)} ر.س
            </div>
          </div>

          {/* Note TextArea */}
        </div>

        <Button
          type="danger"
          size="custom"
          rounded="full"
          onClick={() => {}}
          classes="py-2 px-4 w-full md:w-fit md:absolute md:top-0 md:left-0 "
        >
          إزالة
          <FontAwesomeIcon icon={faTrash} />
        </Button>
      </div>

      <div className="mt-3">
        <TextArea
          name="note"
          label="ملاحظات للمنتج (اختياري)"
          placeholder="أضف أي ملاحظات خاصة لهذا المنتج..."
          value={note}
          onChange={(e) => setNote(e.target.value)}
          classes="resize-none min-h-[40px]"
        />
      </div>
    </li>
  );
}

export default CartListItem;
