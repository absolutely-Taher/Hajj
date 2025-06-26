"use client";

import FiltersAndSoretrs from "@/app/_components/FiltersAndSorters";
import Pagination from "@/app/_components/Pagination";
import UserList from "@/app/_components/UserList";
import { useSearchParams } from "next/navigation";
import { useSelector } from "react-redux";

// Mock data
const users = [
  {
    commercialRegister: {
      image: {
        secure_url:
          "https://res.cloudinary.com/dcgq0qrza/image/upload/v1746947618/Igatha/Public/Campaigns/iu0cvaxx1nmdfhllxktg.png",
        public_id: "Igatha/Public/Campaigns/iu0cvaxx1nmdfhllxktg",
      },
    },
    hajjReference: {
      image: {
        secure_url:
          "https://res.cloudinary.com/dcgq0qrza/image/upload/v1746947623/Igatha/Public/Campaigns/mhvbwkwa4yraiodaaqhe.png",
        public_id: "Igatha/Public/Campaigns/mhvbwkwa4yraiodaaqhe",
      },
    },
    _id: "68204e28d6216bd55b318497",
    name: "Campaign #111",
    email: "campaign11@igatha.com",
    password: "12345Aa$",
    phone: "01000000000",
    role: "Campaign",
    isVerified: false,
    status: "approved",
    pilgrimsCount: 103,
    country: "السعودية",
    createdAt: "2025-05-11T07:13:44.478Z",
    updatedAt: "2025-06-23T15:28:26.375Z",
    __v: 0,
  },
  {
    commercialRegister: {
      image: {
        secure_url:
          "https://res.cloudinary.com/dcgq0qrza/image/upload/v1746947857/Igatha/Public/Campaigns/mepgume3j3s5bq7b8i2y.png",
        public_id: "Igatha/Public/Campaigns/mepgume3j3s5bq7b8i2y",
      },
    },
    hajjReference: {
      image: {
        secure_url:
          "https://res.cloudinary.com/dcgq0qrza/image/upload/v1746947863/Igatha/Public/Campaigns/laqewombmzic8mu1qc6m.png",
        public_id: "Igatha/Public/Campaigns/laqewombmzic8mu1qc6m",
      },
    },
    _id: "68204f181d150822d08c5829",
    name: "Campaign #111",
    email: "campaign12@igatha.com",
    password: "12345Aa$",
    phone: "01000000000",
    role: "Campaign",
    isVerified: false,
    status: "approved",
    pilgrimsCount: 103,
    country: "السعودية",
    createdAt: "2025-05-11T07:17:44.168Z",
    updatedAt: "2025-06-23T15:29:09.859Z",
    __v: 0,
  },
  {
    commercialRegister: {
      file: {
        secure_url:
          "https://res.cloudinary.com/dcgq0qrza/image/upload/v1746949502/Igatha/Public/Campaigns/keprsz1yzfep7ai4jqeu.pdf",
        public_id: "Igatha/Public/Campaigns/keprsz1yzfep7ai4jqeu",
      },
      image: {
        secure_url:
          "https://res.cloudinary.com/dcgq0qrza/image/upload/v1746949506/Igatha/Public/Campaigns/jtrxihpxtuzgdg0sjfrq.png",
        public_id: "Igatha/Public/Campaigns/jtrxihpxtuzgdg0sjfrq",
      },
    },
    hajjReference: {
      file: {
        secure_url:
          "https://res.cloudinary.com/dcgq0qrza/image/upload/v1746949508/Igatha/Public/Campaigns/nb25b6piigobwhsu1ozy.pdf",
        public_id: "Igatha/Public/Campaigns/nb25b6piigobwhsu1ozy",
      },
      image: {
        secure_url:
          "https://res.cloudinary.com/dcgq0qrza/image/upload/v1746949512/Igatha/Public/Campaigns/fagzzkq2jo9fchtmltix.png",
        public_id: "Igatha/Public/Campaigns/fagzzkq2jo9fchtmltix",
      },
    },
    _id: "68205589a1be550e7a294b18",
    name: "Campaign #111",
    email: "campaign13@igatha.com",
    password: "12345Aa$",
    phone: "01000000000",
    role: "Campaign",
    isVerified: false,
    status: "approved",
    pilgrimsCount: 103,
    country: "السعودية",
    createdAt: "2025-05-11T07:45:13.167Z",
    updatedAt: "2025-05-11T08:22:02.434Z",
    __v: 0,
  },
  {
    workPermit: {
      file: {
        secure_url:
          "https://res.cloudinary.com/dcgq0qrza/image/upload/v1747210410/Igatha/Public/Charities/m4uwcawzo6gwc0j8pmto.pdf",
        public_id: "Igatha/Public/Charities/m4uwcawzo6gwc0j8pmto",
      },
    },
    avatar: {
      secure_url:
        "https://res.cloudinary.com/dcgq0qrza/image/upload/v1747294172/Igatha/Public/Avatars/z9dmqh0mtfdsr9rc3dj1.png",
      public_id: "Igatha/Public/Avatars/z9dmqh0mtfdsr9rc3dj1",
    },
    _id: "682450aad71fac4a782da321",
    name: "Charity #1",
    email: "charity1@igatha.com",
    password: "12345Aa$",
    phone: "01000000000",
    role: "Charity",
    isVerified: false,
    status: "approved",
    address: "مكة-السعودية",
    donations: 0,
    createdAt: "2025-05-14T08:13:30.303Z",
    updatedAt: "2025-06-22T22:27:32.826Z",
    __v: 0,
  },
  {
    commercialRegister: {
      image: {
        secure_url:
          "https://res.cloudinary.com/dcgq0qrza/image/upload/v1747296978/Igatha/Public/Suppliers/vl1lgtcszucdei2am30j.png",
        public_id: "Igatha/Public/Suppliers/vl1lgtcszucdei2am30j",
      },
    },
    workPermit: {
      file: {
        secure_url:
          "https://res.cloudinary.com/dcgq0qrza/image/upload/v1747296980/Igatha/Public/Suppliers/ewlbveq5psrfrxnj3d8o.pdf",
        public_id: "Igatha/Public/Suppliers/ewlbveq5psrfrxnj3d8o",
      },
    },
    _id: "6825a2d50d1c1398ecc68596",
    name: "Supplier #0",
    email: "supplier0@igatha.com",
    password: "$2b$10$ljoNeJkS/K2mW5fzDFndoOegcPoFflNOyBSarqrluAMRRQyBhf6xy",
    phone: "01000000000",
    role: "Supplier",
    isVerified: true,
    status: "approved",
    address: "مكة-السعودية",
    rating: 0,
    sales: 0,
    balance: 0,
    totalBalance: 0,
    currentBalance: 0,
    createdAt: "2025-05-15T08:16:21.494Z",
    updatedAt: "2025-05-20T09:34:57.982Z",
    __v: 0,
  },
  {
    commercialRegister: {
      image: {
        secure_url:
          "https://res.cloudinary.com/dcgq0qrza/image/upload/v1747733621/Igatha/Public/Suppliers/vcfmo6uibr19qeficl5d.png",
        public_id: "Igatha/Public/Suppliers/vcfmo6uibr19qeficl5d",
      },
    },
    workPermit: {
      file: {
        secure_url:
          "https://res.cloudinary.com/dcgq0qrza/image/upload/v1747733623/Igatha/Public/Suppliers/avlf71mdcbqvkvqbwo44.pdf",
        public_id: "Igatha/Public/Suppliers/avlf71mdcbqvkvqbwo44",
      },
    },
    _id: "682c4c774c5281f3f99843a5",
    name: "Supplier #1",
    email: "supplier1@igatha.com",
    password: "$2b$10$do9H1M./Wp2IW.WpD4pFxe9WiIXIniZYsXsbc5aHSpHjdjOBIJVSq",
    phone: "01000000000",
    role: "Supplier",
    isVerified: true,
    status: "approved",
    address: "مكة-السعودية",
    rating: 0,
    sales: 0,
    balance: 0,
    totalBalance: 0,
    currentBalance: 0,
    createdAt: "2025-05-20T09:33:43.867Z",
    updatedAt: "2025-05-20T09:54:14.029Z",
    __v: 0,
  },
  {
    commercialRegister: {
      image: {
        secure_url:
          "https://res.cloudinary.com/dcgq0qrza/image/upload/v1747733644/Igatha/Public/Suppliers/rqxltupso4jgon0tjfy7.png",
        public_id: "Igatha/Public/Suppliers/rqxltupso4jgon0tjfy7",
      },
    },
    workPermit: {
      file: {
        secure_url:
          "https://res.cloudinary.com/dcgq0qrza/image/upload/v1747733647/Igatha/Public/Suppliers/jtwauztpszva6o6v9x7j.pdf",
        public_id: "Igatha/Public/Suppliers/jtwauztpszva6o6v9x7j",
      },
    },
    _id: "682c4c8f4c5281f3f99843af",
    name: "Supplierrrr",
    email: "supplier2@igatha.com",
    password: "$2b$10$Oibnye4aSWUDYEhFMQkUoenFXNmUIId8Pts6kVc84HOfyQ4ntkVpG",
    phone: "01000000000",
    role: "Supplier",
    isVerified: true,
    status: "approved",
    address: "مكة-السعودية",
    rating: 0,
    sales: 0,
    balance: 0,
    totalBalance: 0,
    currentBalance: 0,
    createdAt: "2025-05-20T09:34:07.455Z",
    updatedAt: "2025-06-23T22:31:57.250Z",
    __v: 0,
  },
  {
    commercialRegister: {
      file: {
        secure_url:
          "https://res.cloudinary.com/dcgq0qrza/image/upload/v1747737533/Igatha/Public/Kitchens/z3ahr1nxilogo9zz8ixi.pdf",
        public_id: "Igatha/Public/Kitchens/z3ahr1nxilogo9zz8ixi",
      },
    },
    workPermit: {
      image: {
        secure_url:
          "https://res.cloudinary.com/dcgq0qrza/image/upload/v1747737537/Igatha/Public/Kitchens/hwrcjfi6ny8xrriv5day.png",
        public_id: "Igatha/Public/Kitchens/hwrcjfi6ny8xrriv5day",
      },
    },
    _id: "682c5bc1d018cafe0a7a36ef",
    name: "Kitchen #0",
    email: "kitchen0@igatha.com",
    password: "$2b$10$UqM6f3j6bJGOOylZ2dB/7.bKURUe.xqAj6dsdWSCnEl2.9tP63KH2",
    phone: "01000000000",
    role: "Kitchen",
    isVerified: true,
    status: "approved",
    address: "مكة-السعودية",
    rating: 0,
    sales: 0,
    totalBalance: 0,
    currentBalance: 0,
    createdAt: "2025-05-20T10:38:57.966Z",
    updatedAt: "2025-06-20T14:55:37.818Z",
    __v: 0,
  },
  {
    commercialRegister: {
      file: {
        secure_url:
          "https://res.cloudinary.com/dcgq0qrza/image/upload/v1747737555/Igatha/Public/Kitchens/ismgr6dxmrfojqelofrn.pdf",
        public_id: "Igatha/Public/Kitchens/ismgr6dxmrfojqelofrn",
      },
    },
    workPermit: {
      image: {
        secure_url:
          "https://res.cloudinary.com/dcgq0qrza/image/upload/v1747737558/Igatha/Public/Kitchens/gvisqyt2hx4gp6o46kwq.png",
        public_id: "Igatha/Public/Kitchens/gvisqyt2hx4gp6o46kwq",
      },
    },
    _id: "682c5bd7d018cafe0a7a36f9",
    name: "Kitchen #1",
    email: "kitchen1@igatha.com",
    password: "$2b$10$XJRdLGZeRvKJpb2g03YUSejVi6PNSdiR8Uzh72SB8IkM2k6eYWf2q",
    phone: "01000000000",
    role: "Kitchen",
    isVerified: true,
    status: "rejected",
    address: "مكة-السعودية",
    rating: 0,
    sales: 0,
    totalBalance: 0,
    currentBalance: 0,
    createdAt: "2025-05-20T10:39:19.727Z",
    updatedAt: "2025-06-23T15:48:03.395Z",
    __v: 0,
    rejectionReason: "برجاء التأكد من المستندات المرسلة",
  },
  {
    commercialRegister: {
      file: {
        secure_url:
          "https://res.cloudinary.com/dcgq0qrza/image/upload/v1747737577/Igatha/Public/Kitchens/ytsopmsz9yxztyjlvdtb.pdf",
        public_id: "Igatha/Public/Kitchens/ytsopmsz9yxztyjlvdtb",
      },
    },
    workPermit: {
      image: {
        secure_url:
          "https://res.cloudinary.com/dcgq0qrza/image/upload/v1747737580/Igatha/Public/Kitchens/ae3ivvqvbozqudwcysjk.png",
        public_id: "Igatha/Public/Kitchens/ae3ivvqvbozqudwcysjk",
      },
    },
    _id: "682c5bedd018cafe0a7a3703",
    name: "Kitchen #2",
    email: "kitchen2@igatha.com",
    password: "$2b$10$T8F/bSFN.oum2jw9Y1ewHe5VGqOaPBCNXsKMZ.eNae99J8WwN20ha",
    phone: "01000000000",
    role: "Kitchen",
    isVerified: true,
    status: "pending",
    address: "مكة-السعودية",
    rating: 0,
    sales: 0,
    totalBalance: 0,
    currentBalance: 0,
    createdAt: "2025-05-20T10:39:41.879Z",
    updatedAt: "2025-05-20T10:39:41.879Z",
    __v: 0,
  },
];

