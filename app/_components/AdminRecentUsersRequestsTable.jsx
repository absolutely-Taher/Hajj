"use client";

import { faUsers } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { format } from "date-fns";
import { useSelector } from "react-redux";

function AdminRecentUsersRequestsTable() {
  const userRequests = useSelector((state) => state.userRequests.userRequests);

  return (
    <section className="bg-white rounded-lg shadow p-6">
      <header className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold">آخر طلبات المستخدمين</h3>
        <span className="text-sm text-gray-500">
          {userRequests?.length || 0} طلب إجمالي
        </span>
      </header>

      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                المستخدم
              </th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                الدور
              </th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                الحالة
              </th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                النوع
              </th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                التاريخ
              </th>
            </tr>
          </thead>

          <tbody className="bg-white divide-y divide-gray-200">
            {userRequests
              ?.slice()
              .sort((a, b) => a.updatedAt - b.updatedAt)
              .slice(0, 5)
              .map((request, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {request.requestedData?.name || request.currentData?.name}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {request.role === "Campaign"
                      ? "حملة"
                      : request.role === "Charity"
                      ? "جمعية"
                      : request.role === "Supplier"
                      ? "مورد"
                      : request.role === "Kitchen"
                      ? "مطبخ"
                      : request.role}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                        request.status === "approved"
                          ? "bg-green-100 text-green-800"
                          : request.status === "pending"
                          ? "bg-yellow-100 text-yellow-800"
                          : "bg-red-100 text-red-800"
                      }`}
                    >
                      {request.status === "approved"
                        ? "مُوافق عليه"
                        : request.status === "pending"
                        ? "في الانتظار"
                        : request.status === "rejected"
                        ? "مرفوض"
                        : request.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {request.type === "new" ? "جديد" : "تحديث"}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {format(request.createdAt, "MMM d, yyyy")}
                  </td>
                </tr>
              ))}
          </tbody>
        </table>

        {(!userRequests || userRequests.length === 0) && (
          <div className="text-center py-8 text-gray-500">
            <FontAwesomeIcon
              icon={faUsers}
              className="text-4xl mb-2 text-gray-300"
            />
            <p>لا توجد طلبات متاحة</p>
          </div>
        )}
      </div>
    </section>
  );
}

export default AdminRecentUsersRequestsTable;
