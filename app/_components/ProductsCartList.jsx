import { groupCartItemsBySupplier } from "../_lib/utils/helpers";
import ProductsCartListItem from "./ProductsCartListItem";

function ProductsCartList({ cart, onClick }) {
  const groupedSuppliers = groupCartItemsBySupplier(cart);

  return (
    <div className="divide-y">
      {groupedSuppliers.map((supplierGroup) => (
        <div key={supplierGroup.supplier._id} className="py-2">
          {/* Supplier Header */}
          <div className="px-3 py-1 bg-gray-50 border-b border-gray-100">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-primary-700">
                {supplierGroup.supplier.name}
              </span>
              <span className="text-xs text-gray-500">
                {supplierGroup.items.length}{" "}
                {supplierGroup.items.length === 1 ? "منتج" : "منتجات"}
              </span>
            </div>
          </div>

          {/* Supplier Items */}
          <ul className="divide-y divide-gray-100">
            {supplierGroup.items.map((item) => (
              <ProductsCartListItem
                key={item.id}
                item={item}
                product={item}
                onClick={onClick}
              />
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export default ProductsCartList;
