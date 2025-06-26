"use client";

import AddressPicker from "@/app/_components/AddressPicker";
import Button from "@/app/_components/Button";
import Spinner from "@/app/_components/Spinner";
import { createOrderAction } from "@/app/_lib/actions/campaignOrder-action";
import {
  faChevronLeft,
  faCreditCard,
  faMoneyBill,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useActionState, useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";

export default function Page() {
  const router = useRouter();
  const cart = useSelector((state) => state.mealsCart.cart);
  const addresses = useSelector((state) => state.addresses.addresses);

  const [paymentMethod, setPaymentMethod] = useState("cash"); // 'cash' or 'card'
  const [addressID, setAddressID] = useState(addresses?.[0]?.id || "");

  // Selection state
  const [selectedKitchenId, setSelectedKitchenId] = useState(null);
  const [selectedMeals, setSelectedMeals] = useState(new Set());

  const [formState, formAction, isPending] = useActionState(createOrderAction, {
    error: "",
    message: "",
  });

  const { error, message } = formState;

  useEffect(
    function () {
      if (message) {
        toast.success(message);
        router.push("/campaign/orders?sortBy=date_desc");
      } else if (error) toast.error(error);

      formState.message = "";
      formState.error = "";
    },
    [message, error, formState]
  );

  // Group meals by kitchen
  const groupedMeals =
    cart?.mealsData?.reduce((groups, meal, index) => {
      const cartItem = cart?.meals?.[index];
      if (!cartItem) return groups;

      const kitchenId = cartItem.kitchenId;

      if (!groups[kitchenId]) {
        groups[kitchenId] = {
          kitchenId,
          kitchenName: meal.kitchenData?.name || "مطبخ غير محدد",
          meals: [],
          subtotal: 0,
        };
      }

      const itemTotal =
        cartItem.price * (cartItem.quantity || meal.minimumOrderQuantity);
      groups[kitchenId].meals.push({
        meal: meal,
        cartItem: cartItem,
      });
      groups[kitchenId].subtotal += itemTotal;

      return groups;
    }, {}) || {};

  const kitchenGroups = Object.values(groupedMeals);

  // Handle kitchen selection (only one kitchen at a time)
  const handleKitchenSelection = (kitchenId) => {
    if (selectedKitchenId === kitchenId) {
      // Deselect if already selected
      setSelectedKitchenId(null);
      setSelectedMeals(new Set());
    } else {
      // Select new kitchen and deselect previous
      setSelectedKitchenId(kitchenId);

      // Select all meals from this kitchen
      const kitchenGroup = groupedMeals[kitchenId];
      if (kitchenGroup) {
        const newSelectedMeals = new Set();
        kitchenGroup.meals.forEach(({ meal }) => {
          newSelectedMeals.add(meal._id);
        });
        setSelectedMeals(newSelectedMeals);
      }
    }
  };

  // Calculate selected items total
  const selectedItemsTotal = Array.from(selectedMeals).reduce(
    (total, mealId) => {
      const mealIndex = cart?.mealsData?.findIndex(
        (meal) => meal._id === mealId
      );
      if (mealIndex !== -1 && cart?.meals?.[mealIndex]) {
        const cartItem = cart.meals[mealIndex];
        return total + cartItem.price * cartItem.quantity;
      }
      return total;
    },
    0
  );

  // Get selected meals count
  const selectedMealsCount = selectedMeals.size;

  return (
    <main className="main-container py-8">
      <header className="flex items-center gap-2 text-2xl font-bold text-secondary-800 mb-8">
        <h1 className="text-2xl font-bold text-primary-500">إتمام العملية</h1>

        <Link
          href="/campaign"
          className="text-base hover:underline text-primary-400"
        >
          <span className="ml-1">قائمة الوجبات</span>
          <FontAwesomeIcon icon={faChevronLeft} />
        </Link>
      </header>

      {Object.keys(cart).length === 0 ? (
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
        <div className="flex flex-col gap-8">
          <div className="space-y-6">
            {/* Cart Items - Grouped by Kitchen with Kitchen Selection */}
            <section className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold text-secondary-800">
                  المنتجات المطلوبة
                </h2>
                <div className="text-sm text-gray-600">
                  تم اختيار {selectedMealsCount} من {cart?.meals?.length || 0}{" "}
                  وجبة
                </div>
              </div>

              <ul className="space-y-6">
                {kitchenGroups.map((group) => {
                  const isKitchenSelected =
                    selectedKitchenId === group.kitchenId;
                  {
                    /* const selectedMealsInKitchen = group.meals.filter(
                    ({ meal }) => selectedMeals.has(meal._id)
                  ).length; */
                  }

                  return (
                    <li
                      key={group.kitchenId}
                      className={`border rounded-lg overflow-hidden  ${
                        isKitchenSelected
                          ? "border-primary-400 shadow-md"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                    >
                      {/* Kitchen Header with Selection */}
                      <div
                        className={`px-4 py-3 border-b  flex items-center justify-between ${
                          isKitchenSelected
                            ? "bg-primary-50 border-primary-200"
                            : "bg-gray-50 border-gray-200"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <label className="flex items-center gap-2 cursor-pointer">
                            <input
                              type="radio"
                              name="kitchen-selection"
                              checked={isKitchenSelected}
                              onChange={() =>
                                handleKitchenSelection(group.kitchenId)
                              }
                              className="w-4 h-4 text-primary-600 bg-gray-100 border-gray-300"
                            />
                            <h4
                              className={`font-medium text-sm  ${
                                isKitchenSelected
                                  ? "text-primary-700"
                                  : "text-gray-700"
                              }`}
                            >
                              {group.kitchenName}
                              {isKitchenSelected && (
                                <span className="ml-2 text-xs bg-primary-100 text-primary-700 px-2 py-1 rounded-full">
                                  مختار
                                </span>
                              )}
                            </h4>
                          </label>
                        </div>

                        <div className="flex justify-between items-center gap-4">
                          <>
                            {/* <span
                            className={`text-xs transition-colors duration-200 ${
                              isKitchenSelected
                                ? "text-primary-600"
                                : "text-gray-500"
                            }`}
                          >
                            {selectedMealsInKitchen} من {group.meals.length}{" "}
                            وجبة
                            {isKitchenSelected ? " مختارة" : ""}
                          </span> */}
                          </>

                          <span
                            className={`text-xs font-medium transition-colors duration-200 ${
                              isKitchenSelected
                                ? "text-primary-700"
                                : "text-primary-600"
                            }`}
                          >
                            {group.subtotal.toFixed(2)} ر.س
                          </span>
                        </div>
                      </div>

                      {/* Meals List */}
                      <ul
                        className={`divide-y   ${
                          isKitchenSelected
                            ? "divide-primary-100"
                            : "divide-gray-100"
                        }`}
                      >
                        {group.meals.map(({ meal, cartItem }) => {
                          const isMealSelected = selectedMeals.has(meal._id);

                          return (
                            <li
                              key={meal._id}
                              className={`flex items-center gap-4 p-4 ${
                                isMealSelected
                                  ? "bg-primary-50 border-r-2 border-primary-400"
                                  : isKitchenSelected
                                  ? "hover:bg-primary-25"
                                  : "hover:bg-gray-50"
                              }`}
                            >
                              <Link
                                href={`/campaign/${meal.slug}`}
                                className="flex flex-wrap gap-4 flex-1"
                              >
                                <div className="relative w-24 h-24 shrink-0">
                                  <Image
                                    src={meal.images[0].secure_url}
                                    alt={meal.title}
                                    fill
                                    className={`object-cover rounded-lg ${
                                      isMealSelected
                                        ? "ring-2 ring-primary-400"
                                        : ""
                                    }`}
                                  />
                                </div>

                                <div className="grow-0 order-last md:grow md:order-2">
                                  <div className="flex-wrap flex items-center gap-2 mb-1">
                                    <h3
                                      className={`font-medium ${
                                        isMealSelected
                                          ? "text-primary-800"
                                          : "text-secondary-800"
                                      }`}
                                    >
                                      {meal.title}
                                    </h3>
                                  </div>

                                  <div className="text-sm text-gray-600">
                                    <p>الكمية: {cartItem.quantity}</p>
                                    <p>السعر: {cartItem.price} ريال</p>
                                    {cartItem.note && (
                                      <p className="mt-2 text-gray-700">
                                        <span className="font-medium">
                                          ملاحظات:
                                        </span>{" "}
                                        {cartItem.note}
                                      </p>
                                    )}
                                  </div>
                                </div>

                                <div className="grow order-2 md:grow-0 md:order-last text-left">
                                  <p
                                    className={`font-medium  ${
                                      isMealSelected
                                        ? "text-primary-600"
                                        : "text-primary-500"
                                    }`}
                                  >
                                    {cartItem.price * cartItem.quantity} ريال
                                  </p>
                                </div>
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    </li>
                  );
                })}
              </ul>
            </section>

            {/* Payment Method Selection */}
            <section className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-xl font-semibold text-secondary-800 mb-4">
                اختر طريقة الدفع
              </h2>

              <div className="flex flex-col sm:flex-row gap-4">
                <label className="custom-role-pick grow">
                  <input
                    type="radio"
                    name="payment"
                    value="cash"
                    checked={paymentMethod === "cash"}
                    onChange={() => setPaymentMethod("cash")}
                    className="appearance-none absolute"
                  />
                  <span
                    className={`flex items-center gap-3 border border-gray-300 rounded-lg p-2 cursor-pointer hover:bg-primary-100 ${
                      paymentMethod === "cash"
                        ? "bg-primary-100 border-primary-400"
                        : ""
                    }`}
                  >
                    <span className="h-10 w-10 flex items-center justify-center rounded-full bg-primary-400 text-white">
                      <FontAwesomeIcon icon={faMoneyBill} />
                    </span>

                    <div>
                      <h3 className="font-medium text-secondary-800">
                        الدفع عند الاستلام
                      </h3>
                      <p className="text-sm text-gray-600">
                        ادفع نقداً عند وصول الطلب
                      </p>
                    </div>
                  </span>
                </label>

                <label className="custom-role-pick grow">
                  <input
                    type="radio"
                    name="payment"
                    value="card"
                    checked={paymentMethod === "card"}
                    onChange={() => setPaymentMethod("card")}
                    className="appearance-none absolute"
                  />
                  <span
                    className={`flex items-center gap-3 border border-gray-300 rounded-lg p-2 cursor-pointer hover:bg-primary-100 ${
                      paymentMethod === "card"
                        ? "bg-primary-100 border-primary-400"
                        : ""
                    }`}
                  >
                    <span className="h-10 w-10 flex items-center justify-center rounded-full bg-primary-400 text-white">
                      <FontAwesomeIcon icon={faCreditCard} />
                    </span>

                    <div>
                      <h3 className="font-medium text-secondary-800">
                        الدفع بالبطاقة
                      </h3>
                      <p className="text-sm text-gray-600">
                        ادفع باستخدام بطاقة الائتمان
                      </p>
                    </div>
                  </span>
                </label>
              </div>
            </section>
          </div>

          <div className="space-y-6">
            {/* Address Selection */}
            <section className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-xl font-semibold text-secondary-800 mb-4">
                اختر عنوان التوصيل
              </h2>

              {addressID ? (
                <AddressPicker
                  addresses={addresses}
                  addressID={addressID}
                  setAddressID={setAddressID}
                />
              ) : (
                <Button size="lg" classes="mx-auto">
                  <Link href="/campaign/profile/addresses">
                    إضافة عنوان{" "}
                    <span>
                      <FontAwesomeIcon icon={faChevronLeft} />
                    </span>
                  </Link>
                </Button>
              )}
            </section>

            {/* Order Summary */}
            <section className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-xl font-semibold text-secondary-800 mb-4">
                ملخص الطلب
              </h2>

              <div className="space-y-3">
                <div className="flex justify-between text-gray-600">
                  <span>عدد المنتجات المختارة</span>
                  <span>{selectedMealsCount}</span>
                </div>

                <div className="flex justify-between text-gray-600">
                  <span>المجموع</span>
                  <span>{selectedItemsTotal.toFixed(2)} ريال</span>
                </div>

                <div className="flex justify-between text-gray-600">
                  <span>الشحن</span>
                  <span>مجاني</span>
                </div>

                <div className="flex justify-between text-lg font-semibold text-secondary-800 border-t pt-3 my-3">
                  <span>الإجمالي</span>
                  <span>{selectedItemsTotal.toFixed(2)} ريال</span>
                </div>
              </div>

              <form
                action={(formData) => {
                  formData.append("addressID", addressID);
                  formData.append("kitchenID", selectedKitchenId);

                  if (!addressID) {
                    toast.error("يجب إضافة عنوان قبل إتمام الطلب");
                    return;
                  }

                  formAction(formData);
                }}
              >
                <Button
                  size="lg"
                  disabled={isPending || selectedMealsCount === 0}
                  aria-label="طلب الآن"
                >
                  {isPending ? <Spinner /> : "طلب الآن"}
                </Button>
              </form>
            </section>
          </div>
        </div>
      )}
    </main>
  );
}
