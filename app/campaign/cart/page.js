"use client";

import Button from "@/app/_components/Button";
import CampaignCartList from "@/app/_components/CampaignCartList";
import { deleteCampaignCartAction } from "@/app/_lib/actions/mealCart-action";
import { faChevronLeft } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";
import { useFormStatus } from "react-dom";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";

const cart = {
  _id: "6864b606dd841627c8258790",
  campaignId: "686390a4634fb8ec58ce93cd",
  meals: [
    {
      mealId: "68645ea734909fe9002c3895",
      kitchenId: "6863abd9a40545a0923e2590",
      price: 75,
      quantity: 12,
      note: "",
      _id: "6864b608dd841627c82587d7",
      id: "6864b608dd841627c82587d7",
    },
    {
      mealId: "6863c792397b111f911c70bb",
      kitchenId: "6863abd9a40545a0923e2590",
      price: 70,
      quantity: 20,
      note: "5 وجبات بلحم بقري, 5 بلحم ضانو 10 دجاج",
      _id: "6864bb0ddd841627c8258982",
      id: "6864bb0ddd841627c8258982",
    },
    {
      mealId: "6864623034909fe9002c3ba3",
      kitchenId: "6863abd9a40545a0923e2590",
      price: 47.5,
      quantity: 20,
      note: "",
      _id: "6864bb69dd841627c8258a4f",
      id: "6864bb69dd841627c8258a4f",
    },
  ],
  createdAt: "2025-07-02T04:31:02.579Z",
  updatedAt: "2025-07-02T04:54:01.748Z",
  totalPrice: 3250,
  campaignData: {
    _id: "686390a4634fb8ec58ce93cd",
    name: "Campaign 111111111111111111111",
    role: "Campaign",
  },
  mealsData: [
    {
      _id: "68645ea734909fe9002c3895",
      kitchenId: "6863abd9a40545a0923e2590",
      title: "وجبة 1",
      slug: "وجبة-1",
      desc: "وجبة فاخرة من الآخر",
      appliedPrice: 75,
      images: [
        {
          secure_url:
            "https://res.cloudinary.com/dcgq0qrza/image/upload/v1751408289/Igatha/Public/Meals/ovsrc7ztravmaadsjsjr.jpg",
          public_id: "Igatha/Public/Meals/ovsrc7ztravmaadsjsjr",
          _id: "68645ea734909fe9002c3896",
          id: "68645ea734909fe9002c3896",
        },
        {
          secure_url:
            "https://res.cloudinary.com/dcgq0qrza/image/upload/v1751408290/Igatha/Public/Meals/vp2sdevagliuu1si2hhf.jpg",
          public_id: "Igatha/Public/Meals/vp2sdevagliuu1si2hhf",
          _id: "68645ea734909fe9002c3897",
          id: "68645ea734909fe9002c3897",
        },
        {
          secure_url:
            "https://res.cloudinary.com/dcgq0qrza/image/upload/v1751408292/Igatha/Public/Meals/q5hzzogyejsgqkyw6u09.jpg",
          public_id: "Igatha/Public/Meals/q5hzzogyejsgqkyw6u09",
          _id: "68645ea734909fe9002c3898",
          id: "68645ea734909fe9002c3898",
        },
        {
          secure_url:
            "https://res.cloudinary.com/dcgq0qrza/image/upload/v1751408293/Igatha/Public/Meals/zpfqoxbwxnhn1ob4q2ye.jpg",
          public_id: "Igatha/Public/Meals/zpfqoxbwxnhn1ob4q2ye",
          _id: "68645ea734909fe9002c3899",
          id: "68645ea734909fe9002c3899",
        },
      ],
      minimumOrderQuantity: 12,
      kitchenData: {
        _id: "6863abd9a40545a0923e2590",
        name: "Kitchen 0",
        role: "Kitchen",
        rating: 0,
      },
      id: "68645ea734909fe9002c3895",
    },
    {
      _id: "6863c792397b111f911c70bb",
      kitchenId: "6863abd9a40545a0923e2590",
      title: "وجبة كبسة",
      slug: "وجبة-كبسة",
      desc: "وجبة كبسة مكونة من رز, لحمة بقري, سلطة, ملوخية. يوجد أكثر من نوع منها كبسة بالفراخ, لحم ضان و لحم بط",
      appliedPrice: 70,
      images: [
        {
          secure_url:
            "https://res.cloudinary.com/dcgq0qrza/image/upload/v1751369613/Igatha/Public/Meals/rttfq3kl5t9uwwdanub2.jpg",
          public_id: "Igatha/Public/Meals/rttfq3kl5t9uwwdanub2",
          _id: "6863c792397b111f911c70bc",
          id: "6863c792397b111f911c70bc",
        },
        {
          secure_url:
            "https://res.cloudinary.com/dcgq0qrza/image/upload/v1751369614/Igatha/Public/Meals/fq723dgd5mxtded3bcwt.jpg",
          public_id: "Igatha/Public/Meals/fq723dgd5mxtded3bcwt",
          _id: "6863c792397b111f911c70bd",
          id: "6863c792397b111f911c70bd",
        },
        {
          secure_url:
            "https://res.cloudinary.com/dcgq0qrza/image/upload/v1751369616/Igatha/Public/Meals/uszlut0zql67l2iq1s9t.jpg",
          public_id: "Igatha/Public/Meals/uszlut0zql67l2iq1s9t",
          _id: "6863c792397b111f911c70be",
          id: "6863c792397b111f911c70be",
        },
        {
          secure_url:
            "https://res.cloudinary.com/dcgq0qrza/image/upload/v1751369617/Igatha/Public/Meals/tdwfu8yi8reuzhvai98n.jpg",
          public_id: "Igatha/Public/Meals/tdwfu8yi8reuzhvai98n",
          _id: "6863c792397b111f911c70bf",
          id: "6863c792397b111f911c70bf",
        },
      ],
      minimumOrderQuantity: 15,
      kitchenData: {
        _id: "6863abd9a40545a0923e2590",
        name: "Kitchen 0",
        role: "Kitchen",
        rating: 0,
      },
      id: "6863c792397b111f911c70bb",
    },
    {
      _id: "6864623034909fe9002c3ba3",
      kitchenId: "6863abd9a40545a0923e2590",
      title: "وجبة 2",
      slug: "وجبة-2",
      desc: "وجبة فاخرة من الآخر",
      appliedPrice: 47.5,
      images: [
        {
          secure_url:
            "https://res.cloudinary.com/dcgq0qrza/image/upload/v1751409194/Igatha/Public/Meals/hqe5exf8hfjv2iiyn8os.jpg",
          public_id: "Igatha/Public/Meals/hqe5exf8hfjv2iiyn8os",
          _id: "6864623034909fe9002c3ba4",
          id: "6864623034909fe9002c3ba4",
        },
        {
          secure_url:
            "https://res.cloudinary.com/dcgq0qrza/image/upload/v1751409195/Igatha/Public/Meals/a2kvspnqgl6weovf8inm.jpg",
          public_id: "Igatha/Public/Meals/a2kvspnqgl6weovf8inm",
          _id: "6864623034909fe9002c3ba5",
          id: "6864623034909fe9002c3ba5",
        },
        {
          secure_url:
            "https://res.cloudinary.com/dcgq0qrza/image/upload/v1751409197/Igatha/Public/Meals/fby3qxaczvpwtikq0wjj.jpg",
          public_id: "Igatha/Public/Meals/fby3qxaczvpwtikq0wjj",
          _id: "6864623034909fe9002c3ba6",
          id: "6864623034909fe9002c3ba6",
        },
        {
          secure_url:
            "https://res.cloudinary.com/dcgq0qrza/image/upload/v1751409198/Igatha/Public/Meals/mtbd8nibwzqcgpdpjhsz.jpg",
          public_id: "Igatha/Public/Meals/mtbd8nibwzqcgpdpjhsz",
          _id: "6864623034909fe9002c3ba7",
          id: "6864623034909fe9002c3ba7",
        },
      ],
      minimumOrderQuantity: 20,
      kitchenData: {
        _id: "6863abd9a40545a0923e2590",
        name: "Kitchen 0",
        role: "Kitchen",
        rating: 0,
      },
      id: "6864623034909fe9002c3ba3",
    },
  ],
  id: "6864b606dd841627c8258790",
};

