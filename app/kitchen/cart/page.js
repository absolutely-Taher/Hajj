"use client";

import Button from "@/app/_components/Button";
import CartList from "@/app/_components/CartList";
import Spinner from "@/app/_components/Spinner";
import { deleteKitchenCartAction } from "@/app/_lib/actions/productCart-action";
import { faChevronLeft } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";
import { useFormStatus } from "react-dom";
import { useSelector } from "react-redux";

// Dummy cart data
// const cart = {
//   _id: "682c6ce21b20ea56c47d6b57",
//   kitchenId: "682c5bc1d018cafe0a7a36ef",
//   products: [
//     {
//       productId: "682c4b4a4c5281f3f998438e",
//       price: 100,
//       quantity: 10,
//       note: "اي حاجة",
//       _id: "682c5cd1d018cafe0a7a3716",
//       id: "682c5cd1d018cafe0a7a3716",
//     },
//   ],
//   createdAt: "2025-05-20T10:43:29.300Z",
//   updatedAt: "2025-05-20T10:45:25.655Z",
//   totalPrice: 4000,
//   kitchenData: {
//     _id: "682c5bc1d018cafe0a7a36ef",
//     name: "Kitchen #0",
//     role: "Kitchen",
//     rating: 0,
//   },
//   productsData: [
//     {
//       _id: "682c4b4a4c5281f3f998438e",
//       supplierId: "6825a2d50d1c1398ecc68596",
//       title: "product 1 from supplier-0",
//       slug: "product-1-from-supplier-0",
//       desc: "منتج جامد كدا كدا",
//       appliedPrice: 100,
//       images: [
//         {
//           secure_url:
//             "https://res.cloudinary.com/dcgq0qrza/image/upload/v1747733321/Igatha/Public/Products/s2y6fu34dqikuvw7gbqs.jpg",
//           public_id: "Igatha/Public/Products/s2y6fu34dqikuvw7gbqs",
//           _id: "682c4b4a4c5281f3f998438f",
//           id: "682c4b4a4c5281f3f998438f",
//         },
//       ],
//       minimumOrderQuantity: 7,
//       supplierData: {
//         _id: "6825a2d50d1c1398ecc68596",
//         name: "Supplier #0",
//         role: "Supplier",
//         rating: 0,
//       },
//       id: "682c4b4a4c5281f3f998438e",
//     },
//   ],
//   id: "682c6ce21b20ea56c47d6b57",
// };

export default function CartPage() {
  const cart = useSelector((state) => state.productsCart.cart);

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
            onSubmit={(e) => {
              e.preventDefault();
              deleteKitchenCartAction();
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
          {/* Cart Items */}
          <CartList cart={cart} />

          {/* Cart Summary */}
          <aside className="bg-white rounded-xl shadow-md p-6 h-fit flex flex-col gap-6 border border-gray-100">
            <h2 className="text-lg font-bold text-primary-500 mb-2">
              ملخص السلة
            </h2>
            <div className="flex items-center justify-between text-secondary-800 font-medium">
              <span>عدد العناصر:</span>
              <span>{cartData.length}</span>
            </div>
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
              type="regular"
              size="lg"
              rounded="full"
              classes="w-full mt-2"
              aria-label="الدفع الآن"
            >
              {false ? <Spinner /> : "الدفع الآن"}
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
