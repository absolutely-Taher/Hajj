import SurplusRequestsListItem from "./SurplusRequestsListItem";

function SurplusRequestsList({ requests }) {
  return (
    <div className="mb-4">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-bold text-secondary-800">
          قائمة طلبات التبرعات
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
          {requests.map((order) => {
            return <SurplusRequestsListItem key={order.id} order={order} />;
          })}
        </ul>
      )}
    </div>
  );
}

export default SurplusRequestsList;
