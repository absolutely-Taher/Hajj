import AddEditProductForm from "@/app/_components/AddEditProductForm";
import ImageSlider from "@/app/_components/ImageSlider";
import { getProduct } from "@/app/_lib/api/productAPI";
import {
  faArrowLeft,
  faBoxesPacking,
  faBoxOpen,
  faCalendar,
  faCreditCard,
  faSackDollar,
  faStar,
  faUser,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";

export default async function Page({ params }) {
  const { productID } = await params;

  const response = await getProduct(productID);
  const product = response.data;
  const images = product.images.map((image) => image.secure_url);
  const supplier = product.supplierData;

  return (
    <main className="rtl mb-8 mt-3">
      {/* Breadcrumb */}
      <nav className="flex items-center mb-6 text-sm" aria-label="breadcrumb">
        <Link
          href="/kitchen/supplies"
          className="text-primary-500 flex items-center hover:underline"
        >
          <FontAwesomeIcon icon={faArrowLeft} className="ml-1" />
          العودة إلى قائمة المنتجات
        </Link>
      </nav>

      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Images and Main Info */}
        <article className="lg:col-span-2">
          {/* Image Gallery */}
          <header className="mb-6">
            <ImageSlider images={images} discount={product.discount} />
          </header>

          {/* Product Description */}
          <section className="bg-white rounded-lg shadow-sm mb-6">
            <h2 className="border-b border-gray-200 py-4 px-6 text-xl font-medium relative text-primary-500">
              وصف المنتج
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary-500"></span>
            </h2>
            <div className="p-6">
              <p className="text-secondary-700 leading-relaxed mb-4">
                {product.desc}
              </p>
              <dl className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <dt className="text-sm text-gray-500 mb-1 flex items-center gap-1">
                    <FontAwesomeIcon
                      icon={faBoxesPacking}
                      className="text-primary-400"
                    />{" "}
                    الكمية المتوفرة
                  </dt>
                  <dd className="font-medium text-secondary-800">
                    {product.stock} وحدة
                  </dd>
                </div>
                <div>
                  <dt className="text-sm text-gray-500 mb-1 flex items-center gap-1">
                    <FontAwesomeIcon
                      icon={faBoxOpen}
                      className="text-primary-400"
                    />{" "}
                    الحد الأدنى للطلب
                  </dt>
                  <dd className="font-medium text-secondary-800">
                    {product.minimumOrderQuantity === 1
                      ? "وحدة واحدة"
                      : product.minimumOrderQuantity === 2
                      ? "وحدتين"
                      : product.minimumOrderQuantity > 2
                      ? `${product.minimumOrderQuantity} وحدات`
                      : `${product.minimumOrderQuantity} وحدة`}
                  </dd>
                </div>
                <div>
                  <dt className="text-sm text-gray-500 mb-1 flex items-center gap-1">
                    <FontAwesomeIcon
                      icon={faSackDollar}
                      className="text-primary-400"
                    />{" "}
                    تم البيع
                  </dt>
                  <dd className="font-medium text-secondary-800">
                    {product.saleCounter} وحدة
                  </dd>
                </div>
              </dl>
            </div>
          </section>
        </article>

        {/* Product Details Card */}
        <aside className="bg-white rounded-lg shadow-sm p-6 mb-6 flex flex-col gap-3 h-fit">
          <header>
            <h1 className="text-2xl font-bold text-secondary-800 mb-1">
              {product.title}
            </h1>
            <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
              <FontAwesomeIcon icon={faUser} className="text-primary-400" />
              <span>{supplier?.name || "مورد مجهول"}</span>
              {supplier?.rating !== undefined && (
                <span className="flex items-center gap-1 text-yellow-500 ml-2">
                  <FontAwesomeIcon icon={faStar} />
                  <span className="text-xs">{supplier.rating.toFixed(1)}</span>
                </span>
              )}
            </div>
            <div className="text-xs text-gray-500 flex items-center gap-1">
              <FontAwesomeIcon icon={faCalendar} />
              <span>
                تاريخ الإضافة:{" "}
                {new Date(product.createdAt).toLocaleDateString("ar-SA")}
              </span>
            </div>
          </header>

          {/* Pricing */}
          <section className="flex flex-wrap items-center gap-2">
            {product.discount > 0 ? (
              <>
                <span className="text-2xl font-bold text-primary-600">
                  {product.appliedPrice.toFixed(2)} ر.س
                </span>
                <span className="text-gray-400 line-through">
                  {product.price.toFixed(2)} ر.س
                </span>
                <span className="text-sm text-primary-600">
                  ({product.discount}% خصم)
                </span>
              </>
            ) : (
              <span className="text-2xl font-bold text-primary-600">
                {product.appliedPrice.toFixed(2)} ر.س
              </span>
            )}
            <span className="text-sm text-gray-500">/ وحدة</span>
          </section>

          {/* Order Actions */}
          {/* <AddProductToCart productID={product.id} /> */}
          <AddEditProductForm product={product} />

          {/* Payment Methods */}
          <section className="mt-1 pt-4 border-t border-gray-200">
            <div className="text-sm text-gray-500 mb-2">طرق الدفع المقبولة</div>
            <div className="flex items-center gap-2">
              <FontAwesomeIcon icon={faCreditCard} className="text-gray-400" />
              <span className="text-sm text-gray-600">الدفع عند الاستلام</span>
            </div>
          </section>
        </aside>
      </section>
    </main>
  );
}
