"use client";

import { useRouter } from "next/navigation";
import { useActionState, useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";
import { createOrderAction } from "../_lib/actions/charityOrder-action";
import Button from "./Button";
import Modal from "./Modal";

function SurplusOrderButton({ surplusID }) {
  const status = useSelector((state) => state?.auth?.user?.status);
  const router = useRouter();

  const [formState, formAction, isPending] = useActionState(createOrderAction, {
    error: "",
    message: "",
  });

  const { error, message } = formState;

  const [openModal, setOpenModal] = useState(false);

  function onOpenModal() {
    setOpenModal(true);
  }
  function onCloseModal() {
    setOpenModal(false);
  }

  useEffect(
    function () {
      if (message) {
        toast.success(message);
        onCloseModal();
        router.push("/charity");
      } else if (error) toast.error(error);

      formState.error = "";
      formState.message = "";
    },
    [error, message, formState, router]
  );

  function onSubmit(formData) {
    formData.append("surplusID", surplusID);
    formData.append("status", status);

    formAction(formData);
  }

  return (
    <>
      <Button onClick={onOpenModal} classes="w-full">
        طلب الفائض
      </Button>

      <Modal isOpen={openModal} onClose={onCloseModal}>
        <Modal.Header>تأكيد الطلب</Modal.Header>
        <Modal.Body className="p-4 text-xl font-bold text-center my-6">
          هل أنت متأكد من طلب الفائض
        </Modal.Body>
        <Modal.Footer>
          <form action={onSubmit} className="flex gap-2">
            <Button disabled={isPending}>تأكيد الطلب</Button>
            <Button
              disabled={isPending}
              onClick={onCloseModal}
              buttonType="button"
              type="danger"
            >
              إلغاء
            </Button>
          </form>
        </Modal.Footer>
      </Modal>
    </>
  );
}

export default SurplusOrderButton;
