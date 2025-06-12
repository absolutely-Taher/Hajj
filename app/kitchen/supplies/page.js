"use client";

import FiltersAndSorters from "@/app/_components/FiltersAndSorters";
import ProductsList from "@/app/_components/ProductsList";
import { useSearchParams } from "next/navigation";
import { useSelector } from "react-redux";

// Products List:
// {
//   _id: "682c4b9f4c5281f3f9984395",
//   supplierId: "6825a2d50d1c1398ecc68596",
//   title: "product 2 from supplier-0",
//   slug: "product-2-from-supplier-0",
//   desc: "منتج جامد كدا كدا",
//   price: 100,
//   discount: 0,
//   appliedPrice: 100,
//   images: [
//     {
//       secure_url:
//         "https://res.cloudinary.com/dcgq0qrza/image/upload/v1747733407/Igatha/Public/Products/ylubvxh0ybanglrzd7cr.jpg",
//       public_id: "Igatha/Public/Products/ylubvxh0ybanglrzd7cr",
//       _id: "682c4b9f4c5281f3f9984396",
//       id: "682c4b9f4c5281f3f9984396",
//     },
//   ],
//   stock: 910,
//   isActive: true,
//   isDeleted: false,
//   minimumOrderQuantity: 7,
//   saleCounter: 90,
//   createdAt: "2025-05-20T09:30:07.979Z",
//   updatedAt: "2025-05-20T12:34:28.273Z",
//   supplierData: {
//     _id: "6825a2d50d1c1398ecc68596",
//     name: "Supplier #0",
//     role: "Supplier",
//     rating: 0,
//   },
//   id: "682c4b9f4c5281f3f9984395",
// }

export default function Page() {
  const products = useSelector((state) => state.products.products);
  const minPrice = 1;
  const maxPrice = 250;

  const searchParams = useSearchParams();

  const minPriceFilter = searchParams.get("minPrice"); // 1 or 100
  const maxPriceFilter = searchParams.get("maxPrice"); // 200 or 1000
  const ratingFilter = searchParams.get("rating"); // 0 to 5
  const searchFilter = searchParams.get("search"); // title or description
  const sortBy = searchParams.get("sortBy"); // title-asc, title-desc, price-asc, price-desc, rating-asc, rating-desc

  let filteredProducts = products.filter(
    (product) =>
      (minPriceFilter ? product.appliedPrice >= minPriceFilter : true) &&
      (maxPriceFilter ? product.appliedPrice <= maxPriceFilter : true)
  );

  if (ratingFilter) {
    filteredProducts = products.filter(
      (product) => product.supplierData.rating >= ratingFilter
    );
  }

  if (searchFilter) {
    filteredProducts = filteredProducts.filter(
      (product) =>
        product.title.toLowerCase().includes(searchFilter.toLowerCase()) ||
        product.desc.toLowerCase().includes(searchFilter.toLowerCase())
    );
  }

  let sortedProducts = filteredProducts;
  if (sortBy) {
    let [field, direction] = sortBy.split("-");

    field = field === "price" ? "appliedPrice" : field;

    sortedProducts =
      field === "rating"
        ? filteredProducts.sort((a, b) =>
            direction === "asc"
              ? a.supplierData[field] - b.supplierData[field]
              : b.supplierData[field] - a.supplierData[field]
          )
        : filteredProducts.sort((a, b) =>
            direction === "asc" ? a[field] - b[field] : b[field] - a[field]
          );
  }

  return (
    <div className="mb-8 mt-3">
      <FiltersAndSorters
        includeSearch={true}
        sorters={[
          { value: "title-asc", label: "الإسم (من الأكبر)" },
          { value: "title-desc", label: "الإسم (من الأصغر)" },
          { value: "price-asc", label: "السعر (من الأكبر)" },
          { value: "price-desc", label: "السعر (من الأصغر)" },
          { value: "rating-asc", label: "التقييم (من الأكبر)" },
          { value: "rating-desc", label: "التقييم (من الأصغر)" },
        ]}
        price={{ min: minPrice, max: maxPrice }}
        ratings={true}
      />

      <ProductsList products={sortedProducts} />
    </div>
  );
}
