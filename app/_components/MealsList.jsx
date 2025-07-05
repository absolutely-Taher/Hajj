"use client";

import MealsListItem from "./MealsListItem";

function MealsListSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array.from({ length: 6 }).map((_, index) => (
        <div
          key={index}
          className="bg-white rounded-lg shadow-sm overflow-hidden animate-pulse"
        >
          <div className="h-48 bg-gray-200"></div>
          <div className="p-4 space-y-3">
            <div className="h-4 bg-gray-200 rounded w-3/4"></div>
            <div className="h-3 bg-gray-200 rounded w-1/2"></div>
            <div className="h-3 bg-gray-200 rounded w-2/3"></div>
            <div className="flex justify-between items-center pt-2">
              <div className="h-6 bg-gray-200 rounded w-16"></div>
              <div className="h-8 bg-gray-200 rounded w-20"></div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function MealsList({ meals, isLoading = false }) {
  // if (isLoading) {
  //   return <MealsListSkeleton />;
  // }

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
