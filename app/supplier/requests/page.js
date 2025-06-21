"use client";

import FiltersAndSoretrs from "@/app/_components/FiltersAndSorters";
import SupplierRequestsList from "@/app/_components/SupplierRequestsList";
import { useSearchParams } from "next/navigation";
import { useSelector } from "react-redux";

// const requests = [
//   {
//     _id: "6855d557416b9eb22cc1329e",
//     orderId: "6855d556416b9eb22cc13294",
//     supplierId: "6825a2d50d1c1398ecc68596",
//     orderItems: [
//       {
//         image: {
//           secure_url:
//             "https://res.cloudinary.com/dcgq0qrza/image/upload/v1747733407/Igatha/Public/Products/ylubvxh0ybanglrzd7cr.jpg",
//           public_id: "Igatha/Public/Products/ylubvxh0ybanglrzd7cr",
//         },
//         productId: "682c4b9f4c5281f3f9984395",
//         title: "product 2 from supplier-0",
//         slug: "product-2-from-supplier-0",
//         price: 100,
//         quantity: 7,
//         note: "",
//         _id: "6855d557416b9eb22cc1329f",
//         id: "6855d557416b9eb22cc1329f",
//       },
//     ],
//     totalPrice: 700,
//     status: "pending",
//     createdAt: "2025-06-20T21:40:39.108Z",
//     updatedAt: "2025-06-20T21:40:39.108Z",
//     supplierData: null,
//     orderData: {
//       _id: "6855d556416b9eb22cc13294",
//       orderCode: "599546",
//       kitchenId: "682c5bc1d018cafe0a7a36ef",
//       shippingAddressId: "684529254770de5981fe2d79",
//       orderItems: [
//         {
//           image: {
//             secure_url:
//               "https://res.cloudinary.com/dcgq0qrza/image/upload/v1747733407/Igatha/Public/Products/ylubvxh0ybanglrzd7cr.jpg",
//             public_id: "Igatha/Public/Products/ylubvxh0ybanglrzd7cr",
//           },
//           productId: "682c4b9f4c5281f3f9984395",
//           supplierId: "6825a2d50d1c1398ecc68596",
//           title: "product 2 from supplier-0",
//           slug: "product-2-from-supplier-0",
//           price: 100,
//           quantity: 7,
//           note: "",
//           _id: "6855d556416b9eb22cc13295",
//           id: "6855d556416b9eb22cc13295",
//         },
//       ],
//       subtotalPrice: 700,
//       shippingPrice: 0,
//       totalPrice: 700,
//       timeline: [
//         {
//           status: "pending",
//           occuredAt: "2025-06-20T21:40:38.936Z",
//           _id: "6855d556416b9eb22cc13296",
//           id: "6855d556416b9eb22cc13296",
//         },
//       ],
//       isPaid: false,
//       createdAt: "2025-06-20T21:40:38.939Z",
//       updatedAt: "2025-06-20T21:40:38.939Z",
//       kitchenData: {
//         _id: "682c5bc1d018cafe0a7a36ef",
//         name: "Kitchen #0",
//         role: "Kitchen",
//         rating: 0,
//       },
//       shippingAddressData: {
//         _id: "684529254770de5981fe2d79",
//         userId: "682c5bc1d018cafe0a7a36ef",
//         first_name: "Ahmed",
//         last_name: "Ramadan",
//         phone_number: "01020187993",
//         apartment: "1",
//         floor: "2",
//         building: "2",
//         street: "9",
//         city: "Mecca",
//         state: "Mecca",
//         postal_code: "12345",
//         createdAt: "2025-06-08T06:09:41.183Z",
//         updatedAt: "2025-06-08T06:46:30.495Z",
//         id: "684529254770de5981fe2d79",
//       },
//       id: "6855d556416b9eb22cc13294",
//     },
//     id: "6855d557416b9eb22cc1329e",
//   },
//   {
//     _id: "68557237416b9eb22cc06ab0",
//     orderId: "68557237416b9eb22cc06aa6",
//     supplierId: "6825a2d50d1c1398ecc68596",
//     orderItems: [
//       {
//         image: {
//           secure_url:
//             "https://res.cloudinary.com/dcgq0qrza/image/upload/v1747733407/Igatha/Public/Products/ylubvxh0ybanglrzd7cr.jpg",
//           public_id: "Igatha/Public/Products/ylubvxh0ybanglrzd7cr",
//         },
//         productId: "682c4b9f4c5281f3f9984395",
//         title: "product 2 from supplier-0",
//         slug: "product-2-from-supplier-0",
//         price: 100,
//         quantity: 9,
//         note: "ملاحظة!!!!",
//         _id: "68557237416b9eb22cc06ab1",
//         id: "68557237416b9eb22cc06ab1",
//       },
//     ],
//     totalPrice: 900,
//     status: "pending",
//     createdAt: "2025-06-20T14:37:43.690Z",
//     updatedAt: "2025-06-20T14:37:43.690Z",
//     supplierData: null,
//     orderData: {
//       _id: "68557237416b9eb22cc06aa6",
//       orderCode: "338780",
//       kitchenId: "682c5bc1d018cafe0a7a36ef",
//       shippingAddressId: "684530e44770de5981fe3723",
//       orderItems: [
//         {
//           image: {
//             secure_url:
//               "https://res.cloudinary.com/dcgq0qrza/image/upload/v1747733407/Igatha/Public/Products/ylubvxh0ybanglrzd7cr.jpg",
//             public_id: "Igatha/Public/Products/ylubvxh0ybanglrzd7cr",
//           },
//           productId: "682c4b9f4c5281f3f9984395",
//           supplierId: "6825a2d50d1c1398ecc68596",
//           title: "product 2 from supplier-0",
//           slug: "product-2-from-supplier-0",
//           price: 100,
//           quantity: 9,
//           note: "ملاحظة!!!!",
//           _id: "68557237416b9eb22cc06aa7",
//           id: "68557237416b9eb22cc06aa7",
//         },
//       ],
//       subtotalPrice: 900,
//       shippingPrice: 0,
//       totalPrice: 900,
//       timeline: [
//         {
//           status: "pending",
//           occuredAt: "2025-06-20T14:37:43.516Z",
//           _id: "68557237416b9eb22cc06aa8",
//           id: "68557237416b9eb22cc06aa8",
//         },
//       ],
//       isPaid: false,
//       createdAt: "2025-06-20T14:37:43.519Z",
//       updatedAt: "2025-06-20T14:37:43.519Z",
//       kitchenData: {
//         _id: "682c5bc1d018cafe0a7a36ef",
//         name: "Kitchen #0",
//         role: "Kitchen",
//         rating: 0,
//       },
//       shippingAddressData: {
//         _id: "684530e44770de5981fe3723",
//         userId: "682c5bc1d018cafe0a7a36ef",
//         first_name: "عبدالرحمن",
//         last_name: "محمد",
//         phone_number: "01020348458",
//         apartment: "5",
//         floor: "2",
//         building: "4",
//         street: "البوابة",
//         city: "المدينة",
//         state: "مكة",
//         postal_code: "61681",
//         createdAt: "2025-06-08T06:42:44.565Z",
//         updatedAt: "2025-06-08T06:42:44.565Z",
//         id: "684530e44770de5981fe3723",
//       },
//       id: "68557237416b9eb22cc06aa6",
//     },
//     id: "68557237416b9eb22cc06ab0",
//   },
//   {
//     _id: "68532eb891f95e180de79bfb",
//     orderId: "68532eb891f95e180de79bef",
//     supplierId: "6825a2d50d1c1398ecc68596",
//     orderItems: [
//       {
//         image: {
//           secure_url:
//             "https://res.cloudinary.com/dcgq0qrza/image/upload/v1747733321/Igatha/Public/Products/s2y6fu34dqikuvw7gbqs.jpg",
//           public_id: "Igatha/Public/Products/s2y6fu34dqikuvw7gbqs",
//         },
//         productId: "682c4b4a4c5281f3f998438e",
//         title: "product 1 from supplier-0",
//         slug: "product-1-from-supplier-0",
//         price: 100,
//         quantity: 7,
//         note: "",
//         _id: "68532eb891f95e180de79bfc",
//         id: "68532eb891f95e180de79bfc",
//       },
//       {
//         image: {
//           secure_url:
//             "https://res.cloudinary.com/dcgq0qrza/image/upload/v1747733414/Igatha/Public/Products/oyhr6ckpmq9o1iiqntcn.jpg",
//           public_id: "Igatha/Public/Products/oyhr6ckpmq9o1iiqntcn",
//         },
//         productId: "682c4ba64c5281f3f998439c",
//         title: "product 3 from supplier-0",
//         slug: "product-3-from-supplier-0",
//         price: 100,
//         quantity: 7,
//         note: "Note",
//         _id: "68532eb891f95e180de79bfd",
//         id: "68532eb891f95e180de79bfd",
//       },
//     ],
//     totalPrice: 1400,
//     status: "pending",
//     createdAt: "2025-06-18T21:25:12.822Z",
//     updatedAt: "2025-06-18T21:25:12.822Z",
//     supplierData: null,
//     orderData: {
//       _id: "68532eb891f95e180de79bef",
//       orderCode: "709071",
//       kitchenId: "682c5bc1d018cafe0a7a36ef",
//       shippingAddressId: "684529254770de5981fe2d79",
//       orderItems: [
//         {
//           image: {
//             secure_url:
//               "https://res.cloudinary.com/dcgq0qrza/image/upload/v1747733321/Igatha/Public/Products/s2y6fu34dqikuvw7gbqs.jpg",
//             public_id: "Igatha/Public/Products/s2y6fu34dqikuvw7gbqs",
//           },
//           productId: "682c4b4a4c5281f3f998438e",
//           supplierId: "6825a2d50d1c1398ecc68596",
//           title: "product 1 from supplier-0",
//           slug: "product-1-from-supplier-0",
//           price: 100,
//           quantity: 7,
//           note: "",
//           _id: "68532eb891f95e180de79bf0",
//           id: "68532eb891f95e180de79bf0",
//         },
//         {
//           image: {
//             secure_url:
//               "https://res.cloudinary.com/dcgq0qrza/image/upload/v1747733414/Igatha/Public/Products/oyhr6ckpmq9o1iiqntcn.jpg",
//             public_id: "Igatha/Public/Products/oyhr6ckpmq9o1iiqntcn",
//           },
//           productId: "682c4ba64c5281f3f998439c",
//           supplierId: "6825a2d50d1c1398ecc68596",
//           title: "product 3 from supplier-0",
//           slug: "product-3-from-supplier-0",
//           price: 100,
//           quantity: 7,
//           note: "Note",
//           _id: "68532eb891f95e180de79bf1",
//           id: "68532eb891f95e180de79bf1",
//         },
//       ],
//       subtotalPrice: 1400,
//       shippingPrice: 0,
//       totalPrice: 1400,
//       timeline: [
//         {
//           status: "pending",
//           occuredAt: "2025-06-18T21:25:12.637Z",
//           _id: "68532eb891f95e180de79bf2",
//           id: "68532eb891f95e180de79bf2",
//         },
//       ],
//       isPaid: false,
//       createdAt: "2025-06-18T21:25:12.639Z",
//       updatedAt: "2025-06-18T21:25:12.639Z",
//       kitchenData: {
//         _id: "682c5bc1d018cafe0a7a36ef",
//         name: "Kitchen #0",
//         role: "Kitchen",
//         rating: 0,
//       },
//       shippingAddressData: {
//         _id: "684529254770de5981fe2d79",
//         userId: "682c5bc1d018cafe0a7a36ef",
//         first_name: "Ahmed",
//         last_name: "Ramadan",
//         phone_number: "01020187993",
//         apartment: "1",
//         floor: "2",
//         building: "2",
//         street: "9",
//         city: "Mecca",
//         state: "Mecca",
//         postal_code: "12345",
//         createdAt: "2025-06-08T06:09:41.183Z",
//         updatedAt: "2025-06-08T06:46:30.495Z",
//         id: "684529254770de5981fe2d79",
//       },
//       id: "68532eb891f95e180de79bef",
//     },
//     id: "68532eb891f95e180de79bfb",
//   },
// ];

