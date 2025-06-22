import DonationsOrderListItem from "./DonationsOrderListItem";

function DonationsOrderList({ orders }) {
  return (
    <ul className="space-y-4">
      {orders.map((order, index) => (
        <DonationsOrderListItem key={order._id + index} order={order} />
      ))}
    </ul>
  );
}

export default DonationsOrderList;
