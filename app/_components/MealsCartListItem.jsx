import { faTrash } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Image from "next/image";
import Link from "next/link";
import { useActionState, useEffect } from "react";
import { toast } from "react-toastify";
import { deleteMealFromCampaignCartAction } from "../_lib/actions/mealCart-action";

function MealsCartListItem({ item, meal, onClick }) {
  return (
    <li className="flex justify-between items-center p-3 hover:bg-gray-50 transition-colors">
      <Link
        href={`/campaign/${meal.slug}`}
        className="hover:bg-gray-100 flex items-center gap-3 flex-1"
        onClick={onClick}
      >
        <Image
          src={meal.images[0].secure_url || "/default-image.svg"}
          alt={meal.title}
          width={48}
          height={48}
          className="rounded border object-cover"
          loading="lazy"
        />

        <div className="flex-1 min-w-0">
          <div className="flex justify-between items-center">
            <span className="font-medium text-gray-800 truncate block">
              {meal.title}
            </span>
          </div>
          <div className="text-sm font-bold text-primary-500 mt-1">
            <span>{meal.appliedPrice} ر.س</span>
            <span className="text-xs text-gray-500 mr-1 align-bottom">
              {item.quantity || 1}x
            </span>
          </div>
        </div>
      </Link>

      <DeleteMealForm mealID={meal.id} />
    </li>
  );
}

function DeleteMealForm({ mealID }) {
  const [formState, formAction, isPending] = useActionState(
    deleteMealFromCampaignCartAction,
    {
      id: mealID,
      error: {},
      message: "",
    }
  );

  const { message } = formState;

  useEffect(
    function () {
      if (message) toast.success(message);
    },
    [message]
  );

  function onAddToCart(formState) {
    formState.append("id", mealID);
    formAction(formState);
  }

  return (
    <form action={onAddToCart}>
      <button
        disabled={isPending}
        className={`text-gray-400 ml-3 w-8 h-8 rounded-full ${
          isPending
            ? "hover:bg-gray-500/20 hover:text-gray-500 cursor-not-allowed"
            : "hover:bg-red-500/20 hover:text-red-500 cursor-pointer"
        }`}
        title="إزالة من السلة"
        aria-label="إزالة من السلة"
      >
        <FontAwesomeIcon icon={faTrash} />
      </button>
    </form>
  );
}

export default MealsCartListItem;
