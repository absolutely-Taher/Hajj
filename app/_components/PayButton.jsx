"use client";

import { faCreditCard } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useRouter } from "next/navigation";
import { useActionState, useEffect } from "react";
import { toast } from "react-toastify";
import { paymentAction } from "../_lib/actions/payment-action";
import Button from "./Button";

function PayButton({ orderType, orderID }) {
  const router = useRouter();
  const [formState, formAction, isPending] = useActionState(paymentAction, {
    redirectURL: "",

    message: "",
    error: "",
  });

  const { message, error, redirectURL } = formState;

  function onsubmit(formData) {
    formData.append("orderType", orderType);
    formData.append("orderID", orderID);

    formAction(formData);
  }

  useEffect(
    function () {
      if (message) {
        toast.success(message);
        // To open in a new tab
        // window.open(redirectURL, "_blank");

        // To redirect in the same tab
        router.push(redirectURL);
      } else if (error) toast.error(error);

      formState.message = "";
      formState.error = "";
    },
    [message, error, formState, redirectURL, router]
  );

  return (
    <form action={onsubmit}>
      <Button disabled={isPending}>
        ادفع الآن
        <FontAwesomeIcon icon={faCreditCard} />
      </Button>
    </form>
  );
}

export default PayButton;
