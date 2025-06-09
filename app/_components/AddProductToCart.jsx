"use client";

import {
  faCartShopping,
  faMinus,
  faPlus,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useSelector } from "react-redux";
import Button from "./Button";

function AddProductToCart({ productID }) {
  const cart = useSelector((state) => state.productsCart.cart);

  const productInCart = cart.products?.find(
    (prod) => prod.productId === productID
  );

  return (
    <section className="flex justify-start">
      {productInCart?._id ? (
        <div className="flex items-center gap-2 bg-gray-100 rounded-full px-2 py-1 shadow-sm border border-gray-200">
          <button
            type="button"
            className="w-8 h-8 flex items-center justify-center rounded-full bg-primary-100 hover:bg-primary-200 text-primary-600 transition disabled:opacity-50 cursor-pointer"
            disabled={productInCart.quantity <= 1}
            // onClick={...}
            aria-label="إنقاص الكمية"
          >
            <FontAwesomeIcon icon={faMinus} />
          </button>

          <span className="min-w-[2rem] text-center font-bold text-secondary-800 text-lg">
            {productInCart.quantity}
          </span>

          <button
            type="button"
            className="w-8 h-8 flex items-center justify-center rounded-full bg-primary-500 hover:bg-primary-600 text-white transition cursor-pointer"
            // onClick={...}
            aria-label="زيادة الكمية"
          >
            <FontAwesomeIcon icon={faPlus} />
          </button>
        </div>
      ) : (
        <Button
          type="custom"
          classes="w-full flex justify-center items-center gap-2 bg-primary-500 hover:bg-primary-600 text-white font-bold py-2 rounded-full shadow-md transition-colors"
          // onClick={...}
        >
          <FontAwesomeIcon icon={faCartShopping} className="ml-2" />
          <span>أضف المنتج إلى السلة</span>
        </Button>
      )}
    </section>
  );
}

export default AddProductToCart;
