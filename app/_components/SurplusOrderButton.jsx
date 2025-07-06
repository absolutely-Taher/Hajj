"use client";

import { faAdd } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useActionState, useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";
import { createOrderAction } from "../_lib/actions/charityOrder-action";
import AddressPicker from "./AddressPicker";
import Button from "./Button";
import Modal from "./Modal";

function SurplusOrderButton({ surplusID }) {
  const addresses = useSelector((state) => state?.addresses?.addresses);
  const status = useSelector((state) => state?.auth.user?.status);
  const router = useRouter();

  const [formState, formAction, isPending] = useActionState(createOrderAction, {
    error: "",
    message: "",
  });

  const { error, message } = formState;

  const [openModal, setOpenModal] = useState(false);
  const [addressID, setAddressID] = useState("");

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
    formData.append("addressID", addressID);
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
        <Modal.Header>اختر عنوان للتوصيل</Modal.Header>
        <Modal.Body className="p-4">
          {addresses?.length ? (
            <AddressPicker
              addresses={addresses}
              addressID={addressID}
              setAddressID={setAddressID}
            />
          ) : (
            <div className="flex flex-col items-center justify-center gap-3">
              <h2 className="text-xl mb-4 text-center">
                لا يوجد أي عنوان تم إضافته
              </h2>
              <Button size="lg" onClick={onCloseModal}>
                <Link href="/charity/profile/addresses" className="space-x-1">
                  <span>إضافة عنوان</span>
                  <FontAwesomeIcon icon={faAdd} />
                </Link>
              </Button>
            </div>
          )}
        </Modal.Body>
        <Modal.Footer>
          <form action={onSubmit} className="flex gap-2">
            {addressID && <Button disabled={isPending}>تأكيد الطلب</Button>}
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
