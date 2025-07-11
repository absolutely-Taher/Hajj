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

function getPaymentStatus(status) {
  switch (status) {
    case "pending":
      return {
        color: "bg-yellow-100 text-yellow-700",
        icon: faClock,
        text: "قيد الانتظار",
      };
    case "paid":
      return {
        color: "bg-green-100 text-green-700",
        icon: faCheckCircle,
        text: "مدفوع",
      };
    case "unpaid":
      return {
        color: "bg-red-100 text-red-700",
        icon: faBan,
        text: "غير مدفوع",
      };

    default:
      return {
        color: "bg-gray-100 text-gray-700",
        icon: faClock,
        text: "قيد الانتظار",
      };
      break;
  }
}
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

function KitchenActivityTables() {
  const mealsRequests = useSelector(
    (state) => state.mealsOrder?.mealsOrder || []
  );
  const surplusRequests = useSelector(
    (state) => state.surplusRequests?.surplusRequests || []
  );
  const productsOrder = useSelector(
    (state) => state.productsOrder?.productsOrder || []
  );

  return (
    <>
      <section className="bg-white rounded-lg shadow p-6">
        <header className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold">آخر المشتريات</h3>
          <span className="text-sm text-gray-500 flex gap-1 items-center">
            {productsOrder?.length || 0} طلب إجمالي
            <Link href="/kitchen/orders">
              <Button>
                تفقد جميع المشتريات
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
                  الكود
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  السعر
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
              {productsOrder
                ?.slice()
                .sort((a, b) => new Date(a.updatedAt) - new Date(b.updatedAt))
                .slice(0, 5)
                .map((order, index) => {
                  let status = "pending";
                  if (order.timeline && order.timeline.length > 0) {
                    for (
                      let event = order.timeline.length - 1;
                      event >= 0;
                      event--
                    ) {
                      if (order.timeline[event].isComplete) {
                        status = order.timeline[event].status;
                        break;
                      }
                    }
                  }

                  const paidStatusInfo = order.isPaid
                    ? statusMap.paid
                    : statusMap.unpaid;

                  return (
                    <tr key={index} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 truncate max-w-20">
                        <span className="truncate">{order?.orderCode}</span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 truncate max-w-20">
                        <span className="truncate">
                          {order.totalPrice || 0}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap flex gap-1">
                        <span
                          className={`w-fit px-2 py-1 text-xs font-semibold rounded-full ${
                            getStatusInfo(status).color
                          }`}
                        >
                          {getStatusInfo(status).text}
                        </span>
                        <span
                          className={`w-fit px-2 py-1 text-xs font-semibold rounded-full ${paidStatusInfo.color}`}
                        >
                          {paidStatusInfo.text}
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
                        <Link href={`kitchen/orders/${order.orderCode}`}>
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

          {(!productsOrder || productsOrder.length === 0) && (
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
            {mealsRequests?.length || 0} طلب إجمالي
            <Link href="/kitchen/requests">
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
                  الحملة
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  السعر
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
              {mealsRequests
                ?.slice()
                .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))
                .slice(0, 5)
                .map((request, index) => {
                  const status =
                    request?.timeline && request?.timeline?.length > 0
                      ? request?.timeline?.[request?.timeline?.length - 1]
                          ?.status
                      : "pending";

                  const paidStatusInfo = request?.isPaid
                    ? statusMap.paid
                    : statusMap.unpaid;

                  return (
                    <tr key={index} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 truncate max-w-20">
                        <span className="truncate">
                          {request?.campaignData?.name}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 truncate max-w-20">
                        <span className="truncate">
                          {request.totalPrice || 0}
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
                          className={`w-fit mr-1 px-2 py-1 text-xs font-semibold rounded-full ${paidStatusInfo.color}`}
                        >
                          {paidStatusInfo.text}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {request.updatedAt
                          ? format(
                              new Date(request.updatedAt),
                              "dd MMM, yyyy",
                              { locale: ar }
                            )
                          : "-"}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        <Link href={`kitchen/requests/${request.orderCode}`}>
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

          {(!mealsRequests || mealsRequests.length === 0) && (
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
            {surplusRequests?.length || 0} طلب إجمالي
            <Link href="/kitchen/surplus-requests">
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
              {surplusRequests
                ?.slice()
                .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))
                .slice(0, 5)
                .map((request, index) => {
                  const status =
                    request.timeline && request.timeline.length > 0
                      ? request.timeline[request.timeline.length - 1].status
                      : "pending";

                  return (
                    <tr key={index} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 truncate max-w-20">
                        <span className="truncate">
                          {request?.charityData?.name}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 truncate max-w-20">
                        <span className="truncate">{request.title}</span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span
                          className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                            status === "pending"
                              ? "bg-yellow-100 text-yellow-800"
                              : status === "shipped"
                              ? "bg-blue-100 text-blue-800"
                              : "bg-green-100 text-green-800"
                          }`}
                        >
                          {status === "pending"
                            ? "قيد الإنتظار"
                            : status === "shipped"
                            ? "خارج للتوصيل"
                            : "تم التسليم"}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {request.updatedAt
                          ? format(
                              new Date(request.updatedAt),
                              "dd MMM, yyyy",
                              { locale: ar }
                            )
                          : "-"}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        <Link href={`kitchen/surplus-requests/${request.id}`}>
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

          {(!surplusRequests || surplusRequests.length === 0) && (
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

export default KitchenActivityTables;
