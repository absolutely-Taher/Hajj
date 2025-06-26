import MealsCartListItem from "./MealsCartListItem";

function MealsCartList({ cart, onClick }) {
  // Group meals by kitchen
  const groupedMeals = cart.mealsData.reduce((groups, meal, index) => {
    const cartItem = cart.meals[index];
    const kitchenId = cartItem.kitchenId;

    if (!groups[kitchenId]) {
      groups[kitchenId] = {
        kitchenId,
        kitchenName: meal.kitchenData?.name || "مطبخ غير محدد",
        meals: [],
        subtotal: 0,
      };
    }

    const itemTotal = cartItem.price * (cartItem.quantity || 1);
    groups[kitchenId].meals.push({
      item: cartItem,
      meal: meal,
    });
    groups[kitchenId].subtotal += itemTotal;

    return groups;
  }, {});

  const kitchenGroups = Object.values(groupedMeals);

  return (
    <div className="space-y-4">
      {kitchenGroups.map((group) => (
        <div
          key={group.kitchenId}
          className="border-b border-gray-100 last:border-b-0"
        >
          {/* Kitchen Header */}
          <div className="px-3 py-2 bg-gray-50 border-b border-gray-100">
            <h4 className="font-medium text-sm text-gray-700">
              {group.kitchenName}
            </h4>
            <div className="flex justify-between items-center mt-1">
              <span className="text-xs text-gray-500">
                {group.meals.length}{" "}
                {group.meals.length === 1 ? "وجبة" : "وجبات"}
              </span>
              <span className="text-xs font-medium text-primary-600">
                {group.subtotal.toFixed(2)} ر.س
              </span>
            </div>
          </div>

          {/* Meals List */}
          <ul className="divide-y divide-gray-50">
            {group.meals.map(({ item, meal }) => (
              <MealsCartListItem
                key={meal.id}
                item={item}
                meal={meal}
                onClick={onClick}
              />
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export default MealsCartList;
