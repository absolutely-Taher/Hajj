"use client";

import { faHandHoldingUsd, faXmark } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useActionState, useEffect, useState } from "react";
import { toast } from "react-toastify";
import { paymentToUserAction } from "../_lib/actions/payment-action";
import Button from "./Button";
import Input from "./Input";
import Modal from "./Modal";
import Spinner from "./Spinner";

function PayToOwer({ userID, userType }) {
  const [openModal, setOpenModal] = useState(false);
  const [amount, setAmount] = useState(false);

  const [formState, formAction, isPending] = useActionState(
    paymentToUserAction,
    { error: {}, message: "" }
  );

  const { error, message } = formState;

  // Show toast and clear messages
  useEffect(() => {
    if (error.message) {
      toast.error(
        typeof error.message === "string" ? error.message : "حدث خطأ ما"
      );
    }
    if (message) {
      toast.success(message);
      setOpenModal(false);
    }
    formState.error = {};
    formState.message = "";
  }, [error, message, formState]);

  function onSubmit(formData) {
    if (!Number(amount)) {
      toast.warning("لم يتم إدخال أي قيمة");
      return;
    }

    formData.append("userID", userID);
    formData.append("amount", amount);

    formAction(formData);
  }

  return (
    <div className="space-y-2 mt-3">
      <Input
        name="amount"
        type="number"
        label={`أدخل قيمة المال المستحقة ${
          userType === "Supplier" ? "للمورد" : "لمركز الإعاشة"
        }`}
        min={0}
        error={error?.amount?.errors?.[0] ?? ""}
        // defaultValue={amount}
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />

      <Button
        onClick={() => setOpenModal(true)}
        className="w-full"
        disabled={isPending}
        aria-busy={isPending}
      >
        {isPending ? (
          <Spinner size="sm" />
        ) : (
          <>
            <FontAwesomeIcon icon={faHandHoldingUsd} />
            دفع الدين
          </>
        )}
      </Button>

      <Modal isOpen={openModal} onClose={() => setOpenModal(false)}>
        <Modal.Header>
          <h2 className="text-2xl font-bold text-primary-500 text-center">
            تأكيد الدفع
          </h2>
        </Modal.Header>
        <Modal.Body>
          <p className="w-fit mx-auto p-6 text-2xl text-gray-700">
            هل أنت متأكد من إتمام العملة؟
          </p>
        </Modal.Body>
        <Modal.Footer>
          <form
            aria-label="نموذج دفع القيمة المستحقة للمورد أو مركز الإعاشة"
            action={onSubmit}
            className="flex gap-2"
          >
            <Button disabled={isPending}>
              {isPending ? (
                <Spinner size="sm" />
              ) : (
                <>
                  <FontAwesomeIcon icon={faHandHoldingUsd} />
                  تأكيد
                </>
              )}
            </Button>

            <Button
              buttonType="button"
              onClick={() => setOpenModal(false)}
              disabled={isPending}
              type="danger"
            >
              <FontAwesomeIcon icon={faXmark} className="ml-2" />
              إلغاء
            </Button>
          </form>
        </Modal.Footer>
      </Modal>
    </div>
  );
}

export default PayToOwer;
