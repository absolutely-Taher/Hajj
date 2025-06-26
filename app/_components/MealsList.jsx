"use client";

import MealsListItem from "./MealsListItem";

function MealsList({ meals }) {
  return (
    <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {meals.map((meal) => (
        <MealsListItem key={meal.id} meal={meal} />
      ))}
    </ul>
  );
}

export default MealsList;
