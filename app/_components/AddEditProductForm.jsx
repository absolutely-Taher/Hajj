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
  addEditKitchenCartAction,
  deleteProductFromKitchenCartAction,
} from "../_lib/actions/productCart-action";
import Button from "./Button";
import Spinner from "./Spinner";
import TextArea from "./TextArea";

function AddEditProductForm({ product }) {
  const cart = useSelector((state) => state.productsCart.cart);
  const productInCart = cart.products?.find(
    (prod) => prod.productId === product.id
  );

  const [quantity, setQuantity] = useState(
    productInCart?.quantity || product?.minimumOrderQuantity
  );
  const [note, setNote] = useState(productInCart?.note || "");

  const [isDelete, setIsDelete] = useState(false);

  const [formState, formAction, isPending] = useActionState(
    isDelete ? deleteProductFromKitchenCartAction : addEditKitchenCartAction,
    {
      id: product?.id || "",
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
      }
    },
    [message, formState]
  );

  function onAddSubmition(formState) {
    formState.delete("note");
    formState.delete("quantity");

    formState.append("note", note);
    formState.append("quantity", quantity);
    formState.append("id", product.id);
    formState.append("slug", product.slug);

    formAction(formState);
  }

  function onDeleteSubmition(formState) {
    formState.append("id", product.id);
    formState.append("slug", product.slug);

    formAction(formState);

    setIsDelete(false);
    setQuantity(product?.minimumOrderQuantity);
    setNote("");
  }

  return (
    <>
      {productInCart?._id ? (
        <form
          className="flex flex-col gap-2"
          action={isDelete ? onDeleteSubmition : onAddSubmition}
        >
          <div className="flex flex-wrap gap-2">
            <input
              type="number"
              name="quantity"
              min={product.minimumOrderQuantity}
              max={product.stock ?? 100}
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              disabled={isPending}
              className={`w-20 py-1 px-3 rounded-lg border-1 border-gray-300 focus:outline-none ${
                isPending ? "bg-gray-100 cursor-not-allowed" : ""
              } focus:border-primary-400`}
            />
            {(+quantity !== productInCart.quantity ||
              note !== productInCart.note) && (
              <Button size="sm" disabled={isPending}>
                {isPending ? (
                  <Spinner />
                ) : (
                  <>
                    إضافة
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
      )}
    </>
  );
}

export default AddEditProductForm;
