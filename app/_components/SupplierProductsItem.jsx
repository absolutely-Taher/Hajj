"use client";

import {
  faBoxesPacking,
  faCalendarDay,
  faCheck,
  faEdit,
  faTrash,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { format } from "date-fns";
import { ar } from "date-fns/locale";
import Link from "next/link";
import { useActionState, useEffect, useState } from "react";
import { toast } from "react-toastify";
import { deleteProductAction } from "../_lib/actions/products-action";
import AddEditSupplyForm from "./AddEditSupplyForm";
import Button from "./Button";
import ImageSlider from "./ImageSlider";
import Modal from "./Modal";

function SupplierProductsItem({ supply }) {
  const [openModal, setOpenModal] = useState(false);

  return (
    <li
      key={supply?._id}
      className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100 flex flex-col"
    >
      {/* Supply Image */}
      <ImageSlider discount={supply?.discount} images={supply?.images} />

      {/* Supply Info */}
      <div className="p-4 grow flex flex-col">
        <h3 className="font-bold text-lg text-secondary-800 mb-2">
          {supply?.title}
        </h3>

        <p className="grow text-sm text-gray-600 mb-3 line-clamp-2">
          {supply?.desc}
        </p>

        {/* Price */}
        <div className="flex items-center gap-2 mb-2">
          {supply?.discount > 0 ? (
            <>
              <span className="font-bold text-primary-500 text-lg">
                {supply?.appliedPrice?.toFixed(2)} ر.س
              </span>
              <span className="text-gray-500 text-sm line-through">
                {supply?.price?.toFixed(2)} ر.س
              </span>
            </>
          ) : (
            <span className="font-bold text-primary-500 text-lg">
              {supply?.price?.toFixed(2)} ر.س
            </span>
          )}
          <span className="text-xs text-gray-500">/ وحدة</span>
        </div>

        {/* stock */}
        <div className="text-sm text-gray-600 flex items-center gap-1 mb-2">
          <FontAwesomeIcon icon={faBoxesPacking} className="text-primary-400" />
          <span>متاح: {supply?.stock} وحدة</span>
        </div>

        {/* Minimum Order */}
        <div className="text-sm text-gray-600 flex items-center gap-1 mb-4">
          <FontAwesomeIcon icon={faBoxesPacking} className="text-primary-400" />
          <span>
            الحد الأدنى للطلب: {supply?.minimumOrderQuantity} لكل وحدة
          </span>
        </div>

        {/* Dates */}
        <div className="flex flex-wrap justify-between">
          <div className="flex items-center gap-1 mb-1">
            <FontAwesomeIcon
              icon={faCalendarDay}
              className="text-primary-400"
            />
            <span className="text-sm text-gray-700">تاريخ الإضافة:</span>
            <span className="text-sm text-gray-700">
              {format(supply?.createdAt || new Date(), "dd MMM, yyyy", {
                locale: ar,
              })}
            </span>
          </div>

          <div className="flex items-center gap-1">
            <FontAwesomeIcon
              icon={faCalendarDay}
              className="text-primary-400"
            />
            <span className="text-sm text-gray-700">تاريخ التعديل:</span>
            <span className="text-sm text-gray-700">
              {format(supply?.updatedAt || new Date(), "dd MMM, yyyy", {
                locale: ar,
              })}
            </span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-between items-center pt-3 border-t border-gray-100">
          <Link href={`/supplier/supplies-list/${supply?.slug}`}>
            <Button
              type="custom"
              size="sm"
              classes="bg-primary-50 text-primary-600 hover:bg-primary-100"
            >
              كيف تظهر لمركز الإعاشة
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
              <Modal.Body className="p-4">
                <AddEditSupplyForm
                  supply={supply}
                  onSubmit={() => setOpenModal(false)}
                />
              </Modal.Body>
            </Modal>

            <DeleteButon productID={supply?.slug} />
          </div>
        </div>
      </div>
    </li>
  );
}

function DeleteButon({ productID }) {
  const [formState, formAction, isPending] = useActionState(
    deleteProductAction,
    {
      error: "",
      message: "",
    }
  );
  const [openModal, setOpenModal] = useState(false);

  const { error, message } = formState;

  function onSubmit(formData) {
    formData.append("productID", productID);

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
            تأكيد حذف المنتج
          </h2>
        </Modal.Header>
        <Modal.Body>
          <p className="w-fit mx-auto p-6 text-2xl text-gray-700">
            هل أنت متأكد من حذف المنتج؟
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

export default SupplierProductsItem;
