"use client";

import {
  faArrowUpRightFromSquare,
  faBan,
  faBox,
  faCheckCircle,
  faClock,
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

function SupplierActivitiesTables() {
  const requests = useSelector((state) => state.requests?.requests || []);
  const surplusRequests = useSelector(
    (state) => state.surplusRequests?.surplusRequests || []
  );

  return (
    <>
      <section className="bg-white rounded-lg shadow p-6">
        <header className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold">آخر طلبات المنتجات</h3>
          <span className="text-sm text-gray-500 flex gap-1 items-center">
            {requests?.length || 0} طلب إجمالي
            <Link href="/supplier/requests">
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
                  المركز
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
              {requests
                ?.slice()
                .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))
                .slice(0, 5)
                .map((request, index) => {
                  const paidStatusInfo = request?.orderData?.isPaid
                    ? statusMap?.paid
                    : statusMap?.unpaid;

                  return (
                    <tr key={index} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 truncate max-w-15">
                        <span className="truncate">
                          {request?.orderData?.kitchenData?.name}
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
                            getStatusInfo(request?.status).color
                          }`}
                        >
                          {getStatusInfo(request?.status).text}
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
                        <Link href={`supplier/requests/${request.orderId}`}>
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

          {(!requests || requests.length === 0) && (
            <div className="text-center py-8 text-gray-500">
              <FontAwesomeIcon
                icon={faBox}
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
            <Link href="/supplier/surplus-requests">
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
                  الجمعية
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  الإسم{" "}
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
                .map((request, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 truncate max-w-15">
                      <span className="truncate">
                        {request?.userData?.name}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 truncate max-w-20">
                      <span className="truncate">{request.title}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                          request.status === "pending"
                            ? "bg-yellow-100 text-yellow-800"
                            : request.status === "shipped"
                            ? "bg-blue-100 text-blue-800"
                            : "bg-green-100 text-green-800"
                        }`}
                      >
                        {request.status === "pending"
                          ? "قيد الإنتظار"
                          : request.status === "shipped"
                          ? "خارج للتوصيل"
                          : "تم التسليم"}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {request.updatedAt
                        ? format(new Date(request.updatedAt), "dd MMM, yyyy", {
                            locale: ar,
                          })
                        : "-"}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      <Link href={`supplier/surplus-requests/${request.id}`}>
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
                ))}
            </tbody>
          </table>

          {(!surplusRequests || surplusRequests.length === 0) && (
            <div className="text-center py-8 text-gray-500">
              <FontAwesomeIcon
                icon={faBox}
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

export default SupplierActivitiesTables;
