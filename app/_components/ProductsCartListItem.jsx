import { faTrash } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Image from "next/image";
import Link from "next/link";
import { useActionState, useEffect } from "react";
import { toast } from "react-toastify";
import { deleteProductFromKitchenCartAction } from "../_lib/actions/productCart-action";

function ProductsCartListItem({ product, onClick }) {
  return (
    <li
      key={product.id}
      className="hover:bg-gray-100 flex justify-between items-center"
    >
      <Link
        href={`/kitchen/supplies/${product.slug}`}
        className="flex items-center gap-3 p-3"
        onClick={onClick}
      >
        <Image
          src={product.images[0].secure_url || "/default-image.svg"}
          alt={product.title}
          width={48}
          height={48}
          className="rounded border object-cover"
          loading="lazy"
        />

        <div className="flex-1 min-w-0">
          <div className="flex justify-between items-center">
            <span className="font-medium text-gray-800 truncate block">
              {product.title}
            </span>
          </div>
          <div className="text-sm font-bold text-primary-500 mt-1">
            <span>{product.appliedPrice} ر.س</span>
            <span className="text-xs text-gray-500 mr-1 align-bottom">
              {product.quantity || 1}x
            </span>
          </div>
        </div>
      </Link>

      <DeleteProductForm productID={product.productId} />
    </li>
  );
}

function DeleteProductForm({ productID }) {
  const [formState, formAction, isPending] = useActionState(
    deleteProductFromKitchenCartAction,
    {
      id: productID,

      error: "",
      message: "",
    }
  );

  const { message, error } = formState;

  useEffect(
    function () {
      if (message) toast.success(message);
      if (error) toast.error(error);
    },
    [message, error]
  );

  function onAddToCart(formState) {
    formState.append("id", productID);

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

export default ProductsCartListItem;
