"use client";

import {
  faCalendarDay,
  faEdit,
  faStar,
  faTrash,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { format } from "date-fns";
import { useState } from "react";
import { useFormStatus } from "react-dom";
import { toast } from "react-toastify";
import { deleteSurplusAction } from "../_lib/actions/surplus-action";
import AddEditSurplusForm from "./AddEditSurplusForm";
import Button from "./Button";
import ImageSlider from "./ImageSlider";
import Modal from "./Modal";

function SurplusMealsListItem({ leftover }) {
  const [openModal, setOpenModal] = useState(false);

  const images = leftover.images.map((image) => image.secure_url);

  return (
    <article className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100">
      {/* Leftover Image */}
      <ImageSlider images={images} />

      {/* Leftover Info */}
      <div className="p-4 space-y-2">
        <div className="flex flex-wrap gap-2 justify-between items-center">
          <h3 className="font-bold text-lg text-secondary-800">
            {leftover.title ?? "Title"}
          </h3>

          <span>
            <FontAwesomeIcon
              icon={faStar}
              className="ml-1 text-sm text-amber-400"
            />
            {leftover.userData.rating}
          </span>
        </div>

        <p className="text-sm text-gray-600 line-clamp-2">
          {leftover.description}
        </p>

        <div className="flex flex-wrap justify-between mb-4">
          <div className="flex items-center gap-1">
            <FontAwesomeIcon
              icon={faCalendarDay}
              className="text-primary-400"
            />
            <span className="text-sm text-gray-700">
              تاريخ الإضافة: {format(leftover.createdAt, "MMM d, yyyy")}
            </span>
          </div>

          <div className="flex items-center gap-1">
            <FontAwesomeIcon
              icon={faCalendarDay}
              className="text-primary-400"
            />
            <span className="text-sm text-gray-700">
              تاريخ التعديل: {format(leftover.updatedAt, "MMM d, yyyy")}
            </span>
          </div>
        </div>

        {leftover.adminNotes && (
          <div className="mb-4">
            <span className="text-xs text-gray-500 mb-1 block">ملاحظات:</span>
            <p className="text-sm text-secondary-800 bg-gray-50 p-2 rounded">
              {leftover.notes}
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
            <Modal.Body>
              <AddEditSurplusForm
                leftover={leftover}
                onSubmit={() => setOpenModal(false)}
              />
            </Modal.Body>
          </Modal>

          <form
            onSubmit={async (e) => {
              e.preventDefault();
              const res = await deleteSurplusAction(leftover.id);

              if (res.message) toast.success(res.message);
              if (res.error) toast.success(res.error);
            }}
          >
            <DeleteButon />
          </form>
        </div>
      </div>
    </article>
  );
}

function DeleteButon() {
  const { pending } = useFormStatus();

  return (
    <Button
      type="custom"
      size="sm"
      disabled={pending}
      classes={
        pending
          ? "bg-gray-50 text-gray-600 hover:bg-gray-100"
          : "bg-red-50 text-red-600 hover:bg-red-100"
      }
    >
      <FontAwesomeIcon icon={faTrash} />
    </Button>
  );
}

export default SurplusMealsListItem;