export default function CartPage() {
  const cart = useSelector((state) => state.mealsCart.cart);

  const cartData = cart?.meals ?? [];

  // Calculate total price
  const totalPrice = cartData.reduce(
    (sum, item) => sum + item.price * (item.quantity || 1),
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

        {cartData.length > 0 && (
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              const res = await deleteCampaignCartAction();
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
              <span>{cartData.length}</span>
            </div>

            <ul className="border-b border-b-gray-700 pb-2">
              {cart.meals.map((meal) => (
                <li key={meal.id} className="flex items-center justify-between">
                  <span>
                    {meal.quantity === 1
                      ? "وجبة واحد"
                      : meal.quantity === 2
                      ? "وجبتان"
                      : meal.quantity <= 10
                      ? `${meal.quantity} وجبات`
                      : `${meal.quantity} وجبة`}
                  </span>
                  <span>بسعر {meal.price} ر.س</span>
                </li>
              ))}
            </ul>

            <div className="flex items-center justify-between text-secondary-800 font-medium">
              <span>الإجمالي:</span>
              <span className="text-xl text-primary-600 font-bold">
                {totalPrice.toFixed(2)} ر.س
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
  const { pending } = useFormStatus();

  return (
    <Button type="danger_border" size="md" disabled={pending} rounded="full">
      إفراغ السلة
    </Button>
  );
}
