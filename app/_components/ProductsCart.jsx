"use client";

import {
  faChevronLeft,
  faShoppingCart,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useSelector } from "react-redux";
import Button from "./Button";
import ProductsCartList from "./ProductsCartList";
// import { removeFromCart } from "../_lib/_store/slices/cartSlice"; // Uncomment if you have this action

function ProductsCart() {
  const [open, setOpen] = useState(false);
  const cart = useSelector((state) => state.productsCart.cart);

  const cartMenuRef = useRef(null);

  const products = cart?.products ?? [];
  const productsData = cart?.productsData ?? [];

  const toggleOpen = () => setOpen((prev) => !prev);
  const closeCart = () => setOpen(false);

  // Close menu when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (cartMenuRef.current && !cartMenuRef.current.contains(event.target)) {
        closeCart();
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="relative" ref={cartMenuRef}>
      <button
        aria-label="سلة المشتريات"
        onClick={toggleOpen}
        className={`w-9 h-9 flex justify-center items-center ${
          open ? "bg-primary-500" : "bg-gray-100 hover:bg-gray-200"
        } ${
          products.length > 0 ? "text-primary-500" : "text-gray-600"
        } rounded-full cursor-pointer transition-all duration-300 relative`}
      >
        <FontAwesomeIcon
          icon={faShoppingCart}
          className={open ? "text-white" : ""}
        />
        {products.length > 0 && (
          <span className="absolute -top-1 -right-1 w-5 h-5 flex items-center justify-center bg-red-500 text-white text-xs font-bold rounded-full">
            {products.length > 9 ? "9+" : products.length}
          </span>
        )}
      </button>

      {open && (
        <aside className="absolute left-0 mt-2 w-96 max-w-xs bg-white rounded-lg shadow-lg z-50 overflow-hidden animate-fadeIn">
          <header className="flex items-center justify-between p-3 border-b">
            <h3 className="font-semibold text-gray-700">سلة المشتريات</h3>
            {products.length > 0 ? (
              <Button size="sm" onClick={closeCart}>
                <Link href="/kitchen/cart" onClick={closeCart}>
                  <span className="ml-1">عرض السلة</span>
                  <FontAwesomeIcon icon={faChevronLeft} />
                </Link>
              </Button>
            ) : (
              <Button size="sm" onClick={closeCart}>
                <Link href="/kitchen/supplies">
                  <span className="ml-1">تصفح المنتجات</span>
                  <FontAwesomeIcon icon={faChevronLeft} />
                </Link>
              </Button>
            )}
          </header>

          <section className="max-h-80 overflow-y-auto">
            {productsData.length > 0 ? (
              <ProductsCartList cart={cart} onClick={closeCart} />
            ) : (
              <div className="p-6 text-center text-gray-500 text-sm">
                السلة فارغة
              </div>
            )}
          </section>

          {productsData.length > 0 && (
            <footer className="p-3 border-t flex flex-col gap-2">
              <div className="flex justify-between items-center text-sm font-medium">
                <span>الإجمالي:</span>
                <span className="text-primary-500 font-bold">
                  {products
                    .reduce(
                      (sum, item) => sum + item.price * (item.quantity || 1),
                      0
                    )
                    .toFixed(2)}{" "}
                  ر.س
                </span>
              </div>

              <Link
                href="/kitchen/checkout"
                className="block w-full text-center bg-primary-500 hover:bg-primary-600 text-white font-bold py-2 rounded transition-colors"
                onClick={closeCart}
              >
                إتمام الطلب
              </Link>
            </footer>
          )}
        </aside>
      )}
    </div>
  );
}

export default ProductsCart;
