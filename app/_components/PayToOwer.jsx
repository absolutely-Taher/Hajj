"use client";

import { faHandHoldingUsd } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useActionState, useEffect } from "react";
import { toast } from "react-toastify";
import { paymentToUserAction } from "../_lib/actions/payment-action";
import Button from "./Button";
import Input from "./Input";
import Spinner from "./Spinner";

function PayToOwer({ userID, userType }) {
  const [formState, formAction, isPending] = useActionState(
    paymentToUserAction,
    { amount: 0, error: {}, message: "" }
  );

  const { error, message, amount } = formState;

  // Show toast and clear messages
  useEffect(() => {
    if (error.message) {
      toast.error(
        typeof error.message === "string" ? error.message : "حدث خطأ ما"
      );
    }
    if (message) {
      toast.success(message);
    }
    formState.error = {};
    formState.message = "";
  }, [error, message, formState]);

  function onSubmit(formData) {
    formData.append("userID", userID);

    formAction(formData);
  }

  return (
    <form
      action={onSubmit}
      className="space-y-2 mt-3"
      aria-label="نموذج دفع القيمة المستحقة للمورد أو مركز الإعاشة"
    >
      <Input
        name="amount"
        type="number"
        label={`أدخل قيمة المال المستحقة ${
          userType === "Supplier" ? "للمورد" : "لمركز الإعاشة"
        }`}
        min={0}
        error={error?.amount?.errors?.[0] ?? ""}
        defaultValue={amount}
        // value={amount}
        // onChange={(e) => amount(e.target.value)}
      />

      <Button className="w-full" disabled={isPending} aria-busy={isPending}>
        {isPending ? (
          <Spinner size="sm" />
        ) : (
          <>
            <FontAwesomeIcon icon={faHandHoldingUsd} />
            دفع الدين
          </>
        )}
      </Button>
    </form>
  );
}

export default PayToOwer;