export default function Page() {
  const requests = useSelector((state) => state.requests.requests);
  const searchParams = useSearchParams();

  // Get filter parameters
  const minPriceFilter = searchParams.get("minPrice");
  const maxPriceFilter = searchParams.get("maxPrice");
  const statusFilter = searchParams.get("status");
  const searchFilter = searchParams.get("search");
  const sortBy = searchParams.get("sortBy");

  // Filter and sort the requests
  let filteredRequests = requests;

  // Filter by status
  if (statusFilter && statusFilter !== "all") {
    filteredRequests = filteredRequests.filter(
      (request) => request.status === statusFilter
    );
  }

  // Filter by price
  if (minPriceFilter) {
    filteredRequests = filteredRequests.filter(
      (request) => request.totalPrice >= Number(minPriceFilter)
    );
  }
  if (maxPriceFilter) {
    filteredRequests = filteredRequests.filter(
      (request) => request.totalPrice <= Number(maxPriceFilter)
    );
  }

  // Filter by search
  if (searchFilter && searchFilter.trim() !== "") {
    const search = searchFilter.trim().toLowerCase();
    filteredRequests = filteredRequests.filter((request) => {
      return (
        request.orderData?.orderCode?.toLowerCase().includes(search) ||
        request.orderData?.kitchenData?.name?.toLowerCase().includes(search) ||
        request.orderItems?.some((item) =>
          item.title?.toLowerCase().includes(search)
        )
      );
    });
  }

  // Sort requests
  if (sortBy) {
    if (sortBy === "date_desc") {
      filteredRequests = filteredRequests.sort(
        (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
      );
    } else if (sortBy === "date_asc") {
      filteredRequests = filteredRequests.sort(
        (a, b) => new Date(a.createdAt) - new Date(b.createdAt)
      );
    } else if (sortBy === "price_desc") {
      filteredRequests = filteredRequests.sort(
        (a, b) => b.totalPrice - a.totalPrice
      );
    } else if (sortBy === "price_asc") {
      filteredRequests = filteredRequests.sort(
        (a, b) => a.totalPrice - b.totalPrice
      );
    }
  }

  // Calculate price range for filters
  const prices = requests.map((r) => r.totalPrice);
  const priceRange = {
    min: Math.min(...prices),
    max: Math.max(...prices),
  };

  return (
    <div className="rtl mb-8 mt-3">
      <h1 className="text-2xl font-bold text-primary-500 mb-6">
        طلبات التوريد
      </h1>

      {/* Filters Header */}
      <FiltersAndSoretrs
        includeSearch={true}
        statuses={[
          { value: "all", label: "جميع الحالات" },
          { value: "pending", label: "قيد الانتظار" },
          { value: "shipped", label: "خارج للتوصيل" },
          { value: "delivered", label: "تم التسليم" },
        ]}
        price={priceRange}
        sorters={[
          { value: "date_desc", label: "الأحدث أولاً" },
          { value: "date_asc", label: "الأقدم أولاً" },
          { value: "price_desc", label: "الأعلى سعراً" },
          { value: "price_asc", label: "الأقل سعراً" },
        ]}
      />

      {/* Supply Requests List */}
      <SupplierRequestsList requests={filteredRequests} />
    </div>
  );
}
