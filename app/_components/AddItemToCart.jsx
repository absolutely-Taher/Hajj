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
import {
  addEditKitchenCartAction,
  deleteProductFromKitchenCartAction,
} from "../_lib/actions/productCart-action";
import Button from "./Button";
import Spinner from "./Spinner";
import TextArea from "./TextArea";

function AddItemToCart({ item, role }) {
  const cart = useSelector(
    (state) => state[role === "kitchen" ? "productsCart" : "mealsCart"].cart
  );
  const itemtInCart = cart[role === "kitchen" ? "products" : "meals"]?.find(
    (itm) => itm[role === "kitchen" ? "productId" : "mealId"] === item.id
  );

  const [quantity, setQuantity] = useState(
    itemtInCart?.quantity || item?.minimumOrderQuantity
  );
  const [note, setNote] = useState(itemtInCart?.note || "");

  const [isDelete, setIsDelete] = useState(false);

  const [formState, formAction, isPending] = useActionState(
    role === "kitchen"
      ? isDelete
        ? deleteProductFromKitchenCartAction
        : addEditKitchenCartAction
      : isDelete
      ? deleteMealFromCampaignCartAction
      : addEditCampaignCartAction,
    {
      id: item?.id || "",
      note: note,
      quantity: quantity,

      error: {},
      message: "",
    }
  );

  const { message } = formState;

  useEffect(
    function () {
      if (message) {
        toast.success(message);

        formState.message = "";
        setIsDelete((pre) => !pre);
      }
    },
    [message, formState]
  );

  function onAddSubmition(formState) {
    formState.delete("note");
    formState.delete("quantity");

    formState.append("note", note);
    formState.append("quantity", quantity);
    formState.append("id", item.id);
    formState.append("slug", item.slug);

    formAction(formState);
  }

  function onDeleteSubmition(formState) {
    formState.append("id", item.id);
    formState.append("slug", item.slug);

    formAction(formState);

    setIsDelete(false);
    setQuantity(item?.minimumOrderQuantity);
    setNote("");
  }

  return (
    <>
      {itemtInCart?._id ? (
        <form
          className="flex flex-col gap-2"
          action={isDelete ? onDeleteSubmition : onAddSubmition}
        >
          <div className="flex flex-wrap gap-2">
            <input
              type="number"
              name="quantity"
              min={item.minimumOrderQuantity}
              max={item.stock ?? 100}
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              disabled={isPending}
              className={`w-20 py-1 px-3 rounded-lg border-1 border-gray-300 focus:outline-none ${
                isPending ? "bg-gray-100 cursor-not-allowed" : ""
              } focus:border-primary-400`}
            />
            {(+quantity !== itemtInCart.quantity ||
              note !== itemtInCart.note) && (
              <Button size="sm" disabled={isPending}>
                {isPending ? (
                  <Spinner />
                ) : (
                  <>
                    تحديث
                    <FontAwesomeIcon icon={faPlus} />
                  </>
                )}
              </Button>
            )}
            <Button
              onClick={() => setIsDelete(true)}
              type="danger"
              size="sm"
              disabled={isPending}
            >
              {isPending ? <Spinner /> : <FontAwesomeIcon icon={faTrash} />}
            </Button>
          </div>

          <TextArea
            name="note"
            label="ملاحظات للمنتج (اختياري)"
            placeholder="أضف أي ملاحظات خاصة لهذا المنتج..."
            value={note}
            onChange={(e) => setNote(e.target.value)}
            disabled={isPending}
            classes="resize-none min-h-[100px]"
          />
        </form>
      ) : (
        <AddItemButton item={item} role={role} />
      )}
    </>
  );
}

function AddItemButton({ item, role }) {
  const [formState, formAction, isPending] = useActionState(
    role === "kitchen" ? addEditKitchenCartAction : addEditCampaignCartAction,
    {
      quantity: item?.minimumOrderQuantity,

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
    formState.append("quantity", item?.minimumOrderQuantity);
    formState.append("note", "");
    formState.append("id", item.id);
    formState.append("slug", item.slug);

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
            <span>أضف المنتج إلى السلة</span>
          </>
        )}
      </Button>
    </form>
  );
}

export default AddItemToCart;
