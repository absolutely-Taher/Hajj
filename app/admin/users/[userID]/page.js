import Button from "@/app/_components/Button";
import { getUser } from "@/app/_lib/api/adminAPI";
import { getKitchenMeals } from "@/app/_lib/api/mealsAPI";
import { getSupplierProducts } from "@/app/_lib/api/productAPI";
import { getUserSurplus } from "@/app/_lib/api/surplusAPI";
import {
  faChevronLeft,
  faDollarSign,
  faEnvelope,
  faFilePdf,
  faHandHoldingHeart,
  faImage,
  faMapMarkerAlt,
  faPhone,
  faStar,
  faUser,
  faUsers,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { format } from "date-fns";
import Image from "next/image";
import Link from "next/link";

// const products = [
//   {
//     _id: "682c4b4a4c5281f3f998438e",
//     supplierId: "6825a2d50d1c1398ecc68596",
//     title: "product 1 from supplier-0",
//     slug: "product-1-from-supplier-0",
//     desc: "منتج جامد كدا كدا",
//     price: 100,
//     discount: 0,
//     appliedPrice: 100,
//     images: [
//       {
//         secure_url:
//           "https://res.cloudinary.com/dcgq0qrza/image/upload/v1747733321/Igatha/Public/Products/s2y6fu34dqikuvw7gbqs.jpg",
//         public_id: "Igatha/Public/Products/s2y6fu34dqikuvw7gbqs",
//         _id: "682c4b4a4c5281f3f998438f",
//         id: "682c4b4a4c5281f3f998438f",
//       },
//     ],
//     stock: 841,
//     isActive: true,
//     isDeleted: false,
//     minimumOrderQuantity: 7,
//     saleCounter: 159,
//     createdAt: "2025-05-20T09:28:42.263Z",
//     updatedAt: "2025-06-22T07:44:22.993Z",
//     supplierData: {
//       _id: "6825a2d50d1c1398ecc68596",
//       name: "Supplier #0",
//       role: "Supplier",
//       rating: 0,
//     },
//     id: "682c4b4a4c5281f3f998438e",
//   },
//   {
//     _id: "682c4b9f4c5281f3f9984395",
//     supplierId: "6825a2d50d1c1398ecc68596",
//     title: "product 2 from supplier-0",
//     slug: "product-2-from-supplier-0",
//     desc: "منتج جامد كدا كدا",
//     price: 100,
//     discount: 0,
//     appliedPrice: 100,
//     images: [
//       {
//         secure_url:
//           "https://res.cloudinary.com/dcgq0qrza/image/upload/v1747733407/Igatha/Public/Products/ylubvxh0ybanglrzd7cr.jpg",
//         public_id: "Igatha/Public/Products/ylubvxh0ybanglrzd7cr",
//         _id: "682c4b9f4c5281f3f9984396",
//         id: "682c4b9f4c5281f3f9984396",
//       },
//     ],
//     stock: 845,
//     isActive: true,
//     isDeleted: false,
//     minimumOrderQuantity: 7,
//     saleCounter: 155,
//     createdAt: "2025-05-20T09:30:07.979Z",
//     updatedAt: "2025-06-20T21:40:39.452Z",
//     supplierData: {
//       _id: "6825a2d50d1c1398ecc68596",
//       name: "Supplier #0",
//       role: "Supplier",
//       rating: 0,
//     },
//     id: "682c4b9f4c5281f3f9984395",
//   },
//   {
//     _id: "682c4ba64c5281f3f998439c",
//     supplierId: "6825a2d50d1c1398ecc68596",
//     title: "product 3 from supplier-0",
//     slug: "product-3-from-supplier-0",
//     desc: "منتج جامد كدا كدا",
//     price: 100,
//     discount: 0,
//     appliedPrice: 100,
//     images: [
//       {
//         secure_url:
//           "https://res.cloudinary.com/dcgq0qrza/image/upload/v1747733414/Igatha/Public/Products/oyhr6ckpmq9o1iiqntcn.jpg",
//         public_id: "Igatha/Public/Products/oyhr6ckpmq9o1iiqntcn",
//         _id: "682c4ba64c5281f3f998439d",
//         id: "682c4ba64c5281f3f998439d",
//       },
//     ],
//     stock: 944,
//     isActive: true,
//     isDeleted: false,
//     minimumOrderQuantity: 7,
//     saleCounter: 56,
//     createdAt: "2025-05-20T09:30:14.854Z",
//     updatedAt: "2025-06-21T15:35:19.631Z",
//     supplierData: {
//       _id: "6825a2d50d1c1398ecc68596",
//       name: "Supplier #0",
//       role: "Supplier",
//       rating: 0,
//     },
//     id: "682c4ba64c5281f3f998439c",
//   },
//   {
//     _id: "684efbec2e490f3d1f2a0a2a",
//     supplierId: "6825a2d50d1c1398ecc68596",
//     title: "product from supplier  $ 0",
//     slug: "product-from-supplier--$-0",
//     desc: "منتج جامد كدا كدا",
//     price: 100,
//     discount: 0,
//     appliedPrice: 100,
//     images: [
//       {
//         secure_url:
//           "https://res.cloudinary.com/dcgq0qrza/image/upload/v1750006764/Igatha/Public/Products/bbke6b8atxuvdztov04u.jpg",
//         public_id: "Igatha/Public/Products/bbke6b8atxuvdztov04u",
//         _id: "684efbec2e490f3d1f2a0a2b",
//         id: "684efbec2e490f3d1f2a0a2b",
//       },
//     ],
//     stock: 993,
//     isActive: true,
//     isDeleted: false,
//     minimumOrderQuantity: 7,
//     saleCounter: 7,
//     createdAt: "2025-06-15T16:59:24.770Z",
//     updatedAt: "2025-06-23T13:48:55.768Z",
//     supplierData: {
//       _id: "6825a2d50d1c1398ecc68596",
//       name: "Supplier #0",
//       role: "Supplier",
//       rating: 0,
//     },
//     id: "684efbec2e490f3d1f2a0a2a",
//   },
// ];
// const meals = [
//   {
//     _id: "6845a7eb2202231151429f28",
//     kitchenId: "682c5bc1d018cafe0a7a36ef",
//     title: "meal 0 from kitchen  0",
//     slug: "meal-0-from-kitchen--0",
//     desc: "وجبة جامده كدا كدا | هل تعتقد؟",
//     price: 100,
//     discount: 0,
//     appliedPrice: 100,
//     images: [
//       {
//         secure_url:
//           "https://res.cloudinary.com/dcgq0qrza/image/upload/v1749395435/Igatha/Public/Meals/pqoihmlaz2lq5gohu0rv.jpg",
//         public_id: "Igatha/Public/Meals/pqoihmlaz2lq5gohu0rv",
//         _id: "6845a7eb2202231151429f29",
//         id: "6845a7eb2202231151429f29",
//       },
//       {
//         secure_url:
//           "https://res.cloudinary.com/dcgq0qrza/image/upload/v1749992229/Igatha/Public/Meals/gni3jyzhbbzz0hxrwzr7.png",
//         public_id: "Igatha/Public/Meals/gni3jyzhbbzz0hxrwzr7",
//         _id: "684ec325fddaffc6727e6f0d",
//         id: "684ec325fddaffc6727e6f0d",
//       },
//     ],
//     stock: 1000,
//     isActive: false,
//     isDeleted: true,
//     minimumOrderQuantity: 4,
//     saleCounter: 70,
//     createdAt: "2025-06-08T15:10:35.644Z",
//     updatedAt: "2025-06-20T21:04:39.576Z",
//     adminNotes: "انا عايز اقولك حاجة",
//     kitchenData: {
//       _id: "682c5bc1d018cafe0a7a36ef",
//       name: "Kitchen #0",
//       role: "Kitchen",
//       rating: 0,
//     },
//     id: "6845a7eb2202231151429f28",
//   },
//   {
//     _id: "684ebdfefddaffc6727e650d",
//     kitchenId: "682c5bc1d018cafe0a7a36ef",
//     title: "وجبة 515555",
//     slug: "وجبة-515555",
//     desc: "وجبة فااااااااااااااااااخرة من الآخرررررررررررررررررررر",
//     price: 100,
//     discount: 1,
//     appliedPrice: 8.5,
//     images: [
//       {
//         secure_url:
//           "https://res.cloudinary.com/dcgq0qrza/image/upload/v1749990910/Igatha/Public/Meals/qlzgqmt66anb3diest5p.png",
//         public_id: "Igatha/Public/Meals/qlzgqmt66anb3diest5p",
//         _id: "684ebdfefddaffc6727e650f",
//         id: "684ebdfefddaffc6727e650f",
//       },
//     ],
//     stock: 150,
//     isActive: false,
//     isDeleted: true,
//     minimumOrderQuantity: 10,
//     saleCounter: 0,
//     createdAt: "2025-06-15T12:35:10.421Z",
//     updatedAt: "2025-06-16T12:45:11.993Z",
//     kitchenData: {
//       _id: "682c5bc1d018cafe0a7a36ef",
//       name: "Kitchen #0",
//       role: "Kitchen",
//       rating: 0,
//     },
//     id: "684ebdfefddaffc6727e650d",
//   },
//   {
//     _id: "684ebf6bfddaffc6727e6b5b",
//     kitchenId: "682c5bc1d018cafe0a7a36ef",
//     title: "وجبة 1",
//     slug: "وجبة-1",
//     desc: "وجبة لذيذة XD",
//     price: 20,
//     discount: 20,
//     appliedPrice: 16,
//     images: [
//       {
//         secure_url:
//           "https://res.cloudinary.com/dcgq0qrza/image/upload/v1749991273/Igatha/Public/Meals/zdb2fkcyh3tsojcpt8mj.png",
//         public_id: "Igatha/Public/Meals/zdb2fkcyh3tsojcpt8mj",
//         _id: "684ebf6bfddaffc6727e6b5c",
//         id: "684ebf6bfddaffc6727e6b5c",
//       },
//       {
//         secure_url:
//           "https://res.cloudinary.com/dcgq0qrza/image/upload/v1749991273/Igatha/Public/Meals/xu9hafie99lkikk570vg.png",
//         public_id: "Igatha/Public/Meals/xu9hafie99lkikk570vg",
//         _id: "684ebf6bfddaffc6727e6b5d",
//         id: "684ebf6bfddaffc6727e6b5d",
//       },
//       {
//         secure_url:
//           "https://res.cloudinary.com/dcgq0qrza/image/upload/v1749991274/Igatha/Public/Meals/bwchljjdrcyam5oqflft.jpg",
//         public_id: "Igatha/Public/Meals/bwchljjdrcyam5oqflft",
//         _id: "684ebf6bfddaffc6727e6b5e",
//         id: "684ebf6bfddaffc6727e6b5e",
//       },
//     ],
//     stock: 100,
//     isActive: false,
//     isDeleted: true,
//     minimumOrderQuantity: 10,
//     saleCounter: 0,
//     createdAt: "2025-06-15T12:41:15.126Z",
//     updatedAt: "2025-06-15T16:23:25.081Z",
//     kitchenData: {
//       _id: "682c5bc1d018cafe0a7a36ef",
//       name: "Kitchen #0",
//       role: "Kitchen",
//       rating: 0,
//     },
//     id: "684ebf6bfddaffc6727e6b5b",
//   },
//   {
//     _id: "684ec3e3fddaffc6727e71e3",
//     kitchenId: "682c5bc1d018cafe0a7a36ef",
//     title: "أحلي وجبة حمير طازجة",
//     slug: "أحلي-وجبة-حمير-طازجة",
//     desc: "وجبة فاخرة من الآخر, هتخليك تشيل أوزان كتير من غير ما تحس تخيل!",
//     price: 5,
//     discount: 0,
//     appliedPrice: 5,
//     images: [
//       {
//         secure_url:
//           "https://res.cloudinary.com/dcgq0qrza/image/upload/v1749992415/Igatha/Public/Meals/g9a9sdafbcuexhbad2i0.png",
//         public_id: "Igatha/Public/Meals/g9a9sdafbcuexhbad2i0",
//         _id: "684ec3e3fddaffc6727e71e4",
//         id: "684ec3e3fddaffc6727e71e4",
//       },
//       {
//         secure_url:
//           "https://res.cloudinary.com/dcgq0qrza/image/upload/v1749992416/Igatha/Public/Meals/xyc8nxzqtpu7tea46vkj.png",
//         public_id: "Igatha/Public/Meals/xyc8nxzqtpu7tea46vkj",
//         _id: "684ec3e3fddaffc6727e71e5",
//         id: "684ec3e3fddaffc6727e71e5",
//       },
//       {
//         secure_url:
//           "https://res.cloudinary.com/dcgq0qrza/image/upload/v1749992419/Igatha/Public/Meals/lbf9fxujk1llhqmvmjwh.png",
//         public_id: "Igatha/Public/Meals/lbf9fxujk1llhqmvmjwh",
//         _id: "684ec3e3fddaffc6727e71e6",
//         id: "684ec3e3fddaffc6727e71e6",
//       },
//     ],
//     stock: 2000,
//     isActive: true,
//     isDeleted: false,
//     minimumOrderQuantity: 1,
//     saleCounter: 0,
//     createdAt: "2025-06-15T13:00:19.661Z",
//     updatedAt: "2025-06-15T13:00:19.661Z",
//     kitchenData: {
//       _id: "682c5bc1d018cafe0a7a36ef",
//       name: "Kitchen #0",
//       role: "Kitchen",
//       rating: 0,
//     },
//     id: "684ec3e3fddaffc6727e71e3",
//   },
//   {
//     _id: "684ec7b0fddaffc6727e85ea",
//     kitchenId: "682c5bc1d018cafe0a7a36ef",
//     title: "وجبة 5#",
//     slug: "وجبة-5#",
//     desc: "وجبة فاخرة من الآخر",
//     price: 10,
//     discount: 15,
//     appliedPrice: 8.5,
//     images: [
//       {
//         secure_url:
//           "https://res.cloudinary.com/dcgq0qrza/image/upload/v1749993391/Igatha/Public/Meals/rd6f2qfsbb9qaaja4fhr.png",
//         public_id: "Igatha/Public/Meals/rd6f2qfsbb9qaaja4fhr",
//         _id: "684ec7b0fddaffc6727e85eb",
//         id: "684ec7b0fddaffc6727e85eb",
//       },
//     ],
//     stock: 1050,
//     isActive: true,
//     isDeleted: false,
//     minimumOrderQuantity: 12,
//     saleCounter: 0,
//     createdAt: "2025-06-15T13:16:32.321Z",
//     updatedAt: "2025-06-15T13:16:32.321Z",
//     kitchenData: {
//       _id: "682c5bc1d018cafe0a7a36ef",
//       name: "Kitchen #0",
//       role: "Kitchen",
//       rating: 0,
//     },
//     id: "684ec7b0fddaffc6727e85ea",
//   },
//   {
//     _id: "684ef2a3fddaffc6727f0b20",
//     kitchenId: "682c5bc1d018cafe0a7a36ef",
//     title: "وجبة #111",
//     slug: "وجبة-#111",
//     desc: "وجبة فاخرة من الآخر",
//     price: 10,
//     discount: 15,
//     appliedPrice: 8.5,
//     images: [
//       {
//         secure_url:
//           "https://res.cloudinary.com/dcgq0qrza/image/upload/v1750004386/Igatha/Public/Meals/uenm2nedcbwbfpmrf5ci.jpg",
//         public_id: "Igatha/Public/Meals/uenm2nedcbwbfpmrf5ci",
//         _id: "684ef2a3fddaffc6727f0b21",
//         id: "684ef2a3fddaffc6727f0b21",
//       },
//     ],
//     stock: 1050,
//     isActive: true,
//     isDeleted: false,
//     minimumOrderQuantity: 12,
//     saleCounter: 0,
//     createdAt: "2025-06-15T16:19:47.044Z",
//     updatedAt: "2025-06-15T16:19:47.044Z",
//     kitchenData: {
//       _id: "682c5bc1d018cafe0a7a36ef",
//       name: "Kitchen #0",
//       role: "Kitchen",
//       rating: 0,
//     },
//     id: "684ef2a3fddaffc6727f0b20",
//   },
//   {
//     _id: "684ef2b1fddaffc6727f0c1d",
//     kitchenId: "682c5bc1d018cafe0a7a36ef",
//     title: "وجبة 111",
//     slug: "وجبة-111",
//     desc: "وجبة فاخرة من الآخرررررررررررررررر",
//     price: 10,
//     discount: 15,
//     appliedPrice: 8.5,
//     images: [
//       {
//         secure_url:
//           "https://res.cloudinary.com/dcgq0qrza/image/upload/v1750004400/Igatha/Public/Meals/zfp392xy4ut3amyut5tb.png",
//         public_id: "Igatha/Public/Meals/zfp392xy4ut3amyut5tb",
//         _id: "684ef2b1fddaffc6727f0c1e",
//         id: "684ef2b1fddaffc6727f0c1e",
//       },
//     ],
//     stock: 1050,
//     isActive: false,
//     isDeleted: true,
//     minimumOrderQuantity: 12,
//     saleCounter: 0,
//     createdAt: "2025-06-15T16:20:01.146Z",
//     updatedAt: "2025-06-15T16:22:22.929Z",
//     kitchenData: {
//       _id: "682c5bc1d018cafe0a7a36ef",
//       name: "Kitchen #0",
//       role: "Kitchen",
//       rating: 0,
//     },
//     id: "684ef2b1fddaffc6727f0c1d",
//   },
// ];
// const surplus = [
//   {
//     _id: "68459d37746bf9d1f13997be0",
//     description: "فائض جديد جدا: 5 كيلو أرز - 5 كيلو طماطم",
//     userId: "6825a2d50d1c1398ecc68596",
//     images: [
//       {
//         secure_url:
//           "https://res.cloudinary.com/dcgq0qrza/image/upload/v1749392695/Igatha/Public/Surpluses/cv2nf0amiiqcruqkvdzb.jpg",
//         public_id: "Igatha/Public/Surpluses/cv2nf0amiiqcruqkvdzb",
//         _id: "68459d37746bf9d1f13997bf",
//         id: "68459d37746bf9d1f13997bf",
//       },
//       {
//         secure_url:
//           "https://res.cloudinary.com/dcgq0qrza/image/upload/v1749392826/Igatha/Public/Surpluses/ybcf7bcedgye7jj1aqsr.jpg",
//         public_id: "Igatha/Public/Surpluses/ybcf7bcedgye7jj1aqsr",
//         _id: "68459dba746bf9d1f13997c8",
//         id: "68459dba746bf9d1f13997c8",
//       },
//     ],
//     isActive: true,
//     createdAt: "2025-06-08T14:24:55.207Z",
//     updatedAt: "2025-06-08T14:32:01.321Z",
//     adminNotes: "انا عايز اقولك حاجة",
//     userData: {
//       _id: "6825a2d50d1c1398ecc68596",
//       name: "Supplier #0",
//       role: "Supplier",
//       rating: 0,
//     },
//     id: "68459d37746bf9d1f13997be0",
//   },
//   {
//     _id: "68459d37746bf9d1f13997be1",
//     description: "فائض جديد جدا: 5 كيلو أرز - 5 كيلو طماطم",
//     userId: "6825a2d50d1c1398ecc68596",
//     images: [
//       {
//         secure_url:
//           "https://res.cloudinary.com/dcgq0qrza/image/upload/v1749392695/Igatha/Public/Surpluses/cv2nf0amiiqcruqkvdzb.jpg",
//         public_id: "Igatha/Public/Surpluses/cv2nf0amiiqcruqkvdzb",
//         _id: "68459d37746bf9d1f13997bf",
//         id: "68459d37746bf9d1f13997bf",
//       },
//       {
//         secure_url:
//           "https://res.cloudinary.com/dcgq0qrza/image/upload/v1749392826/Igatha/Public/Surpluses/ybcf7bcedgye7jj1aqsr.jpg",
//         public_id: "Igatha/Public/Surpluses/ybcf7bcedgye7jj1aqsr",
//         _id: "68459dba746bf9d1f13997c8",
//         id: "68459dba746bf9d1f13997c8",
//       },
//     ],
//     isActive: true,
//     createdAt: "2025-06-08T14:24:55.207Z",
//     updatedAt: "2025-06-08T14:32:01.321Z",
//     adminNotes: "انا عايز اقولك حاجة",
//     userData: {
//       _id: "6825a2d50d1c1398ecc68596",
//       name: "Supplier #0",
//       role: "Supplier",
//       rating: 0,
//     },
//     id: "68459d37746bf9d1f13997be1",
//   },
//   {
//     _id: "68459d37746bf9d1f13997be2",
//     description: "فائض جديد جدا: 5 كيلو أرز - 5 كيلو طماطم",
//     userId: "6825a2d50d1c1398ecc68596",
//     images: [
//       {
//         secure_url:
//           "https://res.cloudinary.com/dcgq0qrza/image/upload/v1749392695/Igatha/Public/Surpluses/cv2nf0amiiqcruqkvdzb.jpg",
//         public_id: "Igatha/Public/Surpluses/cv2nf0amiiqcruqkvdzb",
//         _id: "68459d37746bf9d1f13997bf",
//         id: "68459d37746bf9d1f13997bf",
//       },
//       {
//         secure_url:
//           "https://res.cloudinary.com/dcgq0qrza/image/upload/v1749392826/Igatha/Public/Surpluses/ybcf7bcedgye7jj1aqsr.jpg",
//         public_id: "Igatha/Public/Surpluses/ybcf7bcedgye7jj1aqsr",
//         _id: "68459dba746bf9d1f13997c8",
//         id: "68459dba746bf9d1f13997c8",
//       },
//     ],
//     isActive: true,
//     createdAt: "2025-06-08T14:24:55.207Z",
//     updatedAt: "2025-06-08T14:32:01.321Z",
//     adminNotes: "انا عايز اقولك حاجة",
//     userData: {
//       _id: "6825a2d50d1c1398ecc68596",
//       name: "Supplier #0",
//       role: "Supplier",
//       rating: 0,
//     },
//     id: "68459d37746bf9d1f13997be2",
//   },
// ];

const roleMap = {
  Campaign: "حملة",
  Kitchen: "مطبخ",
  Supplier: "مورد",
  Charity: "جمعية خيرية",
};

const statusMap = {
  pending: { label: "قيد المراجعة", color: "bg-yellow-100 text-yellow-800" },
  approved: { label: "مقبول", color: "bg-green-100 text-green-800" },
  rejected: { label: "مرفوض", color: "bg-red-100 text-red-800" },
};

const verificationMap = {
  true: { label: "موثق", color: "bg-blue-100 text-blue-800" },
  false: { label: "غير موثق", color: "bg-gray-100 text-gray-600" },
};

function InfoField({ label, value, icon }) {
  return (
    <div className="flex items-center gap-3 py-3 px-4 bg-gray-50 rounded-lg">
      <span className="flex items-center justify-center w-10 h-10 rounded-full bg-primary-100 text-primary-600">
        <FontAwesomeIcon icon={icon} className="text-sm" />
      </span>
      <div className="min-w-0 flex-1">
        <div className="text-sm text-gray-500">{label}</div>
        <div className="text-base font-semibold text-gray-800 truncate">
          {value || "-"}
        </div>
      </div>
    </div>
  );
}

function DocLink({ doc, label }) {
  if (!doc) return null;
  const url = doc.file?.secure_url || doc.image?.secure_url;
  if (!url) return null;
  const isPdf = url.endsWith(".pdf");

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center gap-3 p-4 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
    >
      <span className="flex items-center justify-center w-10 h-10 rounded-full bg-primary-100 text-primary-600">
        <FontAwesomeIcon
          icon={isPdf ? faFilePdf : faImage}
          className="text-sm"
        />
      </span>
      <div className="min-w-0 flex-1">
        <div className="text-sm font-medium text-gray-800">{label}</div>
        <div className="text-xs text-gray-500">
          {isPdf ? "ملف PDF" : "صورة"}
        </div>
      </div>
      <FontAwesomeIcon icon={faImage} className="text-gray-400" />
    </a>
  );
}

