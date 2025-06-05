"use client";

import Avatar from "@/app/_components/Avatar";
import Button from "@/app/_components/Button";
import Spinner from "@/app/_components/Spinner";
import { useState } from "react";

// Dummy cart data
const initialCart = [
  {
    id: 1,
    name: "وجبة إفطار",
    image: null,
    price: 25.5,
    quantity: 2,
    description: "وجبة إفطار متكاملة تشمل خبز، جبن، تمر، عصير.",
    tag: "وجبة",
  },
  {
    id: 2,
    name: "سلة غذائية",
    image: null,
    price: 120,
    quantity: 1,
    description: "سلة غذائية متنوعة تكفي عائلة لمدة أسبوع.",
    tag: "سلة",
  },
];

export default function CartPage() {
  const [cart, setCart] = useState(initialCart);
  const [loading, setLoading] = useState(false);

  // Handlers
  const handleQuantity = (id, change) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity + change) }
          : item
      )
    );
  };

  const handleRemove = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const handleClear = () => {
    setCart([]);
  };

  const handleCheckout = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), 1500); // Simulate checkout
  };

  // Cart summary
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <main className="main-container py-8 rtl">
      <header className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <h1 className="text-2xl font-bold text-primary-500">سلة المشتريات</h1>
        {cart.length > 0 && (
          <Button
            type="danger_border"
            onClick={handleClear}
            size="md"
            rounded="full"
          >
            إفراغ السلة
          </Button>
        )}
      </header>

      {cart.length === 0 ? (
        <section className="bg-white rounded-xl shadow-md p-8 flex flex-col items-center justify-center min-h-[300px]">
          <span className="text-5xl mb-4">🛒</span>
          <h2 className="text-xl font-semibold text-secondary-800 mb-2">
            سلتك فارغة
          </h2>
          <p className="text-gray-500 mb-4">
            أضف منتجات إلى السلة للمتابعة إلى الدفع.
          </p>
          <Button type="regular" size="lg" rounded="full">
            تصفح المنتجات
          </Button>
        </section>
      ) : (
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <ul className="col-span-2 space-y-6">
            {cart.map((item) => (
              <li
                key={item.id}
                className="bg-white rounded-xl shadow-md p-6 flex flex-col md:flex-row items-center gap-6 border border-gray-100"
                aria-label={`عنصر في السلة: ${item.name}`}
              >
                <div className="flex-shrink-0">
                  <Avatar classes="w-20 h-20 rounded-lg border-2 border-primary-200" />
                </div>
                <div className="flex-1 w-full">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-2">
                    <h3 className="text-lg font-bold text-secondary-800">
                      {item.name}
                    </h3>
                    <span className="inline-block bg-primary-100 text-primary-500 text-xs rounded-full px-3 py-1 font-medium">
                      {item.tag}
                    </span>
                  </div>
                  <p className="text-gray-500 text-sm mb-3">
                    {item.description}
                  </p>
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleQuantity(item.id, -1)}
                        className="h-8 w-8 bg-gray-100 hover:bg-gray-200 rounded-full flex items-center justify-center text-xl font-medium disabled:opacity-50"
                        disabled={item.quantity <= 1}
                        aria-label="إنقاص الكمية"
                      >
                        -
                      </button>
                      <span className="mx-2 font-semibold text-lg min-w-8 text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => handleQuantity(item.id, 1)}
                        className="h-8 w-8 bg-gray-100 hover:bg-gray-200 rounded-full flex items-center justify-center text-xl font-medium"
                        aria-label="زيادة الكمية"
                      >
                        +
                      </button>
                    </div>
                    <div className="font-bold text-primary-500 text-lg">
                      {(item.price * item.quantity).toFixed(2)} ر.س
                    </div>
                  </div>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <Button
                    type="danger"
                    size="md"
                    rounded="full"
                    onClick={() => handleRemove(item.id)}
                  >
                    إزالة
                  </Button>
                </div>
              </li>
            ))}
          </ul>

          {/* Cart Summary */}
          <aside className="bg-white rounded-xl shadow-md p-6 h-fit flex flex-col gap-6 border border-gray-100">
            <h2 className="text-lg font-bold text-primary-500 mb-2">
              ملخص السلة
            </h2>
            <div className="flex items-center justify-between text-secondary-800 font-medium">
              <span>عدد العناصر:</span>
              <span>{totalItems}</span>
            </div>
            <div className="flex items-center justify-between text-secondary-800 font-medium">
              <span>الإجمالي:</span>
              <span className="text-xl text-primary-600 font-bold">
                {totalPrice.toFixed(2)} ر.س
              </span>
            </div>
            <Button
              type="regular"
              size="lg"
              rounded="full"
              onClick={handleCheckout}
              disabled={loading}
              classes="w-full mt-2"
              aria-label="الدفع الآن"
            >
              {loading ? <Spinner /> : "الدفع الآن"}
            </Button>
          </aside>
        </section>
      )}
    </main>
  );
}
