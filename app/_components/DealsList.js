import DealsListItem from "./DealsListItem";

function DealsList({ data }) {
  return (
    <ul className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
      {data.map((deal) => (
        <DealsListItem key={deal.id} deal={deal} />
      ))}
    </ul>
  );
}

export default DealsList;
