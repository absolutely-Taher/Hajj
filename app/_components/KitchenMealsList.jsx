// import KitchenMealsListItem from "./KitchenMealsListItem";

import KitchenMealsListItem from "./KitchenMealsListItem";

function KitchenMealsList({ meals }) {
  return (
    <div className="mb-4">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-bold text-secondary-800">
          الوجبات المتاحة
        </h2>

        <span className="text-sm text-gray-500">
          إجمالي: {meals.length} {meals.length === 1 ? "وجبة" : "وجبات"}
        </span>
      </div>

      {meals.length === 0 ? (
        <div className="bg-white rounded-lg p-8 text-center shadow-sm">
          <p className="text-lg text-secondary-800">
            لا توجد وجبات تطابق معايير البحث
          </p>
          <p className="text-sm text-gray-500 mt-2">
            يرجى تغيير معايير البحث أو الفلترة وإعادة المحاولة
          </p>
        </div>
      ) : (
        <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {meals.map((meal) => (
            <KitchenMealsListItem key={meal.id} meal={meal} />
          ))}
        </ul>
      )}
    </div>
  );
}

export default KitchenMealsList;
