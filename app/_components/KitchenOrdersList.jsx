import KitchenOrdersListItem from "./KitchenOrdersListItem";

function KitchenOrdersList({ orders }) {
  return (
    <ul className="space-y-4">
      {orders.map((order) => (
        <KitchenOrdersListItem key={order.id} order={order} />
      ))}
    </ul>
  );
}

export default KitchenOrdersList;
