"use client";

import {
  faBoxesPacking,
  faEdit,
  faTrash,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";
import { useState } from "react";
import { useFormStatus } from "react-dom";
import { deleteProductAction } from "../_lib/actions/products-action";
import AddEditSupplyForm from "./AddEditSupplyForm";
import Button from "./Button";
import ImageSlider from "./ImageSlider";
import Modal from "./Modal";

function SuppliesItem({ supply }) {
  const [openModal, setOpenModal] = useState(false);

  const images = supply.images.map((image) => image.secure_url);

  return (
    <div
      key={supply._id}
      className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100"
    >
      {/* Supply Image */}
      <ImageSlider images={images} />

      {/* Supply Info */}
      <div className="p-4">
        <h3 className="font-bold text-lg text-secondary-800 mb-2">
          {supply.title}
        </h3>

        <p className="text-sm text-gray-600 mb-3 line-clamp-2">{supply.desc}</p>

        {/* Price */}
        <div className="flex items-center gap-2 mb-2">
          {supply.discount > 0 ? (
            <>
              <span className="font-bold text-primary-500 text-lg">
                {supply.appliedPrice.toFixed(2)} ر.س
              </span>
              <span className="text-gray-500 text-sm line-through">
                {supply.price.toFixed(2)} ر.س
              </span>
            </>
          ) : (
            <span className="font-bold text-primary-500 text-lg">
              {supply.price.toFixed(2)} ر.س
            </span>
          )}
          <span className="text-xs text-gray-500">/ وحدة</span>
        </div>

        {/* stock */}
        <div className="text-sm text-gray-600 flex items-center gap-1 mb-2">
          <FontAwesomeIcon icon={faBoxesPacking} className="text-primary-400" />
          <span>متاح: {supply.stock} وحدة</span>
        </div>

        {/* Minimum Order */}
        <div className="text-sm text-gray-600 flex items-center gap-1 mb-4">
          <FontAwesomeIcon icon={faBoxesPacking} className="text-primary-400" />
          <span>الحد الأدنى للطلب: {supply.minimumOrderQuantity} لكل وحدة</span>
        </div>

        {/* Dates */}
        {/* <div className="text-sm text-gray-600 flex items-center gap-1 mb-2">
          <FontAwesomeIcon icon={faCalendarDay} className="text-primary-400" />
          <span className="text-gray-700">
            تاريخ الإضافة: {format(supply.createdAt, "MMM d, yyyy")}
          </span>
        </div>
        <div className="text-sm text-gray-600 flex items-center gap-1 mb-4">
          <FontAwesomeIcon icon={faCalendarDay} className="text-primary-400" />
          <span className="text-gray-700">
            آخر تعديل: {format(supply.updatedAt, "MMM d, yyyy")}
          </span>
        </div> */}

        {/* Action Buttons */}
        <div className="flex justify-between items-center pt-3 border-t border-gray-100">
          <Link href={`/supplier/supplies-list/${supply.slug}`}>
            <Button
              type="custom"
              size="sm"
              classes="bg-primary-50 text-primary-600 hover:bg-primary-100"
            >
              عرض التفاصيل
            </Button>
          </Link>

          <div className="flex gap-2">
            <Button
              type="custom"
              size="sm"
              onClick={() => setOpenModal(true)}
              classes="bg-amber-50 text-amber-600 hover:bg-amber-200 w-6 h-6 flex justify-center items-center rounded-full"
            >
              <FontAwesomeIcon icon={faEdit} />
            </Button>

            <Modal isOpen={openModal} onClose={() => setOpenModal(false)}>
              <Modal.Header>
                <h2 className="text-2xl font-bold text-primary-500 text-center">
                  التعديل علي منتج
                </h2>
              </Modal.Header>
              <Modal.Body>
                <AddEditSupplyForm
                  supply={supply}
                  onSubmit={() => setOpenModal(false)}
                />
              </Modal.Body>
            </Modal>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                deleteProductAction(supply.slug);
              }}
            >
              <DeleteButon />
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

function DeleteButon() {
  const { pending } = useFormStatus();

  return (
    <Button
      type="custom"
      size="sm"
      disabled={pending}
      classes="bg-red-50 text-red-600 hover:bg-red-200 w-6 h-6 flex justify-center items-center rounded-full"
    >
      <FontAwesomeIcon icon={faTrash} />
    </Button>
  );
}

export default SuppliesItem;
