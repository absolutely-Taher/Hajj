"use client";

import { useActionState, useEffect, useState } from "react";
import { toast } from "react-toastify";
import { addNoteAction } from "../_lib/actions/admin-action";
import Button from "./Button";
import Modal from "./Modal";
import TextArea from "./TextArea";

function AdminNote({ itemID, itemType, currentNote }) {
  const [openModal, setOpenModal] = useState(false);
  const [formState, formAction, isPending] = useActionState(addNoteAction, {
    note: "",

    error: "",
    message: "",
  });

  const { message, error, note } = formState;

  function onOpenModal() {
    setOpenModal(true);
  }
  function onCloseModal() {
    setOpenModal(false);
  }

  function onSubmit(formData) {
    formData.append("itemID", itemID);
    formData.append("itemType", itemType);

    formAction(formData);
  }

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

  return (
    <section className="mt-6">
      <div className="flex items-center gap-4 mb-2">
        <h2 className="text-lg font-bold text-gray-800">ملاحظات الإدارة</h2>
        <Button onClick={onOpenModal}>إضافة ملاحظة</Button>
      </div>
      {currentNote ? (
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 text-gray-700 whitespace-pre-line">
          {currentNote}
        </div>
      ) : (
        <div className="text-gray-400">لا توجد ملاحظات بعد.</div>
      )}

      {/* Modal for adding note */}
      <Modal isOpen={openModal} onClose={onCloseModal} size="md">
        <Modal.Header>إضافة ملاحظة إدارية</Modal.Header>
        <form action={onSubmit}>
          <Modal.Body className="p-4">
            <TextArea
              label="الملاحظة"
              name="note"
              error={error?.note?.errors?.[0] ?? ""}
              defaultValue={note}
              placeholder="أضف ملاحظة حول هذا العنصر..."
              classes="min-h-[120px]"
            />
          </Modal.Body>
          <Modal.Footer>
            <Button disabled={isPending}>تأكيد</Button>
          </Modal.Footer>
        </form>
      </Modal>
    </section>
  );
}

export default AdminNote;
