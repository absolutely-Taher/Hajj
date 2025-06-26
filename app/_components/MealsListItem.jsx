"use client";

import {
  faBoxes,
  faBuilding,
  faShoppingCart,
  faStar,
  faTrash,
  faUtensils,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Button from "./Button";
import Tag from "./Tag";

import Link from "next/link";
import { useActionState, useEffect } from "react";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";
import {
  addEditCampaignCartAction,
  deleteMealFromCampaignCartAction,
} from "../_lib/actions/mealCart-action";
import ImageSlider from "./ImageSlider";

function MealsList({ meal }) {
  const images = meal.images.map((image) => image.secure_url);

  const cart = useSelector((state) => state.mealsCart.cart);
  const isItemInCart = cart?.meals?.some((item) => item.mealId === meal.id);

  const [formState, formAction, isPending] = useActionState(
    isItemInCart ? deleteMealFromCampaignCartAction : addEditCampaignCartAction,
    {
      id: meal?.id || "",
      note: "",
      quantity: meal.minimumOrderQuantity,

      error: {},
      message: "",
    }
  );

  const { error, message } = formState;

  useEffect(() => {
    if (message && !Object.keys(error).length) {
      toast.success(message);
    } else if (error && Object.keys(error).length) {
      toast.error(
        typeof error.message === "string" ? error.message : "حدث خطأ ما"
      );
    }

    formState.message = "";
    formState.error = {};
  }, [message, error, formState]);

  function onAddToCart(formState) {
    if (!isItemInCart) {
      formState.append("note", "");
      formState.append("quantity", meal.minimumOrderQuantity);
    }

    formState.append("id", meal.id);
    formAction(formState);
  }

  return (
    <li
      className="bg-white rounded-lg overflow-hidden shadow-md transition-transform hover:bg-gray-100 hover:-translate-y-1 hover:shadow-lg flex flex-col"
      role="listitem"
      aria-label={`وجبة: ${meal.title}`}
    >
      <ImageSlider
        images={images}
        showThumbnails={false}
        discount={meal.discount}
        padding="0"
      />

      <div
        href={`/campaign/${meal.slug}`}
        className="p-4 grow flex flex-col relative z-5"
      >
        <Link href={`/campaign/${meal.slug}`}>
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-lg font-semibold" title={meal.title}>
              {meal.title}
            </h3>

            <span className="text-sm flex items-center gap-1 px-1.5 py-1 rounded-full bg-amber-100">
              <FontAwesomeIcon icon={faStar} className="text-amber-400" />
              {meal.kitchenData.rating}
            </span>
          </div>

          {/* Kitchen Name */}
          <div className="flex items-center gap-1 mb-2 text-sm text-gray-600">
            <FontAwesomeIcon icon={faBuilding} className="text-primary-400" />
            <span>{meal.kitchenData.name}</span>
          </div>

          <div className="flex gap-3 text-sm text-gray-600 mb-3">
            <span className="font-bold text-primary-500">
              {meal.appliedPrice} ر.س
            </span>

            {meal.discount > 0 && (
              <span className="line-through text-gray-400">
                {meal.price} ر.س
              </span>
            )}
          </div>

          <p
            className="grow text-gray-600 text-sm mb-3 line-clamp-2"
            title={meal.desc}
          >
            {meal.desc}
          </p>

          {/* Stock and Minimum Order Info */}
          <div className="space-y-2 mb-3 text-sm">
            <div className="flex items-center gap-1 text-gray-600">
              <FontAwesomeIcon icon={faBoxes} className="text-primary-400" />
              <span>المتوفر: {meal.stock} طلب</span>
            </div>

            <div className="flex items-center gap-1 text-gray-600">
              <FontAwesomeIcon icon={faUtensils} className="text-primary-400" />
              <span>
                الحد الأدنى للطلب:{" "}
                {meal.minimumOrderQuantity === 1
                  ? "وجبة واحدة"
                  : meal.minimumOrderQuantity === 2
                  ? "وجبتين"
                  : meal.minimumOrderQuantity > 2 &&
                    meal.minimumOrderQuantity < 11
                  ? `${meal.minimumOrderQuantity} وجبات`
                  : `${meal.minimumOrderQuantity} وجبة`}
              </span>
            </div>
          </div>

          {/* Tags */}
          {meal.tags && meal.tags.length > 0 && (
            <div className="flex flex-wrap gap-1 mb-3">
              {meal.tags.map((tag, index) => (
                <Tag key={index} label={tag} />
              ))}
            </div>
          )}
        </Link>

        <form
          action={onAddToCart}
          className="z-10 flex justify-between items-center p-1 border-t border-gray-100 mt-auto"
        >
          {!isItemInCart ? (
            <Button
              type="custom"
              classes={`text-white w-full flex items-center justify-center gap-2 ${
                !isPending
                  ? "bg-primary-500 hover:bg-green-700"
                  : "bg-gray-500 hover:bg-gray-700"
              }`}
              aria-label={`إضافة ${meal.title} للسلة`}
              disabled={isPending}
            >
              إضافة للسلة
              <FontAwesomeIcon icon={faShoppingCart} />
            </Button>
          ) : (
            <Button
              type="danger"
              classes="w-full"
              disabled={isPending}
              aria-label={`إزالة ${meal.title}من السلة`}
            >
              <FontAwesomeIcon icon={faTrash} />
              إزالة من السلة
            </Button>
          )}
        </form>
      </div>
    </li>
  );
}

export default MealsList;
