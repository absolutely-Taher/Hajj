import {
  faCheckCircle,
  faClockRotateLeft,
  faTruck,
} from "@fortawesome/free-solid-svg-icons";

// Function to group cart items by supplier
export function groupCartItemsBySupplier(cart) {
  if (!cart?.products || !cart?.productsData) return [];

  // Create a map to group items by supplier
  const supplierMap = {};

  cart.products.forEach((item, index) => {
    const productData = cart.productsData[index];
    if (!productData) return;

    const supplierId = productData.supplierId;
    const supplierData = productData.supplierData;

    if (!supplierMap[supplierId]) {
      supplierMap[supplierId] = {
        supplier: supplierData,
        items: [],
      };
    }

    // Combine cart item with product data
    const combinedItem = {
      ...item,
      supplierId: productData.supplierId,
      title: productData.title,
      slug: productData.slug,
      desc: productData.desc,
      appliedPrice: productData.appliedPrice,
      images: productData.images,
      minimumOrderQuantity: productData.minimumOrderQuantity,
      supplierData: productData.supplierData,
    };

    supplierMap[supplierId].items.push(combinedItem);
  });

  return Object.values(supplierMap);
}

// Status badge colors and text
export const getStatusInfo = (status) => {
  switch (status) {
    case "pending":
      return {
        color: "bg-yellow-100 text-yellow-700",
        icon: faClockRotateLeft,
        text: "قيد الانتظار",
      };
    case "shipped":
      return {
        color: "bg-blue-100 text-blue-700",
        icon: faTruck,
        text: "خارج للتوصيل",
      };
    case "delivered":
      return {
        color: "bg-green-100 text-green-700",
        icon: faCheckCircle,
        text: "تم التسليم",
      };
    default:
      return {
        color: "bg-gray-100 text-gray-700",
        icon: faClockRotateLeft,
        text: "قيد الانتظار",
      };
  }
};
