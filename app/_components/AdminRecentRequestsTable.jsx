"use client";

import {
  faArrowUpRightFromSquare,
  faBan,
  faCheckCircle,
  faClock,
  faUsers,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { format } from "date-fns";
import { ar } from "date-fns/locale";
import Link from "next/link";
import { useSelector } from "react-redux";
import { getStatusInfo } from "../_lib/utils/helpers";
import Button from "./Button";

const statusMap = {
  pending: {
    color: "bg-yellow-100 text-yellow-700",
    icon: faClock,
    text: "قيد الانتظار",
  },
  paid: {
    color: "bg-green-100 text-green-700",
    icon: faCheckCircle,
    text: "مدفوع",
  },
  unpaid: {
    color: "bg-red-100 text-red-700",
    icon: faBan,
    text: "غير مدفوع",
  },
};

function AdminRecentRequestsTable() {
  const userRequests = useSelector(
    (state) => state?.userRequests?.userRequests || []
  );
  const { mealsOrders, productsOrders, surplusOrders } = useSelector(
    (state) =>
      state?.orders?.orders || {
        mealsOrders: [],
        productsOrders: [],
        surplusOrders: [],
      }
  );

  return (
    <>
      <section className="bg-white rounded-lg shadow p-6">
        <header className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold">آخر طلبات المستخدمين</h3>
          <span className="text-sm text-gray-500 flex gap-1 items-center">
            {userRequests?.length || 0} طلب إجمالي
            <Link href="/admin/new-users">
              <Button>
                تفقد جميع الطلبات
                <FontAwesomeIcon icon={faArrowUpRightFromSquare} />
              </Button>
            </Link>
          </span>
        </header>

        <div className="overflow-x-auto mb-5">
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
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider"></th>
              </tr>
            </thead>

            <tbody className="bg-white divide-y divide-gray-200">
              {userRequests
                ?.slice()
                .sort((a, b) => new Date(b?.updatedAt) - new Date(a?.updatedAt))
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
                        ? "مؤكز إعاشة"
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
                      {format(
                        request?.createdAt || new Date(),
                        "dd MMM, yyyy",
                        { locale: ar }
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      <Link
                        href={`/admin/new-users/${
                          request?.id || request?._id || "#"
                        }`}
                      >
                        <Button size="sm">
                          <FontAwesomeIcon icon={faArrowUpRightFromSquare} />
                          تفقد
                        </Button>
                      </Link>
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

      <section className="bg-white rounded-lg shadow p-6">
        <header className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold">آخر طلبات الموارد</h3>
          <span className="text-sm text-gray-500 flex gap-1 items-center">
            {productsOrders?.length || 0} طلب إجمالي
            <Link href="/admin/bills?category=products&page=1">
              <Button>
                تفقد جميع الطلبات
                <FontAwesomeIcon icon={faArrowUpRightFromSquare} />
              </Button>
            </Link>
          </span>
        </header>

        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  المرسل
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  المرسل إليه
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  السعر الإجمالي
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  الحالة | الدفع
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  التاريخ
                </th>
                <th></th>
              </tr>
            </thead>

            <tbody className="bg-white divide-y divide-gray-200">
              {productsOrders
                ?.slice()
                .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))
                .slice(0, 5)
                .map((order, index) => {
                  const paidStatusInfo = order?.isPaid
                    ? statusMap.paid
                    : statusMap.unpaid;

                  return (
                    <tr key={index} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 truncate max-w-20">
                        <ul className="flex flex-col gap-0.5">
                          {order?.suppliersData?.map((supplier) => (
                            <li key={supplier?._id} className="truncate">
                              {supplier?.name}
                            </li>
                          ))}
                        </ul>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 truncate max-w-20">
                        <span className="truncate">
                          {order?.kitchenData?.name || "-"}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 truncate max-w-20">
                        <span className="truncate">
                          {order?.totalPrice?.toFixed(2) || "-"} ر.س
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap flex gap-1">
                        <ul className="flex flex-col gap-0.5">
                          {order?.suppliers?.map((supplier) => (
                            <li
                              key={supplier?.id}
                              className={`w-fit px-2 py-1 text-xs font-semibold rounded-full ${
                                getStatusInfo(supplier?.status).color
                              }`}
                            >
                              {getStatusInfo(supplier?.status).text}
                            </li>
                          ))}
                        </ul>

                        <span
                          className={`w-fit h-fit px-2 py-1 text-xs font-semibold rounded-full ${paidStatusInfo.color}`}
                        >
                          {paidStatusInfo.text}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {order?.updatedAt
                          ? format(order?.updatedAt, "dd MMM, yyyy", {
                              locale: ar,
                            })
                          : "-"}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        <Link
                          href={`admin/bills/product-order/${order?.orderCode}`}
                        >
                          <Button size="sm">
                            تفقد{" "}
                            <FontAwesomeIcon
                              icon={faArrowUpRightFromSquare}
                              className="text-xs"
                            />
                          </Button>
                        </Link>
                      </td>
                    </tr>
                  );
                })}
            </tbody>
          </table>

          {(!productsOrders || productsOrders.length === 0) && (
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

      <section className="bg-white rounded-lg shadow p-6">
        <header className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold">آخر طلبات الوجبات</h3>
          <span className="text-sm text-gray-500 flex gap-1 items-center">
            {mealsOrders?.length || 0} طلب إجمالي
            <Link href="/admin/bills?category=meals&page=1">
              <Button>
                تفقد جميع الطلبات
                <FontAwesomeIcon icon={faArrowUpRightFromSquare} />
              </Button>
            </Link>
          </span>
        </header>

        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  المرسل
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  المرسل إليه
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  السعر الإجمالي
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  الحالة | الدفع
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  التاريخ
                </th>
                <th></th>
              </tr>
            </thead>

            <tbody className="bg-white divide-y divide-gray-200">
              {mealsOrders
                ?.slice()
                .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))
                .slice(0, 5)
                .map((order, index) => {
                  const status =
                    order?.timeline && order?.timeline?.length > 0
                      ? order?.timeline?.[order?.timeline?.length - 1]?.status
                      : "pending";

                  const paidStatusInfo = order?.isPaid
                    ? statusMap.paid
                    : statusMap.unpaid;

                  return (
                    <tr key={index} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 truncate max-w-20">
                        <span className="truncate">
                          {order?.kitchenData?.name}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 truncate max-w-20">
                        <span className="truncate">
                          {order?.campaignData?.name}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 truncate max-w-20">
                        <span className="truncate">
                          {order?.totalPrice?.toFixed(2) || "-"}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span
                          className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                            getStatusInfo(status).color
                          }`}
                        >
                          {getStatusInfo(status).text}
                        </span>
                        <span
                          className={`w-fit h-fit mr-1 px-2 py-1 text-xs font-semibold rounded-full ${paidStatusInfo.color}`}
                        >
                          {paidStatusInfo.text}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {order?.updatedAt
                          ? format(order?.updatedAt, "dd MMM, yyyy", {
                              locale: ar,
                            })
                          : "-"}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        <Link
                          href={`admin/bills/meal-order/${order?.orderCode}`}
                        >
                          <Button size="sm">
                            تفقد{" "}
                            <FontAwesomeIcon
                              icon={faArrowUpRightFromSquare}
                              className="text-xs"
                            />
                          </Button>
                        </Link>
                      </td>
                    </tr>
                  );
                })}
            </tbody>
          </table>

          {(!mealsOrders || mealsOrders.length === 0) && (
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

      <section className="bg-white rounded-lg shadow p-6">
        <header className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold">آخر طلبات الفائض</h3>
          <span className="text-sm text-gray-500 flex gap-1 items-center">
            {surplusOrders?.length || 0} طلب إجمالي
            <Link href="/admin/bills?category=surplus&page=1">
              <Button>
                تفقد جميع الطلبات
                <FontAwesomeIcon icon={faArrowUpRightFromSquare} />
              </Button>
            </Link>
          </span>
        </header>

        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider truncate max-w-20">
                  الجمعية
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider truncate max-w-20">
                  المتبرع
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  الإسم
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  الحالة
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  التاريخ
                </th>
                <th></th>
              </tr>
            </thead>

            <tbody className="bg-white divide-y divide-gray-200">
              {surplusOrders
                ?.slice()
                .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))
                .slice(0, 5)
                .map((order, index) => {
                  const status =
                    order?.timeline && order?.timeline?.length > 0
                      ? order?.timeline?.[order?.timeline?.length - 1]?.status
                      : "pending";

                  return (
                    <tr key={index} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 truncate max-w-20">
                        <span className="truncate">
                          {order?.charityData?.name ||
                            order?.charityData?.name ||
                            "-"}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 truncate max-w-20">
                        <span className="truncate">
                          {order?.userData?.name || "-"}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 truncate">
                        {order?.title ? order?.title : "-"}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span
                          className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                            getStatusInfo(status).color
                          }`}
                        >
                          {getStatusInfo(status).text}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {order.updatedAt
                          ? format(new Date(order.updatedAt), "dd MMM, yyyy", {
                              locale: ar,
                            })
                          : "-"}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        <Link
                          href={`admin/bills/surplus-order/${order.orderCode}`}
                        >
                          <Button size="sm">
                            تفقد{" "}
                            <FontAwesomeIcon
                              icon={faArrowUpRightFromSquare}
                              className="text-xs"
                            />
                          </Button>
                        </Link>
                      </td>
                    </tr>
                  );
                })}
            </tbody>
          </table>

          {(!surplusOrders || surplusOrders.length === 0) && (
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
    </>
  );
}

export default AdminRecentRequestsTable;
