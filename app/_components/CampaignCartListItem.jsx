"use client";

import { faPlus, faTrash } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Image from "next/image";
import { useActionState, useEffect, useState } from "react";
import { toast } from "react-toastify";
import {
  addEditCampaignCartAction,
  deleteMealFromCampaignCartAction,
} from "../_lib/actions/mealCart-action";
import Button from "./Button";
import Tag from "./Tag";
import TextArea from "./TextArea";

function CampaignCartListItem({ item }) {
  const [quantity, setQuantity] = useState(item.quantity || 1);
  const [note, setNote] = useState(item.note || "");

  console.log(item);

  return (
    <div
      className="flex flex-col flex-wrap md:flex-row items-center gap-4 md:gap-6 relative"
      aria-label={`عنصر في السلة: ${item.title}`}
    >
      {/* Meal Image */}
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
          <h3 className="text-lg font-bold text-secondary-800">{item.title}</h3>
        </div>

        <p className="text-gray-500 text-sm mb-3">{item.desc}</p>

        {item.tags && item.tags.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-3">
            {item.tags.map((tag, index) => (
              <Tag key={index} label={tag} />
            ))}
          </div>
        )}

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <EditMealForm
            item={item}
            note={note}
            quantity={quantity}
            setQuantity={setQuantity}
          />

          <div className="font-bold text-primary-500 text-lg whitespace-nowrap">
            {(item.price * quantity).toFixed(2)} ر.س
          </div>
        </div>

        {/* Note TextArea */}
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
      </div>

      <DeleteProductForm item={item} />
    </div>
  );
}

function DeleteProductForm({ item }) {
  const [formState, formAction, isPending] = useActionState(
    deleteMealFromCampaignCartAction,
    {
      id: item?.id || "",
      error: {},
      message: "",
    }
  );

  const { message } = formState;

  useEffect(() => {
    if (message) toast.success(message);
  }, [message]);

  function onDeleteSubmition(formState) {
    formState.append("id", item.mealId);
    formAction(formState);
  }

  return (
    <form action={onDeleteSubmition}>
      <Button
        type="danger"
        size="custom"
        rounded="full"
        disabled={isPending}
        onClick={() => {}}
        classes="py-2 px-4 w-full md:w-fit md:absolute md:top-0 md:left-0"
      >
        إزالة
        <FontAwesomeIcon icon={faTrash} />
      </Button>
    </form>
  );
}

function EditMealForm({ item, quantity, setQuantity, note }) {
  const [formState, formAction, isPending] = useActionState(
    addEditCampaignCartAction,
    {
      id: item?.id || "",
      note: note,
      quantity: quantity,
      error: {},
      message: "",
    }
  );

  const { message } = formState;

  function onAddSubmition(formState) {
    formState.delete("note");
    formState.delete("quantity");

    formState.append("note", note);
    formState.append("quantity", quantity);
    formState.append("id", item.mealId);

    formState.append("slug", item.slug);

    formAction(formState);
  }

  useEffect(() => {
    if (message) toast.success(message);
  }, [message]);

  return (
    <form className="flex items-center gap-2" action={onAddSubmition}>
      <label htmlFor="quantity">الكمية:</label>
      <input
        type="number"
        name="quantity"
        id="quantity"
        min={item.minimumOrderQuantity}
        max={item.stock ?? 100}
        value={quantity}
        disabled={isPending}
        onChange={(e) => setQuantity(e.target.value)}
        className={`w-20 py-1 px-3 rounded-lg border-1 border-gray-300 focus:outline-none ${
          isPending ? "bg-gray-100 cursor-not-allowed" : ""
        } focus:border-primary-400`}
      />
      {(quantity !== item.quantity || note !== item.note) && (
        <Button size="sm" disabled={isPending}>
          إضافة
          <FontAwesomeIcon icon={faPlus} />
        </Button>
      )}
    </form>
  );
}

export default CampaignCartListItem;
