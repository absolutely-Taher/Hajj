"use client";

import Button from "@/app/_components/Button";
import CartList from "@/app/_components/CartList";
import { deleteKitchenCartAction } from "@/app/_lib/actions/productCart-action";
import { faChevronLeft } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";
import { useFormStatus } from "react-dom";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";

export default function CartPage() {
  const cart = useSelector((state) => state.productsCart.cart);
  console.log(cart);

  const cartData = cart?.products ?? [];

  return (
    <main className="main-container py-8 rtl">
      <header className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="flex gap-1 items-end">
          <h1 className="text-2xl font-bold text-primary-500">سلة المشتريات</h1>
          <Link
            href="/kitchen/supplies"
            className="text-base hover:underline text-primary-400"
          >
            <span className="ml-1">قائمة العروض</span>
            <FontAwesomeIcon icon={faChevronLeft} />
          </Link>
        </div>

        {cartData.length > 0 && (
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              const res = await deleteKitchenCartAction();
              if (res.message) toast.success(res.message);
              else toast.success(res.error.message);
            }}
          >
            <DeleteButton />
          </form>
        )}
      </header>

      {cartData.length === 0 ? (
        <section className="bg-white rounded-xl shadow-md p-8 flex flex-col items-center justify-center min-h-[300px]">
          <span className="text-5xl mb-4">🛒</span>
          <h2 className="text-xl font-semibold text-secondary-800 mb-2">
            سلتك فارغة
          </h2>

          <p className="text-gray-500 mb-4">
            أضف منتجات إلى السلة للمتابعة إلى الدفع.
          </p>

          <Link
            href="/kitchen/supplies"
            className="bg-primary-400 hover:bg-primary-500 text-white rounded-full py-1 px-2 md:py-2 md:px-4"
          >
            <span className="ml-2">تصفح المنتجات</span>
            <FontAwesomeIcon icon={faChevronLeft} />
          </Link>
        </section>
      ) : (
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items role={} */}
          <CartList cart={cart} />

          {/* Cart Summary */}
          <aside className="bg-white rounded-xl shadow-md p-6 h-fit flex flex-col gap-5 border border-gray-100">
            <h2 className="text-lg font-bold text-primary-500 mb-2">
              ملخص السلة
            </h2>

            <div className="flex items-center justify-between text-secondary-800 font-medium">
              <span>عدد العناصر:</span>
              <span>{cartData.length}</span>
            </div>

            <ul className="border-b border-b-gray-700 pb-2">
              {cart.products.map((product) => (
                <li className="flex items-center justify-between">
                  <span>
                    {product.quantity === 1
                      ? "منتج واحد"
                      : product.quantity === 2
                      ? "منتجان"
                      : product.quantity <= 10
                      ? `${product.quantity} منتجات`
                      : `${product.quantity} منتج`}
                  </span>
                  <span>بسعر {product.price} ر.س</span>
                </li>
              ))}
            </ul>

            <div className="flex items-center justify-between text-secondary-800 font-medium">
              <span>الإجمالي:</span>
              <span className="text-xl text-primary-600 font-bold">
                {cartData
                  .reduce((sum, item) => sum + item.price * item.quantity, 0)
                  .toFixed(2)}{" "}
                ر.س
              </span>
            </div>

            <Button
              size="lg"
              buttonType="button"
              rounded="full"
              classes="w-full mt-2"
              aria-label="الدفع الآن"
            >
              <Link href="/kitchen/checkout">الدفع الآن</Link>
            </Button>
          </aside>
        </section>
      )}
    </main>
  );
}
function DeleteButton() {
  const { pending } = useFormStatus();

  return (
    <Button type="danger_border" size="md" disabled={pending} rounded="full">
      إفراغ السلة
    </Button>
  );
}
