import SurplusMealsListItem from "./SurplusMealsListItem";

function SurplusMealsList({ leftovers }) {
  return (
    <section className="mb-4" aria-labelledby="leftovers-title">
      <div className="flex justify-between items-center mb-4">
        <h2
          id="leftovers-title"
          className="text-lg font-bold text-secondary-800"
        >
          قائمة فائض الوجبات
        </h2>
        <span className="text-sm text-gray-500">
          إجمالي: {leftovers.length} {leftovers.length === 1 ? "عنصر" : "عناصر"}
        </span>
      </div>

      {leftovers.length === 0 ? (
        <div className="bg-white rounded-lg p-8 text-center shadow-sm">
          <p className="text-lg text-secondary-800">
            لا يوجد فائض وجبات يطابق معايير البحث
          </p>
          <p className="text-sm text-gray-500 mt-2">
            يرجى تغيير معايير البحث أو الفلترة وإعادة المحاولة
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {leftovers.map((leftover) => {
            return (
              <SurplusMealsListItem key={leftover.id} leftover={leftover} />
            );
          })}
        </div>
      )}
    </section>
  );
}

export default SurplusMealsList;
