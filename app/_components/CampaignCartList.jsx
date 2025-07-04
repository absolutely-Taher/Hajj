import CampaignCartListItem from "./CampaignCartListItem";

function CampaignCartList({ cart }) {
  const cartData = cart?.meals;
  const itemsData = cart?.mealsData;

  // Group meals by kitchen
  const groupedMeals = itemsData.reduce((groups, meal, index) => {
    const cartItem = cartData[index];
    const kitchenId = cartItem.kitchenId;

    if (!groups[kitchenId]) {
      groups[kitchenId] = {
        kitchenId,
        kitchenName: meal.kitchenData?.name || "مركز إعاشة غير محدد",
        meals: [],
        subtotal: 0,
      };
    }

    const itemTotal = cartItem.price * (cartItem.quantity || 1);
    groups[kitchenId].meals.push({
      item: {
        ...cartItem,
        kitchenId: meal.kitchenId,
        title: meal.title,
        slug: meal.slug,
        desc: meal.desc,
        appliedPrice: meal.appliedPrice,
        images: meal.images,
        tags: meal.tags,
        minimumOrderQuantity: meal.minimumOrderQuantity,
        stock: meal.stock,
        kitchenData: meal.kitchenData,
      },
      meal: meal,
    });
    groups[kitchenId].subtotal += itemTotal;

    return groups;
  }, {});

  const kitchenGroups = Object.values(groupedMeals);

  return (
    <ul className="col-span-2 space-y-6">
      {kitchenGroups.map((group) => (
        <li
          key={group.kitchenId}
          className="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden"
        >
          {/* kitchen Header */}
          <div className="px-4 py-3 bg-gray-50 border-b border-gray-100">
            <h4 className="font-medium text-sm text-gray-700">
              {group.kitchenName}
            </h4>
            <div className="flex justify-between items-center mt-1">
              <span className="text-xs text-gray-500">
                {group.meals.length}{" "}
                {group.meals.length === 1 ? "منتج" : "منتجات"}
              </span>
              <span className="text-xs font-medium text-primary-600">
                {group.subtotal.toFixed(2)} ر.س
              </span>
            </div>
          </div>

          {/* meals List */}
          <ul className="divide-y divide-gray-50">
            {group.meals.map(({ item, product }) => (
              <li key={item.id} className="p-4 md:p-6">
                <CampaignCartListItem item={item} />
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  );
}

export default CampaignCartList;
