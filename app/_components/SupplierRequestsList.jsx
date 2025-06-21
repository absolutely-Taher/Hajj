import SupplierRequestsListItem from "./SupplierRequestsListItem";

function SupplierRequestsList({ requests }) {
  return (
    <div className="mb-4">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-bold text-secondary-800">
          قائمة طلبات التوريد
        </h2>
        <span className="text-sm text-gray-500">
          إجمالي: {requests.length} {requests.length === 1 ? "طلب" : "طلبات"}
        </span>
      </div>

      {requests.length === 0 ? (
        <div className="bg-white rounded-lg p-8 text-center shadow-sm">
          <p className="text-lg text-secondary-800">
            لا توجد طلبات تطابق معايير البحث
          </p>
          <p className="text-sm text-gray-500 mt-2">
            يرجى تغيير معايير البحث أو الفلترة وإعادة المحاولة
          </p>
        </div>
      ) : (
        <ul className="space-y-4">
          {requests.map((request) => {
            return (
              <SupplierRequestsListItem key={request._id} request={request} />
            );
          })}
        </ul>
      )}
    </div>
  );
}

export default SupplierRequestsList;
