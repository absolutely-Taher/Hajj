"use client";

import { faCheck, faTimes } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useActionState, useEffect, useState } from "react";
import { toast } from "react-toastify";
import { io } from "socket.io-client";
import {
  approveUserRequestsAction,
  rejectUserRequestsAction,
} from "../_lib/actions/admin-action";
import Button from "./Button";
import Modal from "./Modal";
import Spinner from "./Spinner";
import TextArea from "./TextArea";

function UpdateUserRequestButton({ requestID, status }) {
  if (status !== "pending") return null;

  return (
    <div className="flex gap-2">
      <ApproveButton requestID={requestID} />

      <RejectButton requestID={requestID} />
    </div>
  );
}

function ApproveButton({ requestID }) {
  const [formState, formAction, isPending] = useActionState(
    approveUserRequestsAction,
    {
      error: "",
      message: "",
    }
  );

  const { message, error } = formState;

  const sendNotification = (message) => {
    const socket = io("http://localhost:3000");
    socket.emit("profileRequest");
    toast("Notification Sent");
  };

  useEffect(
    function () {
      if (message) {
        toast.success(message);
        // sendNotification();
      } else if (error) toast.error(error);

      formState.error = "";
      formState.message = "";
    },
    [formState, message, error]
  );

  function onSubmit(formData) {
    formData.append("requestID", requestID);

    formAction(formData);
  }

  return (
    <form action={onSubmit}>
      <Button disabled={isPending}>
        <FontAwesomeIcon icon={faCheck} className="ml-2" />
        {isPending ? (
          <Spinner />
        ) : (
          <>
            <span>موافقة</span>
          </>
        )}
      </Button>
    </form>
  );
}

function RejectButton({ requestID }) {
  const [openModal, setOpenModal] = useState(false);

  const [formState, formAction, isPending] = useActionState(
    rejectUserRequestsAction,
    {
      rejectionReason: "",

      error: "",
      message: "",
    }
  );

  const { message, error, rejectionReason } = formState;

  useEffect(
    function () {
      if (message) {
        toast.success(message);
        onCloseModal();
      } else if (error) toast.error(error);

      formState.error = "";
      formState.message = "";
    },
    [message, error, formState]
  );

  function onOpenModal() {
    setOpenModal(true);
  }
  function onCloseModal() {
    setOpenModal(false);
  }

  function onSubmit(formData) {
    formData.append("requestID", requestID);

    formAction(formData);
  }

  return (
    <>
      <Button onClick={onOpenModal} type="danger" disabled={isPending}>
        <FontAwesomeIcon icon={faTimes} className="ml-2" />
        <span>رفض</span>
      </Button>

      <Modal isOpen={openModal} onClose={onCloseModal}>
        <Modal.Header>سبب الرفض</Modal.Header>
        <form action={onSubmit}>
          <Modal.Body>
            <TextArea
              name="rejectionReason"
              disabled={isPending}
              error={error?.rejectionReason?.errors?.[0] ?? ""}
              placeholder="سبب الرفض"
              defaultValue={rejectionReason}
            ></TextArea>
          </Modal.Body>
          <Modal.Footer>
            <Button type="danger" disabled={isPending}>
              {isPending ? (
                <Spinner />
              ) : (
                <>
                  <FontAwesomeIcon icon={faTimes} className="ml-2" />
                  <span>تأكيد</span>
                </>
              )}
            </Button>
          </Modal.Footer>
        </form>
      </Modal>
    </>
  );
}

export default UpdateUserRequestButton;
