"use client";

import MealsListItem from "./MealsListItem";

function MealsList({ meals }) {
  if (meals.length === 0)
    return (
      <div className="col-span-full flex flex-col items-center justify-center py-16">
        <span className="text-lg text-secondary-800 font-semibold mb-2">
          لا توجد وجبات مطابقة للبحث أو الفلاتر
        </span>
        <span className="text-gray-400">
          جرّب تغيير معايير البحث أو الفلاتر
        </span>
      </div>
    );

  return (
    <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {meals.map((meal) => (
        <MealsListItem key={meal._id} meal={meal} />
      ))}
    </ul>
  );
}

export default MealsList;
