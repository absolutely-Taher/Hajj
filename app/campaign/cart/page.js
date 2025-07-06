"use client";

import Button from "@/app/_components/Button";
import CampaignCartList from "@/app/_components/CampaignCartList";
import { deleteCampaignCartAction } from "@/app/_lib/actions/mealCart-action";
import { faChevronLeft } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";
import { useActionState, useEffect } from "react";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";

export default function CartPage() {
  const cart = useSelector((state) => state?.mealsCart?.cart);

  const cartData = cart?.meals ?? [];

  // Calculate total price
  const totalPrice = cartData?.reduce(
    (sum, item) => sum + item?.price * (item?.quantity || 1),
    0
  );

  return (
    <main className="main-container py-8 rtl">
      <header className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="flex gap-1 items-end">
          <h1 className="text-2xl font-bold text-primary-500">سلة المشتريات</h1>

          <Link
            href="/campaign"
            className="text-base hover:underline text-primary-400"
          >
            <span className="ml-1">قائمة الوجبات</span>
            <FontAwesomeIcon icon={faChevronLeft} />
          </Link>
        </div>

        {cartData?.length > 0 && <DeleteButton />}
      </header>

      {cartData?.length === 0 ? (
        <section className="bg-white rounded-xl shadow-md p-8 flex flex-col items-center justify-center min-h-[300px]">
          <span className="text-5xl mb-4">🛒</span>
          <h2 className="text-xl font-semibold text-secondary-800 mb-2">
            سلتك فارغة
          </h2>

          <p className="text-gray-500 mb-4">
            أضف منتجات إلى السلة للمتابعة إلى الدفع.
          </p>

          <Link
            href="/campaign"
            className="bg-primary-400 hover:bg-primary-500 text-white rounded-full py-1 px-2 md:py-2 md:px-4"
          >
            <span className="ml-2">تصفح المنتجات</span>
            <FontAwesomeIcon icon={faChevronLeft} />
          </Link>
        </section>
      ) : (
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <CampaignCartList cart={cart} />

          {/* Cart Summary */}
          <aside className="bg-white rounded-xl shadow-md p-6 h-fit flex flex-col gap-6 border border-gray-100">
            <h2 className="text-lg font-bold text-primary-500 mb-2">
              ملخص السلة
            </h2>

            <div className="flex items-center justify-between text-secondary-800 font-medium">
              <span>عدد العناصر:</span>
              <span>{cartData?.length}</span>
            </div>

            <ul className="border-b border-b-gray-700 pb-2">
              {cart?.meals?.map((meal) => (
                <li
                  key={meal?.id}
                  className="flex items-center justify-between"
                >
                  <span>
                    {meal?.quantity === 1
                      ? "وجبة واحد"
                      : meal?.quantity === 2
                      ? "وجبتان"
                      : meal?.quantity <= 10
                      ? `${meal?.quantity} وجبات`
                      : `${meal?.quantity} وجبة`}
                  </span>
                  <span>بسعر {meal?.price} ر.س</span>
                </li>
              ))}
            </ul>

            <div className="flex items-center justify-between text-secondary-800 font-medium">
              <span>الإجمالي:</span>
              <span className="text-xl text-primary-600 font-bold">
                {totalPrice?.toFixed(2)} ر.س
              </span>
            </div>

            <Button
              size="lg"
              buttonType="button"
              rounded="full"
              classes="w-full mt-2"
              aria-label="الدفع الآن"
            >
              <Link href="/campaign/checkout">إتمام الطلب</Link>
            </Button>
          </aside>
        </section>
      )}
    </main>
  );
}

function DeleteButton() {
  const [formState, formAction, isPending] = useActionState(
    deleteCampaignCartAction,
    {
      error: "",
      message: "",
    }
  );
  const { error, message } = formState;

  useEffect(
    function () {
      if (message) {
        toast.success(message);
      } else if (error) toast.error(error);
    },
    [message, error]
  );

  function onSubmit() {
    formAction();
  }

  return (
    <form action={onSubmit}>
      <Button
        type="danger_border"
        size="md"
        disabled={isPending}
        rounded="full"
      >
        إفراغ السلة
      </Button>
    </form>
  );
}
