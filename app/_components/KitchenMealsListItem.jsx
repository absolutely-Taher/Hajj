"use client";

import {
  faCalendarDay,
  faEdit,
  faStar,
  faTrash,
  faUtensils,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { format } from "date-fns";
import Link from "next/link";
import { useState } from "react";
import { useFormStatus } from "react-dom";
import { toast } from "react-toastify";
import { deleteMealAction } from "../_lib/actions/meals-action";
import AddEditMealForm from "./AddEditMealForm";
import Button from "./Button";
import ImageSlider from "./ImageSlider";
import Modal from "./Modal";

function KitchenMealsListItem({ meal }) {
  const [openModal, setOpenModal] = useState(false);

  const images = meal.images.map((image) => image.secure_url);

  return (
    <li className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100">
      {/* Meal Image with carousel */}
      <ImageSlider images={images} discount={meal.discount} />

      {/* Meal Info */}
      <div className="p-4 space-y-3">
        <div className="flex flex-wrap gap-2 justify-between items-center">
          <h3 className="font-bold text-lg text-secondary-800">{meal.title}</h3>

          <span>
            <FontAwesomeIcon
              icon={faStar}
              className="ml-1 text-sm text-amber-400"
            />
            {meal.kitchenData.rating}
          </span>
        </div>

        <p className="text-sm text-gray-600 line-clamp-2">{meal.desc}</p>

        {/* Price and discount */}
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            {meal.discount > 0 ? (
              <>
                <span className="font-bold text-primary-500 text-lg">
                  {meal.appliedPrice.toFixed(2)} ر.س
                </span>

                <span className="text-gray-500 text-sm line-through">
                  {meal.price.toFixed(2)} ر.س
                </span>
              </>
            ) : (
              <span className="font-bold text-primary-500 text-lg">
                {meal.appliedPrice.toFixed(2)} ر.س
              </span>
            )}
          </div>

          <div className="text-sm text-gray-600">متاح: {meal.stock} طلب</div>
        </div>

        {/* Minimum Order */}
        <div className="flex items-center gap-1 mb-1">
          <FontAwesomeIcon icon={faUtensils} className="text-primary-400" />
          <span className="text-sm text-gray-700">أقل كمية للطلب:</span>
          <span className="text-sm text-gray-700">
            {meal.minimumOrderQuantity === 1
              ? "وجبة واحدة"
              : meal.minimumOrderQuantity === 2
              ? "وجبتين"
              : meal.minimumOrderQuantity > 2
              ? `${meal.minimumOrderQuantity} وجبات`
              : `${meal.minimumOrderQuantity} وجبة`}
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
              {format(meal.createdAt, "MMM d, yyyy")}
            </span>
          </div>

          <div className="flex items-center gap-1">
            <FontAwesomeIcon
              icon={faCalendarDay}
              className="text-primary-400"
            />
            <span className="text-sm text-gray-700">تاريخ التعديل:</span>
            <span className="text-sm text-gray-700">
              {format(meal.updatedAt, "MMM d, yyyy")}
            </span>
          </div>
        </div>

        {/* Tags */}
        {meal.tags && (
          <div className="flex flex-wrap gap-1 mb-4">
            {meal.tags.map((tag, index) => (
              <span
                key={index}
                className="px-2 py-0.5 bg-gray-100 text-gray-700 rounded-full text-xs"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex justify-between items-center pt-3 border-t border-gray-100">
          <Link href={`/kitchen/meals-list/${meal.slug}`}>
            <Button
              type="custom"
              size="sm"
              classes="bg-primary-50 text-primary-600 hover:bg-primary-100"
            >
              كيف تظهر للحملة
            </Button>
          </Link>

          <div className="flex gap-2">
            <Button
              type="custom"
              size="sm"
              onClick={() => setOpenModal(true)}
              classes="bg-amber-50 text-amber-600 hover:bg-amber-100"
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
                <AddEditMealForm
                  meal={meal}
                  onSubmit={() => setOpenModal(false)}
                />
              </Modal.Body>
            </Modal>

            <form
              onSubmit={async (e) => {
                e.preventDefault();
                const res = await deleteMealAction(meal.slug);

                if (res.message) toast.success(res.message);
                if (res.error) toast.success(res.error);
              }}
            >
              <DeleteButon />
            </form>
          </div>
        </div>
      </div>
    </li>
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

export default KitchenMealsListItem;