export default async function Page({ params }) {
  const { userID } = await params;
  const response = await getUser(userID);

  const user = response.data;

  if (!user) {
    return (
      <div className="p-8 text-center text-gray-500">
        <h1 className="text-2xl font-bold">لم يتم العثور على المستخدم</h1>
        <p className="mt-2">
          لم نتمكن من العثور على مستخدم بالمعرف التالي: {userID}
        </p>
      </div>
    );
  }

  const {
    name,
    email,
    phone,
    role,
    isVerified,
    status,
    address,
    pilgrimsCount,
    country,
    rating,
    sales,
    balance,
    donations,
    commercialRegister,
    hajjReference,
    workPermit,
    createdAt,
    updatedAt,
  } = user;

  let meals = [];
  let products = [];
  let surplus = (await getUserSurplus(userID)).data;

  if (role === "Kitchen") {
    const response = await getKitchenMeals(userID);
    meals = response.data;
  }
  if (role === "Supplier") {
    const response = await getSupplierProducts(userID);
    products = response.data;
  }

  const roleLabel = roleMap[role] || role;
  const statusInfo = statusMap[status] || {
    label: status,
    color: "bg-gray-100 text-gray-800",
  };
  const verificationInfo = verificationMap[isVerified] || verificationMap.false;

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-8 min-h-screen">
      <nav>
        <Link
          href="/admin/users"
          className="flex items-center gap-1 mb-2 text-primary-400 hover:underline text-sm"
        >
          <span>رجوع لقائمة المستخدمين</span>
          <FontAwesomeIcon icon={faChevronLeft} />
        </Link>
      </nav>

      {/* Header */}
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            تفاصيل المستخدم - {name}
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            نوع العضوية: {roleLabel} | تاريخ التسجيل:{" "}
            {format(new Date(createdAt), "MMM d, yyyy")}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span
            className={`px-4 py-1.5 rounded-full text-sm font-semibold ${statusInfo.color}`}
          >
            {statusInfo.label}
          </span>
          <span
            className={`px-4 py-1.5 rounded-full text-sm font-semibold ${verificationInfo.color}`}
          >
            {verificationInfo.label}
          </span>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <main className="lg:col-span-2 space-y-6">
          {/* Basic Information */}
          <section className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-6">
              المعلومات الأساسية
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <InfoField label="الاسم" value={name} icon={faUser} />
              <InfoField
                label="البريد الإلكتروني"
                value={email}
                icon={faEnvelope}
              />
              <InfoField label="رقم الجوال" value={phone} icon={faPhone} />
              {address && (
                <InfoField
                  label="العنوان"
                  value={address}
                  icon={faMapMarkerAlt}
                />
              )}
            </div>
          </section>

          {/* Role-Specific Information */}
          <section className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-6">
              معلومات {roleLabel}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {role === "Campaign" && (
                <>
                  {pilgrimsCount && (
                    <InfoField
                      label="عدد الحجاج"
                      value={pilgrimsCount}
                      icon={faUsers}
                    />
                  )}
                  {country && (
                    <InfoField
                      label="الدولة"
                      value={country}
                      icon={faMapMarkerAlt}
                    />
                  )}
                </>
              )}

              {(role === "Kitchen" || role === "Supplier") && (
                <>
                  {rating !== undefined && (
                    <InfoField
                      label="التقييم"
                      value={`${rating}/5`}
                      icon={faStar}
                    />
                  )}
                  {sales !== undefined && (
                    <InfoField
                      label="المبيعات"
                      value={sales}
                      icon={faDollarSign}
                    />
                  )}
                  {balance !== undefined && (
                    <InfoField
                      label="الرصيد"
                      value={balance}
                      icon={faDollarSign}
                    />
                  )}
                </>
              )}

              {role === "Charity" && donations !== undefined && (
                <InfoField
                  label="التبرعات"
                  value={donations}
                  icon={faHandHoldingHeart}
                />
              )}
            </div>
          </section>

          {/* Documents */}
          <section className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-6">
              المستندات المرفقة
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {(role === "Campaign" ||
                role === "Kitchen" ||
                role === "Supplier") && (
                <DocLink doc={commercialRegister} label="السجل التجاري" />
              )}
              {role === "Campaign" && (
                <DocLink doc={hajjReference} label="مرجع الحج" />
              )}
              {(role === "Kitchen" ||
                role === "Supplier" ||
                role === "Charity") && (
                <DocLink doc={workPermit} label="تصريح العمل" />
              )}
            </div>
          </section>
        </main>

        {/* Sidebar */}
        <aside className="space-y-6">
          {/* Account Information */}
          <section className="bg-white rounded-xl shadow-md p-6">
            <h3 className="text-lg font-bold text-gray-800 mb-4">
              معلومات الحساب
            </h3>

            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-500">تاريخ التسجيل:</span>
                <time
                  className="text-sm font-medium text-gray-800"
                  dateTime={createdAt}
                >
                  {format(new Date(createdAt), "d MMM, yyyy")}
                </time>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-500">آخر تحديث:</span>
                <time
                  className="text-sm font-medium text-gray-800"
                  dateTime={updatedAt}
                >
                  {format(new Date(updatedAt), "d MMM, yyyy")}
                </time>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-500">معرف المستخدم:</span>
                <span className="text-sm font-mono text-gray-800 truncate">
                  {user._id}
                </span>
              </div>
            </div>
          </section>
        </aside>
      </div>

      {/* User Items Section */}
      {(user.role === "Supplier" || user.role === "Kitchen") && (
        <>
          {/* Products/Meals List */}
          <section className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">
              قائمة {user.role === "Kitchen" ? "الوجبات" : "الموارد"}
            </h2>
            {user.role === "Supplier" && products.length > 0 ? (
              <ul
                className="flex gap-4 overflow-x-auto pb-2 snap-x"
                style={{ WebkitOverflowScrolling: "touch" }}
              >
                {products.map((product) => (
                  <li
                    key={product._id}
                    className="w-[260px] flex-shrink-0 snap-center"
                  >
                    <article className="rounded-lg border border-gray-200 shadow hover:shadow-lg transition bg-gray-50 flex flex-col h-full">
                      <figure className="relative aspect-[4/3] w-full overflow-hidden rounded-t-lg">
                        <Image
                          src={product.images[0]?.secure_url}
                          alt={product.title}
                          fill
                          className="object-cover w-full h-full"
                        />
                      </figure>

                      <div className="flex-1 flex flex-col p-4">
                        <header className="mb-2">
                          <h3 className="font-bold text-lg text-gray-900 truncate">
                            {product.title}
                          </h3>
                          <p className="text-sm text-gray-500 truncate">
                            {product.desc}
                          </p>
                        </header>
                        <dl className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-gray-700 mb-2">
                          <div>
                            <dt className="font-semibold">السعر:</dt>{" "}
                            <dd>{product.appliedPrice} ر.س</dd>
                          </div>
                          <div>
                            <dt className="font-semibold">الحد الأدنى:</dt>{" "}
                            <dd>{product.minimumOrderQuantity}</dd>
                          </div>
                          <div>
                            <dt className="font-semibold">المخزون:</dt>{" "}
                            <dd>{product.stock}</dd>
                          </div>
                        </dl>
                        <footer className="mt-auto flex items-center gap-2">
                          <span
                            className={`px-2 py-0.5 rounded text-xs font-semibold ${
                              product.isActive
                                ? "bg-green-100 text-green-700"
                                : "bg-gray-200 text-gray-500"
                            }`}
                          >
                            {product.isActive ? "نشط" : "غير نشط"}
                          </span>
                          <span className="text-xs text-gray-400 ml-auto">
                            مبيعات: {product.saleCounter}
                          </span>
                        </footer>
                      </div>

                      <div className="p-2">
                        <Button classes="w-full">
                          <Link
                            href={`/admin/users/${user._id}/${product.slug}/product`}
                          >
                            التفاصيل
                          </Link>
                        </Button>
                      </div>
                    </article>
                  </li>
                ))}
              </ul>
            ) : user.role === "Kitchen" && meals.length > 0 ? (
              <ul
                className="flex gap-4 overflow-x-auto pb-2 snap-x"
                style={{ WebkitOverflowScrolling: "touch" }}
              >
                {meals.map((meal) => (
                  <li
                    key={meal._id}
                    className="w-[260px] flex-shrink-0 snap-center"
                  >
                    <article className="rounded-lg border border-gray-200 shadow hover:shadow-lg transition bg-gray-50 flex flex-col h-full">
                      <figure className="relative aspect-[4/3] w-full overflow-hidden rounded-t-lg">
                        <Image
                          src={meal.images[0]?.secure_url}
                          alt={meal.title}
                          fill
                          className="object-cover w-full h-full"
                        />
                      </figure>

                      <div className="flex-1 flex flex-col p-4">
                        <header className="mb-2">
                          <h3 className="font-bold text-lg text-gray-900 truncate">
                            {meal.title}
                          </h3>
                          <p className="text-sm text-gray-500 truncate">
                            {meal.desc}
                          </p>
                        </header>
                        <dl className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-gray-700 mb-2">
                          <div>
                            <dt className="font-semibold">السعر:</dt>{" "}
                            <dd>{meal.appliedPrice} ر.س</dd>
                          </div>
                          <div>
                            <dt className="font-semibold">الحد الأدنى:</dt>{" "}
                            <dd>{meal.minimumOrderQuantity}</dd>
                          </div>
                          <div>
                            <dt className="font-semibold">المخزون:</dt>{" "}
                            <dd>{meal.stock}</dd>
                          </div>
                        </dl>
                        <footer className="mt-auto flex items-center gap-2">
                          <span
                            className={`px-2 py-0.5 rounded text-xs font-semibold ${
                              meal.isActive
                                ? "bg-green-100 text-green-700"
                                : "bg-gray-200 text-gray-500"
                            }`}
                          >
                            {meal.isActive ? "نشط" : "غير نشط"}
                          </span>
                          <span className="text-xs text-gray-400 ml-auto">
                            مبيعات: {meal.saleCounter}
                          </span>
                        </footer>
                      </div>

                      <div className="p-2">
                        <Button classes="w-full">
                          <Link
                            href={`/admin/users/${user._id}/${meal.slug}/meal`}
                          >
                            التفاصيل
                          </Link>
                        </Button>
                      </div>
                    </article>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="text-gray-400 text-center py-8">
                لا يوجد عناصر للعرض.
              </div>
            )}
          </section>

          {/* Surplus List */}
          <section className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">
              قائمة الفائض
            </h2>
            {surplus.length > 0 ? (
              <ul
                className="flex gap-4 overflow-x-auto pb-2 snap-x"
                style={{ WebkitOverflowScrolling: "touch" }}
              >
                {surplus.map((item) => (
                  <li
                    key={item._id}
                    className="w-[260px] flex-shrink-0 snap-center"
                  >
                    <article className="rounded-lg border border-gray-200 shadow hover:shadow-lg transition bg-gray-50 flex flex-col h-full">
                      <figure className="relative aspect-[4/3] w-full overflow-hidden rounded-t-lg">
                        <Image
                          src={item.images[0]?.secure_url}
                          alt={item.description}
                          fill
                          className="object-cover w-full h-full"
                        />
                      </figure>

                      <div className="flex-1 flex flex-col p-4">
                        <header className="mb-2">
                          <h3 className="font-bold text-lg text-gray-900 truncate">
                            {item.title}
                          </h3>
                          <p className="text-sm text-gray-500 truncate">
                            {item.description}
                          </p>
                        </header>
                        <footer className="mt-auto flex items-center gap-2">
                          <span
                            className={`px-2 py-0.5 rounded text-xs font-semibold ${
                              item.isActive
                                ? "bg-green-100 text-green-700"
                                : "bg-gray-200 text-gray-500"
                            }`}
                          >
                            {item.isActive ? "نشط" : "غير نشط"}
                          </span>
                          <span className="text-xs text-gray-400 ml-auto">
                            {item.createdAt
                              ? `تاريخ: ${format(
                                  new Date(item.createdAt),
                                  "MMM d, yyyy"
                                )}`
                              : ""}
                          </span>
                        </footer>
                      </div>

                      <div className="p-2">
                        <Button classes="w-full">
                          <Link
                            href={`/admin/users/${user._id}/${item.id}/surplus`}
                          >
                            التفاصيل
                          </Link>
                        </Button>
                      </div>
                    </article>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="text-gray-400 text-center py-8">
                لا يوجد فائض للعرض.
              </div>
            )}
          </section>
        </>
      )}
    </div>
  );
}
