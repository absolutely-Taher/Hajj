"use client";

import {
  faBasketShopping,
  faStar,
  faTrash,
  faWarehouse,
  faWeightScale,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";
import { useActionState, useEffect } from "react";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";
import {
  addEditKitchenCartAction,
  deleteProductFromKitchenCartAction,
} from "../_lib/actions/productCart-action";
import Button from "./Button";
import ImageSlider from "./ImageSlider";

function ProductsItem({ product }) {
  const images = product.images.map((image) => image.secure_url);

  const cart = useSelector((state) => state.productsCart.cart);
  const isItemInCart = cart?.products?.some(
    (prod) => prod.productId === product.id
  );

  const [formState, formAction, isPending] = useActionState(
    isItemInCart
      ? deleteProductFromKitchenCartAction
      : addEditKitchenCartAction,
    {
      id: product?.id || "",
      note: "",
      quantity: product.minimumOrderQuantity,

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
    // Only run when message or error changes
  }, [message, error]);

  function onAddToCart(formState) {
    if (!isItemInCart) {
      formState.append("note", "");
      formState.append("quantity", product.minimumOrderQuantity);
    }
    formState.append("id", product.id);
    formAction(formState);
  }

  return (
    <article className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 border border-gray-100">
      {/* product Image */}
      <ImageSlider
        discount={product.discount}
        images={images}
        showThumbnails={false}
      />

      {/* product Info */}
      <Link href={`/kitchen/supplies/${product.slug}`}>
        <div className="p-4 hover:bg-gray-50">
          <div className="flex justify-between items-start mb-2">
            <h3 className="font-bold text-lg text-secondary-800 leading-tight">
              {product.title}
            </h3>
            <div className="flex items-center gap-1 bg-amber-50 text-amber-600 px-2 py-1 rounded-full">
              <FontAwesomeIcon icon={faStar} className="text-xs" />
              <span className="text-xs font-medium">
                {product.supplierData.rating}
              </span>
            </div>
          </div>

          <p className="text-sm text-gray-600 mb-3 line-clamp-2">
            {product.desc}
          </p>

          <div className="flex justify-between items-center flex-wrap mb-3">
            <div className="text-primary-600 font-bold text-lg">
              {product.discount > 0 ? (
                <>
                  <span>{product.appliedPrice.toFixed(2)} ر.س</span>
                  <span className="text-gray-300 text-[12px] line-through">
                    {product.price.toFixed(2)} ر.س
                  </span>
                </>
              ) : (
                <span>{product.price.toFixed(2)} ر.س</span>
              )}
              <span className="text-xs text-gray-500 font-normal mr-1">
                / وحدة
              </span>
            </div>

            <div className="text-sm">
              <span className="text-gray-500">الحد الأدنى: </span>
              <span className="text-secondary-700 font-medium">
                {product.minimumOrderQuantity === 1
                  ? "وحدة واحدة"
                  : product.minimumOrderQuantity === 2
                  ? "وحدتين"
                  : product.minimumOrderQuantity > 2
                  ? `${product.minimumOrderQuantity} وحدات`
                  : `${product.minimumOrderQuantity} وحدة`}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-1 mb-3 text-sm text-gray-600">
            <FontAwesomeIcon icon={faWarehouse} className="text-primary-400" />
            <span>المورد: {product.supplierData.name}</span>
          </div>

          <div className="flex items-center gap-1 mb-4 text-sm text-gray-600">
            <FontAwesomeIcon
              icon={faWeightScale}
              className="text-primary-400"
            />
            <span>المتوفر: {product.stock} وحدة</span>
          </div>
        </div>
      </Link>

      {/* Action Buttons */}
      <form
        action={onAddToCart}
        className="flex justify-between items-center p-1 border-t border-gray-100"
      >
        {!isItemInCart ? (
          <Button
            type="custom"
            size="sm"
            disabled={isPending}
            classes={`bg-primary-50 p-2 w-full ${
              isPending
                ? "bg-gray-50 text-gray-600 hover:bg-gray-200"
                : "bg-primary-50 text-primary-600 hover:bg-primary-200"
            }`}
          >
            <FontAwesomeIcon icon={faBasketShopping} className="ml-1" />
            إضافة للسلة
          </Button>
        ) : (
          <Button
            type="custom"
            size="sm"
            disabled={isPending}
            classes={`p-2 w-full ${
              isPending
                ? "bg-gray-50 text-gray-600 hover:bg-gray-200"
                : "bg-red-50 text-red-600 hover:bg-red-200"
            }`}
          >
            <FontAwesomeIcon icon={faTrash} className="ml-1" />
            حذف من السلة
          </Button>
        )}
      </form>
    </article>
    //
  );
}

export default ProductsItem;
