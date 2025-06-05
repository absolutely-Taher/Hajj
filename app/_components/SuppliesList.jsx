"use client";

import SuppliesItem from "./SuppliesItem";

function SuppliesList({ products }) {
  // const _products = useSelector((state) => state.products.products);

  // console.log(_products);

  return (
    <div className="mb-4">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-bold text-secondary-800">
          التوريدات المتاحة
        </h2>
        <span className="text-sm text-gray-500">
          إجمالي: {products.length}{" "}
          {products.length === 1 ? "توريد" : "توريدات"}
        </span>
      </div>

      {products.length === 0 ? (
        <div className="bg-white rounded-lg p-8 text-center shadow-sm">
          <p className="text-lg text-secondary-800">
            لا توجد توريدات تطابق معايير البحث
          </p>
          <p className="text-sm text-gray-500 mt-2">
            يرجى تغيير معايير البحث أو الفلترة وإعادة المحاولة
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {products.map((supply) => (
            <SuppliesItem key={supply.id} supply={supply} />
          ))}
        </div>
      )}
    </div>
  );
}

export default SuppliesList;
