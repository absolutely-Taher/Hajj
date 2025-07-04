"use client";

import {
  faCartShopping,
  faPlus,
  faTrash,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useActionState, useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";
import {
  addEditCampaignCartAction,
  deleteMealFromCampaignCartAction,
} from "../_lib/actions/mealCart-action";
import Button from "./Button";
import Spinner from "./Spinner";
import TextArea from "./TextArea";

function AddMealToCart({ meal }) {
  const cart = useSelector((state) => state?.mealsCart?.cart);
  const mealtInCart = cart?.meals?.find((itm) => itm?.mealId === meal?.id);

  const [quantity, setQuantity] = useState(
    mealtInCart?.quantity || meal?.minimumOrderQuantity
  );
  const [note, setNote] = useState(mealtInCart?.note || "");

  const [isDelete, setIsDelete] = useState(false);

  const [formState, formAction, isPending] = useActionState(
    isDelete ? deleteMealFromCampaignCartAction : addEditCampaignCartAction,
    {
      id: meal?.id || "",

      error: {},
      message: "",
    }
  );

  const { message, error } = formState;

  useEffect(
    function () {
      if (message) toast.success(message);
      else if (error?.message) toast.error(message);
    },
    [message, error]
  );

  function onDeleteSubmition(formState) {
    formState.append("id", meal.id);
    formState.append("slug", meal.slug);

    formAction(formState);

    setIsDelete(false);
    setQuantity(meal?.minimumOrderQuantity);
    setNote("");
  }

  return (
    <>
      {mealtInCart?._id ? (
        <div className="flex flex-col gap-2">
          <div className="flex flex-wrap gap-2">
            <input
              type="number"
              name="quantity"
              min={meal.minimumOrderQuantity}
              max={meal.stock ?? 100}
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              disabled={isPending}
              className={`w-20 py-1 px-3 rounded-lg border-1 border-gray-300 focus:outline-none ${
                isPending ? "bg-gray-100 cursor-not-allowed" : ""
              } focus:border-primary-400`}
            />
            {(Number(quantity) !== mealtInCart?.quantity ||
              note !== mealtInCart?.note) && (
              <EditMealButton meal={meal} quantity={quantity} note={note} />
            )}
            <form action={onDeleteSubmition}>
              <Button
                onClick={() => setIsDelete(true)}
                type="danger"
                size="sm"
                classes="h-full"
                disabled={isPending}
              >
                {isPending ? <Spinner /> : <FontAwesomeIcon icon={faTrash} />}
              </Button>
            </form>
          </div>

          <TextArea
            name="note"
            label="ملاحظات للوجبة (اختياري)"
            placeholder="أضف أي ملاحظات خاصة لهذه الوجبة..."
            value={note}
            onChange={(e) => setNote(e.target.value)}
            disabled={isPending}
            classes="resize-none min-h-[100px]"
          />
        </div>
      ) : (
        <AddMealButton meal={meal} />
      )}
    </>
  );
}

function AddMealButton({ meal }) {
  const [formState, formAction, isPending] = useActionState(
    addEditCampaignCartAction,
    {
      quantity: meal?.minimumOrderQuantity,

      error: {},
      message: "",
    }
  );

  const { message, error } = formState;

  useEffect(
    function () {
      if (message) {
        toast.success(message);

        formState.message = "";
      }
      if (error.message) {
        toast.error(error.message);
        formState.error = {};
      }
    },
    [message, error, formState]
  );

  function onAddSubmition(formState) {
    formState.append("quantity", meal?.minimumOrderQuantity);
    formState.append("note", "");
    formState.append("id", meal.id);
    formState.append("slug", meal.slug);

    formAction(formState);
  }

  return (
    <form action={onAddSubmition}>
      <Button
        type="custom"
        disabled={isPending}
        classes={`w-full flex justify-center items-center gap-2 text-white font-bold py-2 rounded-full shadow-md transition-colors ${
          isPending
            ? "bg-gray-500 hover:bg-gray-600"
            : "bg-primary-500 hover:bg-primary-600"
        }`}
      >
        {isPending ? (
          <Spinner />
        ) : (
          <>
            <FontAwesomeIcon icon={faCartShopping} className="ml-2" />
            <span>أضف الوجبة إلى السلة</span>
          </>
        )}
      </Button>
    </form>
  );
}

function EditMealButton({ meal, note, quantity }) {
  const [formState, formAction, isPending] = useActionState(
    addEditCampaignCartAction,
    {
      id: meal?.id || "",

      error: {},
      message: "",
    }
  );

  const { message, error } = formState;

  useEffect(
    function () {
      if (message) toast.success(message);
      else if (error.message) toast.error(error.message);
    },
    [message, error]
  );

  function onEditSubmition(formState) {
    formState.append("note", note);
    formState.append("quantity", quantity);
    formState.append("id", meal.id);
    formState.append("slug", meal.slug);

    formAction(formState);
  }

  return (
    <form action={onEditSubmition}>
      <Button classes="h-full" size="sm" disabled={isPending}>
        {isPending ? (
          <Spinner />
        ) : (
          <>
            تحديث
            <FontAwesomeIcon icon={faPlus} />
          </>
        )}
      </Button>
    </form>
  );
}

export default AddMealToCart;
