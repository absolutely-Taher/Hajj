"use client";

import FiltersAndSorters from "@/app/_components/FiltersAndSorters";
import Pagination from "@/app/_components/Pagination";
import ProductsList from "@/app/_components/ProductsList";
import { useSearchParams } from "next/navigation";
import { useSelector } from "react-redux";

export default function Page() {
  const products = useSelector((state) => state.products.products);
  const minPrice = Math.min(...products.map((m) => m.appliedPrice));
  const maxPrice = Math.max(...products.map((m) => m.appliedPrice));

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

  const itemsPerPage = 3;
  const currentPage = searchParams.get("page");
  const page = Number(currentPage) || 1;
  const totalPages = Math.ceil(sortedProducts.length / itemsPerPage);
  const paginatedProducts = sortedProducts.slice(
    (page - 1) * itemsPerPage,
    page * itemsPerPage
  );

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

      <ProductsList products={paginatedProducts} />
      <Pagination
        totalPages={totalPages}
        totalItems={sortedProducts.length}
        itemsPerPage={itemsPerPage}
        className="mt-4"
      />
    </div>
  );
}