export default function Page() {
  const usersFromRedux = useSelector((state) => state.users.users);

  // Use mock data for now, but you can switch to Redux data later
  const allUsers = users;

  const searchParams = useSearchParams();

  // Get filter parameters from URL
  const searchFilter = searchParams.get("search");
  const statusFilter = searchParams.get("status");
  const roleFilter = searchParams.get("category"); // Using category for role filtering
  const verificationFilter = searchParams.get("verification");
  const ratingFilter = searchParams.get("rating");
  const sortBy = searchParams.get("sortBy");

  // Filter and sort the users
  let filteredUsers = [...allUsers];

  // Filter by search term
  if (searchFilter && searchFilter.trim() !== "") {
    const search = searchFilter.trim().toLowerCase();
    filteredUsers = filteredUsers.filter((user) => {
      return (
        user.name?.toLowerCase().includes(search) ||
        user.email?.toLowerCase().includes(search) ||
        user.phone?.toLowerCase().includes(search) ||
        user.address?.toLowerCase().includes(search) ||
        user.country?.toLowerCase().includes(search)
      );
    });
  }

  // Filter by status
  if (statusFilter && statusFilter !== "all") {
    filteredUsers = filteredUsers.filter(
      (user) => user.status === statusFilter
    );
  }

  // Filter by role
  if (roleFilter && roleFilter !== "all") {
    filteredUsers = filteredUsers.filter((user) => user.role === roleFilter);
  }

  // Filter by verification status
  if (verificationFilter && verificationFilter !== "all") {
    const isVerified = verificationFilter === "verified";
    filteredUsers = filteredUsers.filter(
      (user) => user.isVerified === isVerified
    );
  }

  // Filter by rating
  if (ratingFilter) {
    filteredUsers = filteredUsers.filter(
      (user) => user.rating >= parseInt(ratingFilter)
    );
  }

  // Sort users
  if (sortBy) {
    if (sortBy === "date_desc") {
      filteredUsers = filteredUsers.sort(
        (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
      );
    } else if (sortBy === "date_asc") {
      filteredUsers = filteredUsers.sort(
        (a, b) => new Date(a.createdAt) - new Date(b.createdAt)
      );
    } else if (sortBy === "name_asc") {
      filteredUsers = filteredUsers.sort((a, b) => {
        const nameA = (a.name || "").toLowerCase();
        const nameB = (b.name || "").toLowerCase();
        return nameA.localeCompare(nameB);
      });
    } else if (sortBy === "name_desc") {
      filteredUsers = filteredUsers.sort((a, b) => {
        const nameA = (a.name || "").toLowerCase();
        const nameB = (b.name || "").toLowerCase();
        return nameB.localeCompare(nameA);
      });
    } else if (sortBy === "role_asc") {
      filteredUsers = filteredUsers.sort((a, b) => {
        const roleA = (a.role || "").toLowerCase();
        const roleB = (b.role || "").toLowerCase();
        return roleA.localeCompare(roleB);
      });
    } else if (sortBy === "role_desc") {
      filteredUsers = filteredUsers.sort((a, b) => {
        const roleA = (a.role || "").toLowerCase();
        const roleB = (b.role || "").toLowerCase();
        return roleB.localeCompare(roleA);
      });
    } else if (sortBy === "rating_desc") {
      filteredUsers = filteredUsers.sort(
        (a, b) => (b.rating || 0) - (a.rating || 0)
      );
    } else if (sortBy === "rating_asc") {
      filteredUsers = filteredUsers.sort(
        (a, b) => (a.rating || 0) - (b.rating || 0)
      );
    } else if (sortBy === "sales_desc") {
      filteredUsers = filteredUsers.sort(
        (a, b) => (b.sales || 0) - (a.sales || 0)
      );
    } else if (sortBy === "sales_asc") {
      filteredUsers = filteredUsers.sort(
        (a, b) => (a.sales || 0) - (b.sales || 0)
      );
    }
  }

  const itemsPerPage = 3;
  const page = Number(searchParams.get("page")) || 1;
  const totalPages = Math.ceil(filteredUsers.length / itemsPerPage);
  const paginatedUsers = filteredUsers.slice(
    (page - 1) * itemsPerPage,
    page * itemsPerPage
  );

  return (
    <div className="mt-3">
      <FiltersAndSoretrs
        includeSearch={true}
        categories={[
          { value: "all", label: "جميع الفئات" },
          { value: "Campaign", label: "حملة" },
          { value: "Supplier", label: "مورد" },
          { value: "Kitchen", label: "مركز إعاشة" },
          { value: "Charity", label: "جمعية خيرية" },
        ]}
        statuses={[
          { value: "all", label: "جميع الحالات" },
          { value: "pending", label: "قيد الانتظار" },
          { value: "approved", label: "تم الموافقة" },
          { value: "rejected", label: "مرفوض" },
        ]}
        ratings={true}
        sorters={[
          { value: "date_desc", label: "الأحدث أولاً" },
          { value: "date_asc", label: "الأقدم أولاً" },
          { value: "name_asc", label: "الاسم (أ-ي)" },
          { value: "name_desc", label: "الاسم (ي-أ)" },
          { value: "role_asc", label: "الدور (أ-ي)" },
          { value: "role_desc", label: "الدور (ي-أ)" },
          { value: "rating_desc", label: "التقييم (من الأعلى)" },
          { value: "rating_asc", label: "التقييم (من الأقل)" },
          { value: "sales_desc", label: "المبيعات (من الأعلى)" },
          { value: "sales_asc", label: "المبيعات (من الأقل)" },
        ]}
      />

      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-bold text-secondary-800">
          قائمة المستخدمين
        </h2>
        <span className="text-sm text-gray-500">
          إجمالي:{" "}
          {filteredUsers.length === 1
            ? "مستخدم واحد"
            : filteredUsers.length === 2
            ? "مستخدمان"
            : filteredUsers.length <= 10
            ? `${filteredUsers.length} مستخدمين`
            : `${filteredUsers.length} مستخدم`}
        </span>
      </div>

      {filteredUsers.length === 0 ? (
        <div className="bg-white rounded-lg p-8 text-center shadow-sm">
          <p className="text-lg text-secondary-800">
            لا يوجد مستخدم يطابق معايير البحث
          </p>
        </div>
      ) : (
        <>
          <UserList users={paginatedUsers} />

          <Pagination
            totalPages={totalPages}
            totalItems={filteredUsers.length}
            itemsPerPage={itemsPerPage}
            className="mt-4"
          />
        </>
      )}
    </div>
  );
}
