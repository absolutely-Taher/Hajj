"use client";

import { faThumbsUp, faTruck } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useActionState, useEffect } from "react";
import { toast } from "react-toastify";
import { updateMealRequestStatusAction } from "../_lib/actions/kitchenRequests-action";
import { updateProductRequestStatusAction } from "../_lib/actions/supplierRequests-action";
import { updateSurplusRequestStatusAction } from "../_lib/actions/surplus-action";
import Button from "./Button";
import Spinner from "./Spinner";

function RequestStatusButton({ status, orderID, orderType }) {
  const [formState, formAction, isPending] = useActionState(
    orderType === "product"
      ? updateProductRequestStatusAction
      : orderType === "surplus"
      ? updateSurplusRequestStatusAction
      : updateMealRequestStatusAction,
    {
      error: "",
      message: "",
    }
  );

  const { message, error } = formState;

  useEffect(
    function () {
      if (message) toast.success(message);
      else if (error) toast.error(error);

      formState.error = "";
      formState.message = "";
    },
    [message, error, formState]
  );

  function onSubmit(formData) {
    formData.append("orderID", orderID);

    formAction(formData);
  }

  return (
    <form action={onSubmit}>
      <Button
        type="custom"
        disabled={isPending}
        classes={`text-white ${
          isPending
            ? "bg-gray-500 hover:bg-gray-600"
            : status === "pending"
            ? "bg-yellow-500 hover:bg-yellow-600"
            : status === "shipped"
            ? "bg-blue-500 hover:bg-blue-600"
            : "bg-emerald-500 hover:bg-emerald-600"
        }`}
      >
        {isPending ? (
          <Spinner />
        ) : status === "pending" ? (
          <>
            <FontAwesomeIcon icon={faThumbsUp} className="ml-2" />
            {orderType !== "surplus" ? (
              <span>جاهز للتوصيل</span>
            ) : (
              <span>تأكيد التسليم</span>
            )}
          </>
        ) : (
          <>
            <FontAwesomeIcon icon={faTruck} className="ml-2" />
            <span>تأكيد التسليم</span>{" "}
          </>
        )}
      </Button>
    </form>
  );
}

export default RequestStatusButton;
