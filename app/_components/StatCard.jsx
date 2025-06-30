import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

function StatCard({ card }) {
  return (
    <li className="bg-white rounded-lg shadow p-4 border border-gray-100 hover:shadow-md transition-shadow flex items-center gap-6">
      <span className="text-4xl" style={{ color: card.color }}>
        <FontAwesomeIcon icon={card.icon} />
      </span>

      <div>
        <div className="text-lg font-semibold">
          {card.value} {card?.valueLabel}
        </div>
        <div className="text-xs text-gray-500">{card.label}</div>
      </div>
    </li>
  );
}

export default StatCard;
