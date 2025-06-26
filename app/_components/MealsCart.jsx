"use client";

import {
  faChevronLeft,
  faShoppingCart,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";
import { useState } from "react";
import { useSelector } from "react-redux";
import Button from "./Button";
import MealsCartList from "./MealsCartList";

function MealsCart() {
  const [open, setOpen] = useState(false);
  const cart = useSelector((state) => state.mealsCart.cart);

  const meals = cart?.meals ?? [];
  const mealsData = cart?.mealsData ?? [];

  const toggleOpen = () => setOpen((prev) => !prev);
  const closeCart = () => setOpen(false);

  // Calculate total price
  const totalPrice = meals.reduce(
    (sum, item) => sum + item.price * (item.quantity || 1),
    0
  );

  return (
    <div className="relative rtl">
      <button
        aria-label="سلة المشتريات"
        onClick={toggleOpen}
        className={`w-9 h-9 flex justify-center items-center ${
          open ? "bg-primary-500" : "bg-gray-100 hover:bg-gray-200"
        } ${
          meals.length > 0 ? "text-primary-500" : "text-gray-600"
        } rounded-full cursor-pointer transition-all duration-300 relative`}
      >
        <FontAwesomeIcon
          icon={faShoppingCart}
          className={open ? "text-white" : ""}
        />
        {meals.length > 0 && (
          <span className="absolute -top-1 -right-1 w-5 h-5 flex items-center justify-center bg-red-500 text-white text-xs font-bold rounded-full">
            {meals.length > 9 ? "9+" : meals.length}
          </span>
        )}
      </button>

      {open && (
        <>
          <div
            className="fixed top-0 left-0 w-screen h-screen z-40"
            onClick={closeCart}
          ></div>
          <aside className="absolute left-0 mt-2 w-96 max-w-xs bg-white rounded-lg shadow-lg z-50 overflow-hidden animate-fadeIn">
            <header className="flex items-center justify-between p-3 border-b">
              <h3 className="font-semibold text-gray-700">سلة المشتريات</h3>
              {meals.length > 0 ? (
                <Button size="sm" onClick={closeCart}>
                  <Link href="/campaign/cart" onClick={closeCart}>
                    <span className="ml-1">عرض السلة</span>
                    <FontAwesomeIcon icon={faChevronLeft} />
                  </Link>
                </Button>
              ) : (
                <Button size="sm" onClick={closeCart}>
                  <Link href="/campaign">
                    <span className="ml-1">تصفح المنتجات</span>
                    <FontAwesomeIcon icon={faChevronLeft} />
                  </Link>
                </Button>
              )}
            </header>

            <section className="max-h-96 overflow-y-auto">
              {mealsData.length > 0 ? (
                <MealsCartList cart={cart} onClick={closeCart} />
              ) : (
                <div className="p-6 text-center text-gray-500 text-sm">
                  السلة فارغة
                </div>
              )}
            </section>

            {mealsData.length > 0 && (
              <footer className="p-3 border-t flex flex-col gap-2">
                <div className="flex justify-between items-center text-sm font-medium">
                  <span>الإجمالي:</span>
                  <span className="text-primary-500 font-bold">
                    {totalPrice.toFixed(2)} ر.س
                  </span>
                </div>

                <Link
                  href="/campaign/checkout"
                  className="block w-full text-center bg-primary-500 hover:bg-primary-600 text-white font-bold py-2 rounded transition-colors"
                  onClick={closeCart}
                >
                  إتمام الطلب
                </Link>
              </footer>
            )}
          </aside>
        </>
      )}
    </div>
  );
}

export default MealsCart;
