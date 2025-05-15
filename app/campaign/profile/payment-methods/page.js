"use client";

import {
  faCreditCard,
  faPencil,
  faPlus,
  // faCcVisa,
  // faCcMastercard,
  // faCcApplePay,
  // faCcPaypal,
  faShieldAlt,
  faStar,
  faTrash,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useState } from "react";

export default function Page() {
  const [paymentMethods, setPaymentMethods] = useState([
    {
      id: "pm_1",
      type: "visa",
      name: "فيزا البنك الأهلي",
      last4: "4242",
      expiryDate: "12/25",
      isDefault: true,
    },
    {
      id: "pm_2",
      type: "mastercard",
      name: "بطاقة البنك الراجحي",
      last4: "8567",
      expiryDate: "09/24",
      isDefault: false,
    },
  ]);

  const [showAddNew, setShowAddNew] = useState(false);

  const getCardIcon = (type) => {
    switch (type) {
      case "visa":
        return faCcVisa;
      case "mastercard":
        return faCcMastercard;
      case "apple_pay":
        return faCcApplePay;
      case "paypal":
        return faCcPaypal;
      default:
        return faCreditCard;
    }
  };

  const handleDelete = (id) => {
    setPaymentMethods(paymentMethods.filter((pm) => pm.id !== id));
  };

  const handleSetDefault = (id) => {
    setPaymentMethods(
      paymentMethods.map((pm) => ({
        ...pm,
        isDefault: pm.id === id,
      }))
    );
  };

  return (
    <section className="space-y-6">
      <header className="bg-white rounded-2xl shadow-md p-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-xl font-bold text-gray-800">طرق الدفع</h1>
            <p className="text-gray-500 text-sm mt-1">
              أضف وأدر طرق الدفع الخاصة بك
            </p>
          </div>
          <button
            onClick={() => setShowAddNew(!showAddNew)}
            className="bg-green-500 hover:bg-green-600 text-white py-2 px-4 rounded-lg transition-all flex items-center gap-2 self-start"
          >
            <FontAwesomeIcon icon={faPlus} />
            <span>إضافة طريقة دفع</span>
          </button>
        </div>
      </header>

      {showAddNew && (
        <article className="bg-white rounded-2xl shadow-md p-6 border-l-4 border-green-500">
          <form className="space-y-4">
            <h2 className="text-lg font-medium mb-4 flex items-center gap-2">
              <FontAwesomeIcon icon={faCreditCard} className="text-green-500" />
              إضافة طريقة دفع جديدة
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label
                  htmlFor="card-name"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  اسم البطاقة
                </label>
                <input
                  type="text"
                  id="card-name"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all"
                  placeholder="مثال: فيزا البنك الأهلي"
                />
              </div>

              <div>
                <label
                  htmlFor="card-number"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  رقم البطاقة
                </label>
                <div className="relative">
                  <input
                    type="text"
                    id="card-number"
                    className="w-full pl-4 pr-8 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all"
                    placeholder="0000 0000 0000 0000"
                  />
                  <FontAwesomeIcon
                    icon={faCreditCard}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="expiry-date"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  تاريخ الانتهاء
                </label>
                <input
                  type="text"
                  id="expiry-date"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all"
                  placeholder="MM/YY"
                />
              </div>

              <div>
                <label
                  htmlFor="cvv"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  رمز الأمان (CVV)
                </label>
                <input
                  type="text"
                  id="cvv"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all"
                  placeholder="123"
                />
              </div>
            </div>

            <div className="flex items-center gap-2 mt-3">
              <input
                type="checkbox"
                id="set-default"
                className="w-4 h-4 text-green-600 border-gray-300 rounded focus:ring-green-500"
              />
              <label htmlFor="set-default" className="text-sm text-gray-700">
                تعيين كطريقة الدفع الافتراضية
              </label>
            </div>

            <div className="flex justify-end gap-3 mt-6">
              <button
                type="button"
                onClick={() => setShowAddNew(false)}
                className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-all"
              >
                إلغاء
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-all"
              >
                حفظ
              </button>
            </div>
          </form>
        </article>
      )}

      <div className="bg-white rounded-2xl shadow-md p-6">
        {paymentMethods.length === 0 ? (
          <div className="text-center py-10">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <FontAwesomeIcon
                icon={faCreditCard}
                className="text-gray-400 text-2xl"
              />
            </div>
            <h2 className="text-gray-500 mb-1">لا توجد طرق دفع</h2>
            <p className="text-gray-400 text-sm mb-6">
              أضف طريقة دفع لتتمكن من إتمام عمليات الشراء
            </p>
            <button
              onClick={() => setShowAddNew(true)}
              className="bg-green-500 hover:bg-green-600 text-white py-2 px-4 rounded-lg transition-all inline-flex items-center gap-2"
            >
              <FontAwesomeIcon icon={faPlus} />
              <span>إضافة طريقة دفع</span>
            </button>
          </div>
        ) : (
          <ul className="space-y-4">
            {paymentMethods.map((method) => (
              <li
                key={method.id}
                className={`border rounded-xl overflow-hidden transition-all ${
                  method.isDefault
                    ? "border-green-500 bg-green-50"
                    : "border-gray-200 hover:border-gray-300"
                }`}
              >
                <div className="p-4">
                  <div className="flex flex-wrap md:flex-nowrap items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center ${
                          method.type === "visa"
                            ? "bg-blue-100 text-blue-600"
                            : method.type === "mastercard"
                            ? "bg-red-100 text-red-600"
                            : "bg-gray-100 text-gray-600"
                        }`}
                      >
                        <FontAwesomeIcon icon={faCreditCard} />
                        {/* {method.type === "visa" ? (
                          <FontAwesomeIcon icon={faCcVisa} />
                        ) : method.type === "mastercard" ? (
                          <FontAwesomeIcon icon={faCcMastercard} />
                        ) : method.type === "apple_pay" ? (
                          <FontAwesomeIcon icon={faCcApplePay} />
                        ) : method.type === "paypal" ? (
                          <FontAwesomeIcon icon={faCcPaypal} />
                        ) : (
                          <FontAwesomeIcon icon={faCreditCard} />
                        )} */}
                      </div>

                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-medium text-gray-800">
                            {method.name}
                          </h3>
                          {method.isDefault && (
                            <span className="bg-green-100 text-green-800 text-xs px-2 py-0.5 rounded-full flex items-center gap-1">
                              <FontAwesomeIcon
                                icon={faStar}
                                className="text-[10px]"
                              />
                              افتراضي
                            </span>
                          )}
                        </div>
                        <p className="text-gray-500 text-sm">
                          **** **** **** {method.last4} • تنتهي في{" "}
                          {method.expiryDate}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 ml-auto">
                      {!method.isDefault && (
                        <button
                          onClick={() => handleSetDefault(method.id)}
                          className="text-gray-500 hover:text-green-600 transition-colors p-1.5"
                          aria-label="تعيين كافتراضي"
                        >
                          <FontAwesomeIcon icon={faStar} />
                        </button>
                      )}
                      <button
                        className="text-gray-500 hover:text-blue-600 transition-colors p-1.5"
                        aria-label="تعديل"
                      >
                        <FontAwesomeIcon icon={faPencil} />
                      </button>
                      <button
                        onClick={() => handleDelete(method.id)}
                        className="text-gray-500 hover:text-red-600 transition-colors p-1.5"
                        aria-label="حذف"
                      >
                        <FontAwesomeIcon icon={faTrash} />
                      </button>
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      <footer className="bg-white rounded-2xl shadow-md p-6">
        <div className="flex items-center gap-3 text-gray-500 text-sm">
          <FontAwesomeIcon icon={faShieldAlt} className="text-green-500" />
          <p>جميع بيانات بطاقاتك مشفرة ومحمية بأعلى معايير الأمان</p>
        </div>
      </footer>
    </section>
  );
}
