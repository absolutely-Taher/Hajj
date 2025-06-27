"use client";

import { useQueryState } from "nuqs";
import MealsOrdersListItem from "./MealsOrdersListItem";
import Pagination from "./Pagination";
import ProductsOrdersListItem from "./ProductsOrdersListItem";
import SurplusOrdersListItem from "./SurplusOrdersListItem";

function OrdersList({ orders }) {
  // Get filter and sort parameters from URL
  const [searchTerm] = useQueryState("search", { defaultValue: "" });
  const [category] = useQueryState("category", { defaultValue: "all" });
  const [status] = useQueryState("status", { defaultValue: "all" });
  const [minPrice] = useQueryState("minPrice", { defaultValue: 0 });
  const [maxPrice] = useQueryState("maxPrice", { defaultValue: 10000 });
  const [sortBy] = useQueryState("sortBy");

  // Pagination settings
  const itemsPerPage = 6;

  // Helper function to get order status from timeline
  const getOrderStatus = (order) => {
    if (!order?.suppliers?.length) {
      let status = "pending";

      for (let event = order.timeline.length - 1; event >= 0; event--) {
        if (order.timeline[event].isComplete) {
          status = order.timeline[event].status;
          break;
        }
      }

      return status;
    }
    if (!order.timeline || order.timeline.length === 0) return "pending";

    // Get the latest status from timeline
    const latestStatus = order.timeline[order.timeline.length - 1];
    return latestStatus.status;
  };

  // Helper function to get order type
  const getOrderType = (order) => {
    if (order.orderItems) return "meals";
    if (order.suppliers) return "products";
    if (order.images) return "surplus";
    return "unknown";
  };

  // Helper function to check if order matches search term
  const matchesSearch = (order) => {
    if (!searchTerm) return true;

    const searchLower = searchTerm.toLowerCase();

    // Search in order code
    if (order.orderCode?.toLowerCase().includes(searchLower)) return true;

    // Search in kitchen/supplier/campaign names
    if (order.kitchenData?.name?.toLowerCase().includes(searchLower))
      return true;
    if (order.campaignData?.name?.toLowerCase().includes(searchLower))
      return true;
    if (order.userData?.name?.toLowerCase().includes(searchLower)) return true;
    if (order.charityData?.name?.toLowerCase().includes(searchLower))
      return true;

    // Search in item titles
    if (order.orderItems) {
      return order.orderItems.some((item) =>
        item.title?.toLowerCase().includes(searchLower)
      );
    }

    // Search in surplus title/description
    if (order.title?.toLowerCase().includes(searchLower)) return true;
    if (order.description?.toLowerCase().includes(searchLower)) return true;

    return false;
  };

  // Filter orders based on criteria
  const filterOrders = (ordersList, type) => {
    return ordersList.filter((order) => {
      // Filter by category (order type)
      if (category !== "all" && type !== category) return false;

      // Filter by status
      if (status !== "all") {
        const orderStatus = getOrderStatus(order);
        if (orderStatus !== status) return false;
      }

      // Filter by price range
      const orderPrice = order.totalPrice || 0;
      if (orderPrice < minPrice || orderPrice > maxPrice) return false;

      // Filter by search term
      if (!matchesSearch(order)) return false;

      return true;
    });
  };

  // Apply filters to each order type
  const filteredMealsOrders = filterOrders(orders.mealsOrders || [], "meals");
  const filteredProductsOrders = filterOrders(
    orders.productsOrders || [],
    "products"
  );
  const filteredSurplusOrders = filterOrders(
    orders.surplusOrders || [],
    "surplus"
  );

  // Combine all filtered orders
  const allFilteredOrders = [
    ...filteredMealsOrders.map((order) => ({ ...order, type: "meals" })),
    ...filteredProductsOrders.map((order) => ({ ...order, type: "products" })),
    ...filteredSurplusOrders.map((order) => ({ ...order, type: "surplus" })),
  ];

  // Sort orders
  const sortOrders = (ordersList) => {
    if (!sortBy) return ordersList;

    return [...ordersList].sort((a, b) => {
      switch (sortBy) {
        case "newest":
          return new Date(b.createdAt) - new Date(a.createdAt);
        case "oldest":
          return new Date(a.createdAt) - new Date(b.createdAt);
        case "price_high":
          return (b.totalPrice || 0) - (a.totalPrice || 0);
        case "price_low":
          return (a.totalPrice || 0) - (b.totalPrice || 0);
        case "status":
          return getOrderStatus(a).localeCompare(getOrderStatus(b));
        case "type":
          return a.type.localeCompare(b.type);
        default:
          return 0;
      }
    });
  };

  const sortedOrders = sortOrders(allFilteredOrders);

  // Pagination calculations
  const totalItems = sortedOrders.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);

  // Get current page from URL or default to 1
  const [currentPage] = useQueryState("page", { defaultValue: "1" });
  const pageNumber = parseInt(currentPage) || 1;

  // Get items for current page
  const startIndex = (pageNumber - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentPageOrders = sortedOrders.slice(startIndex, endIndex);

  // Render order item based on type
  const renderOrderItem = (order) => {
    switch (order.type) {
      case "meals":
        return <MealsOrdersListItem key={order.id} order={order} />;
      case "products":
        return <ProductsOrdersListItem key={order.id} order={order} />;
      case "surplus":
        return <SurplusOrdersListItem key={order.id} order={order} />;
      default:
        return null;
    }
  };

  return (
    <div>
      {/* Results count */}
      <div className="mb-4 text-sm text-gray-600">
        تم العثور على {totalItems} طلب
        {(searchTerm ||
          category !== "all" ||
          status !== "all" ||
          minPrice > 0 ||
          maxPrice < 10000) && (
          <span className="text-gray-400"> (مع الفلاتر المطبقة)</span>
        )}
      </div>

      {/* Orders list */}
      {currentPageOrders.length > 0 ? (
        <>
          <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 mb-6">
            {currentPageOrders.map(renderOrderItem)}
          </ul>

          {/* Pagination */}
          <Pagination
            totalPages={totalPages}
            totalItems={totalItems}
            itemsPerPage={itemsPerPage}
            pageParam="page"
          />
        </>
      ) : (
        <div className="text-center py-12">
          <div className="text-gray-500 text-lg mb-2">لا توجد طلبات</div>
          <div className="text-gray-400 text-sm">
            {searchTerm ||
            category !== "all" ||
            status !== "all" ||
            minPrice > 0 ||
            maxPrice < 10000
              ? "جرب تغيير الفلاتر المطبقة"
              : "لا توجد طلبات متاحة حالياً"}
          </div>
        </div>
      )}
    </div>
  );
}

export default OrdersList;
