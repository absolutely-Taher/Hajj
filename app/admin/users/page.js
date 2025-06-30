"use client";

import FiltersAndSoretrs from "@/app/_components/FiltersAndSorters";
import Pagination from "@/app/_components/Pagination";
import UserList from "@/app/_components/UserList";
import { useSearchParams } from "next/navigation";
import { useSelector } from "react-redux";

export default function Page() {
  const users = useSelector((state) => state.users.users);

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
  const currentPage = searchParams.get("page");
  const page = Number(currentPage) || 1;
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
        // ratings={true}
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
