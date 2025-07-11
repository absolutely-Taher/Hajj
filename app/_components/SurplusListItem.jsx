"use client";

import {
  faCalendarDay,
  faCheck,
  faEdit,
  faTrash,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { format } from "date-fns";
import { ar } from "date-fns/locale";
import { useActionState, useEffect, useState } from "react";
import { toast } from "react-toastify";
import { deleteSurplusAction } from "../_lib/actions/surplus-action";
import AddEditSurplusForm from "./AddEditSurplusForm";
import Button from "./Button";
import ImageSlider from "./ImageSlider";
import Modal from "./Modal";

function SurplusListItem({ leftover }) {
  const [openModal, setOpenModal] = useState(false);

  return (
    <article className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100">
      {/* Leftover Image */}
      <ImageSlider images={leftover?.images} />

      {/* Leftover Info */}
      <div className="p-4 space-y-2">
        <h3 className="font-bold text-lg text-secondary-800">
          {leftover?.title ?? "-"}
        </h3>

        <p className="text-sm text-gray-600 line-clamp-2">
          {leftover?.description || "-"}
        </p>

        <p className="text-sm text-gray-600 line-clamp-2">
          عنوانك: {leftover?.userData?.address || "-"}
        </p>

        <div className="flex flex-wrap justify-between mb-4">
          <div className="flex items-center gap-1">
            <FontAwesomeIcon
              icon={faCalendarDay}
              className="text-primary-400"
            />
            <span className="text-sm text-gray-700">
              تاريخ الإضافة:{" "}
              {format(leftover?.createdAt || new Date(), "dd MMM, yyyy", {
                locale: ar,
              })}
            </span>
          </div>

          <div className="flex items-center gap-1">
            <FontAwesomeIcon
              icon={faCalendarDay}
              className="text-primary-400"
            />
            <span className="text-sm text-gray-700">
              تاريخ التعديل:{" "}
              {format(leftover?.updatedAt || new Date(), "dd MMM, yyyy", {
                locale: ar,
              })}
            </span>
          </div>
        </div>

        {leftover?.adminNotes && (
          <div className="mb-4">
            <span className="text-xs text-gray-500 mb-1 block">ملاحظات:</span>
            <p className="text-sm text-secondary-800 bg-gray-50 p-2 rounded">
              {leftover?.notes}
            </p>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex items-center justify-end gap-3 pt-3 border-t border-gray-100">
          <Button
            type="custom"
            size="sm"
            onClick={() => setOpenModal(true)}
            classes="bg-amber-50 text-amber-600 hover:bg-amber-100"
          >
            <FontAwesomeIcon icon={faEdit} />
          </Button>

          <Modal
            size="sm"
            isOpen={openModal}
            onClose={() => setOpenModal(false)}
          >
            <Modal.Header>
              <h2 className="text-2xl font-bold text-primary-500 text-center">
                التعديل علي منتج
              </h2>
            </Modal.Header>
            <Modal.Body className="p-4">
              <AddEditSurplusForm
                leftover={leftover}
                onSubmit={() => setOpenModal(false)}
              />
            </Modal.Body>
          </Modal>

          <DeleteButon surplusID={leftover?.id} />
        </div>
      </div>
    </article>
  );
}

function DeleteButon({ surplusID }) {
  const [formState, formAction, isPending] = useActionState(
    deleteSurplusAction,
    {
      error: "",
      message: "",
    }
  );
  const [openModal, setOpenModal] = useState(false);

  const { error, message } = formState;

  function onSubmit(formData) {
    formData.append("surplusID", surplusID);

    formAction(formData);
  }

  useEffect(() => {
    if (message) {
      toast.success(message);
      setOpenModal(false);
    } else if (error) toast.error(error);
  }, [message, error]);

  return (
    <>
      <Button
        type="custom"
        onClick={() => setOpenModal(true)}
        size="sm"
        disabled={isPending}
        classes={
          isPending
            ? "bg-gray-50 text-gray-600 hover:bg-gray-100"
            : "bg-red-50 text-red-600 hover:bg-red-100"
        }
      >
        <FontAwesomeIcon icon={faTrash} />
      </Button>

      <Modal isOpen={openModal} onClose={() => setOpenModal(false)}>
        <Modal.Header>
          <h2 className="text-2xl font-bold text-primary-500 text-center">
            تأكيد حذف الفائض
          </h2>
        </Modal.Header>
        <Modal.Body>
          <p className="w-fit mx-auto p-6 text-2xl text-gray-700">
            هل أنت متأكد من حذف الفائض؟
          </p>
        </Modal.Body>
        <Modal.Footer>
          <form action={onSubmit} className="flex gap-2">
            <Button disabled={isPending}>
              <FontAwesomeIcon icon={faCheck} className="ml-2" />
              تأكيد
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
    </>
  );
}

export default SurplusListItem;
