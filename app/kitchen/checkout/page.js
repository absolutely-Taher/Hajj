"use client";

import AddressPicker from "@/app/_components/AddressPicker";
import Button from "@/app/_components/Button";
import Spinner from "@/app/_components/Spinner";
import { createOrderAction } from "@/app/_lib/actions/kitchenOrder-action";
import { groupCartItemsBySupplier } from "@/app/_lib/utils/helpers";
import { faChevronLeft } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useActionState, useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";

export default function Page() {
  const router = useRouter();
  const cart = useSelector((state) => state?.productsCart?.cart);
  const addresses = useSelector((state) => state?.addresses?.addresses);

  // const [paymentMethod, setPaymentMethod] = useState("cash"); // 'cash' or 'card'
  const [addressID, setAddressID] = useState(addresses?.[0]?.id || "");

  const [formState, formAction, isPending] = useActionState(createOrderAction, {
    error: "",
    message: "",

    orderCode: "",
  });

  const { error, message, orderCode } = formState;

  useEffect(
    function () {
      if (message) {
        toast.success(message);
        router.push(`/kitchen/orders/${orderCode}`);
      } else if (error) toast.error(error);

      formState.message = "";
      formState.error = "";
    },
    [message, error, orderCode, formState, router]
  );

  const groupedSuppliers = groupCartItemsBySupplier(cart);

  return (
    <main className="main-container p-4">
      <header className="flex items-center gap-2 text-2xl font-bold text-secondary-800 mb-8">
        <h1 className="text-2xl font-bold text-primary-500">إتمام العملية</h1>

        <Link
          href="/kitchen/supplies"
          className="text-base hover:underline text-primary-400"
        >
          <span className="ml-1">قائمة العروض</span>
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
            href="/kitchen/supplies"
            className="bg-primary-400 hover:bg-primary-500 text-white rounded-full py-1 px-2 md:py-2 md:px-4"
          >
            <span className="ml-2">تصفح المنتجات</span>
            <FontAwesomeIcon icon={faChevronLeft} />
          </Link>
        </section>
      ) : (
        <div className="flex flex-col gap-8">
          <div className="space-y-6">
            {/* Cart Items grouped by supplier */}
            <section className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-xl font-semibold text-secondary-800 mb-4">
                المنتجات المطلوبة
              </h2>

              <div className="space-y-8">
                {groupedSuppliers?.map((supplierGroup) => (
                  <div key={supplierGroup?.supplier?._id} className="space-y-4">
                    {/* Supplier Header */}
                    <div className="flex items-center gap-2 pb-2 border-b-2 border-b-gray-200">
                      <span className="text-lg font-semibold text-primary-700">
                        {supplierGroup?.supplier?.name}
                      </span>
                      <span className="text-sm text-gray-500">
                        ({supplierGroup?.items?.length}{" "}
                        {supplierGroup?.items?.length === 1 ? "منتج" : "منتجات"}
                        )
                      </span>
                    </div>

                    {/* Supplier Items */}
                    <div className="space-y-4">
                      {supplierGroup?.items?.map((item) => (
                        <Link
                          key={item?._id}
                          href={`/kitchen/supplies/${item?.slug}`}
                          className="flex flex-wrap gap-4 p-4 bg-gray-50 rounded-lg hover:bg-gray-200 transition-colors"
                        >
                          <div className="relative w-24 h-24 shrink-0">
                            <Image
                              src={item?.images?.[0]}
                              alt={item?.title}
                              fill
                              className="object-cover rounded-lg"
                            />
                          </div>

                          <div className="grow-0 order-last md:grow md:order-2">
                            <div className="flex-wrap flex items-center gap-2 mb-1">
                              <h3 className="font-medium text-secondary-800">
                                {item?.title}
                              </h3>

                              <span className="text-sm text-gray-500">•</span>
                              <span className="text-sm text-primary-500">
                                {item?.supplierData?.name}
                              </span>
                            </div>

                            <div className="text-sm text-gray-600">
                              <p>الكمية: {item?.quantity}</p>
                              <p>السعر: {item?.price} ريال</p>
                              {item?.note && (
                                <p className="mt-2 text-gray-700">
                                  <span className="font-medium">ملاحظات:</span>{" "}
                                  {item?.note}
                                </p>
                              )}
                            </div>
                          </div>

                          <div className="grow order-2 md:grow-0 md:order-last text-left">
                            <p className="font-medium text-primary-500">
                              {item?.price * item?.quantity} ريال
                            </p>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Payment Method Selection */}
            {/* <section className="bg-white rounded-lg shadow-sm p-6">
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
                    className={`flex items-center gap-3 border border-gray-300 rounded-lg p-4 transition duration-200 cursor-pointer hover:bg-primary-100 ${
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
                    className={`flex items-center gap-3 border border-gray-300 rounded-lg p-4 transition duration-200 cursor-pointer hover:bg-primary-100 ${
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
            </section> */}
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
                  <Link href="/kitchen/profile/addresses">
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
                  <span>عدد المنتجات</span>
                  <span>{cart?.products?.length}</span>
                </div>

                <div className="flex justify-between text-gray-600">
                  <span>المجموع</span>
                  <span>{cart?.totalPrice} ريال</span>
                </div>

                <div className="flex justify-between text-gray-600">
                  <span>الشحن</span>
                  <span>مجاني</span>
                </div>

                <div className="flex justify-between text-lg font-semibold text-secondary-800 border-t pt-3 my-3">
                  <span>الإجمالي</span>
                  <span>{cart?.totalPrice} ريال</span>
                </div>
              </div>

              <form
                action={(formData) => {
                  formData.append("addressID", addressID);

                  if (!addressID) {
                    toast.error("يجب إضافة عنوان قبل إتمام الطلب");
                    return;
                  }

                  formAction(formData);
                }}
              >
                <Button size="lg" disabled={isPending} aria-label="طلب الآن">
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
