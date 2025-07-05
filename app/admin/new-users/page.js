"use client";

import FiltersAndSoretrs from "@/app/_components/FiltersAndSorters";
import NewUserList from "@/app/_components/NewUserList";
import Pagination from "@/app/_components/Pagination";
import { useCountryList } from "@/app/_lib/hooks/useCountryList";
import { useSearchParams } from "next/navigation";
import { useSelector } from "react-redux";

export default function Page() {
  const userRequests = useSelector((state) => state.userRequests.userRequests);

  const allUserRequests = userRequests;

  const searchParams = useSearchParams();

  // Get filter parameters from URL
  const searchFilter = searchParams.get("search");
  const statusFilter = searchParams.get("status");
  const roleFilter = searchParams.get("category"); // Using category for role filtering
  const typeFilter = searchParams.get("type");
  const sortBy = searchParams.get("sortBy");

  // Filter and sort the user requests
  let filteredUserRequests = [...allUserRequests];

  // Filter by search term
  if (searchFilter && searchFilter.trim() !== "") {
    const search = searchFilter.trim().toLowerCase();
    filteredUserRequests = filteredUserRequests.filter((request) => {
      return (
        request.currentData?.name?.toLowerCase().includes(search) ||
        request.currentData?.email?.toLowerCase().includes(search) ||
        request.currentData?.phone?.toLowerCase().includes(search) ||
        request.currentData?.address?.toLowerCase().includes(search) ||
        request.requestedData?.name?.toLowerCase().includes(search) ||
        request.requestedData?.email?.toLowerCase().includes(search) ||
        request.requestedData?.phone?.toLowerCase().includes(search) ||
        request.requestedData?.address?.toLowerCase().includes(search)
      );
    });
  }

  // Filter by status
  if (statusFilter && statusFilter !== "all") {
    filteredUserRequests = filteredUserRequests.filter(
      (request) => request.status === statusFilter
    );
  }

  // Filter by role
  if (roleFilter && roleFilter !== "all") {
    filteredUserRequests = filteredUserRequests.filter(
      (request) => request.role === roleFilter
    );
  }

  // Filter by type (new/update)
  if (typeFilter && typeFilter !== "all") {
    filteredUserRequests = filteredUserRequests.filter(
      (request) => request.type === typeFilter
    );
  }

  // Sort user requests
  if (sortBy) {
    if (sortBy === "date_desc") {
      filteredUserRequests = filteredUserRequests.sort(
        (a, b) => new Date(b.updatedAt) - new Date(a.updatedAt)
      );
    } else if (sortBy === "date_asc") {
      filteredUserRequests = filteredUserRequests.sort(
        (a, b) => new Date(a.updatedAt) - new Date(b.updatedAt)
      );
    } else if (sortBy === "name_asc") {
      filteredUserRequests = filteredUserRequests.sort((a, b) => {
        const nameA = (a.currentData?.name || "").toLowerCase();
        const nameB = (b.currentData?.name || "").toLowerCase();
        return nameA.localeCompare(nameB);
      });
    } else if (sortBy === "name_desc") {
      filteredUserRequests = filteredUserRequests.sort((a, b) => {
        const nameA = (a.currentData?.name || "").toLowerCase();
        const nameB = (b.currentData?.name || "").toLowerCase();
        return nameB.localeCompare(nameA);
      });
    } else if (sortBy === "role_asc") {
      filteredUserRequests = filteredUserRequests.sort((a, b) => {
        const roleA = (a.role || "").toLowerCase();
        const roleB = (b.role || "").toLowerCase();
        return roleA.localeCompare(roleB);
      });
    } else if (sortBy === "role_desc") {
      filteredUserRequests = filteredUserRequests.sort((a, b) => {
        const roleA = (a.role || "").toLowerCase();
        const roleB = (b.role || "").toLowerCase();
        return roleB.localeCompare(roleA);
      });
    }
  }

  const itemsPerPage = 3;
  const currentPage = searchParams.get("page");
  const page = Number(currentPage) || 1;
  const totalPages = Math.ceil(filteredUserRequests.length / itemsPerPage);
  const paginatedUserRequests = filteredUserRequests.slice(
    (page - 1) * itemsPerPage,
    page * itemsPerPage
  );

  const countryList = useCountryList();

  return (
    <div className="p-4">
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
          { value: "rejected", label: "مرفوض" },
        ]}
        sorters={[
          { value: "date_desc", label: "الأحدث أولاً" },
          { value: "date_asc", label: "الأقدم أولاً" },
          { value: "name_asc", label: "الاسم (أ-ي)" },
          { value: "name_desc", label: "الاسم (ي-أ)" },
          { value: "role_asc", label: "الدور (أ-ي)" },
          { value: "role_desc", label: "الدور (ي-أ)" },
        ]}
      />

      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-bold text-secondary-800">
          قائمة المستخدمين الجدد
        </h2>
        <span className="text-sm text-gray-500">
          إجمالي:{" "}
          {filteredUserRequests.length === 1
            ? "مستخدم واحد"
            : filteredUserRequests.length === 2
            ? "مستخدمان"
            : filteredUserRequests.length <= 10
            ? `${filteredUserRequests.length} مستخدمين`
            : `${filteredUserRequests.length} مستخدم`}
        </span>
      </div>

      {filteredUserRequests.length === 0 ? (
        <div className="bg-white rounded-lg p-8 text-center shadow-sm">
          <p className="text-lg text-secondary-800">
            لا يوجد طلبات لمستخدين تم إرسالها أو تطابق معايير البحث
          </p>
        </div>
      ) : (
        <>
          <NewUserList
            users={paginatedUserRequests}
            countryList={countryList}
          />
          <Pagination
            totalPages={totalPages}
            totalItems={filteredUserRequests.length}
            itemsPerPage={itemsPerPage}
            className="mt-4"
          />
        </>
      )}
    </div>
  );
}
