import {
  faClock,
  faShieldAlt,
  faTruck,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { getStatusInfo } from "../_lib/utils/helpers";

// Timeline steps for progress indicator
const timelineSteps = [
  { status: "pending", label: "تم الطلب", icon: faClock },
  { status: "shipped", label: "خارج للتوصيل", icon: faTruck },
  { status: "delivered", label: "تم التسليم", icon: faShieldAlt },
];

function OrderProgressTimeline({ currentStatus }) {
  const statusInfo = getStatusInfo(currentStatus);

  return (
    <section className="bg-white rounded-lg shadow-sm p-6 mb-8 relative">
      <div className="flex items-center justify-between mb-4">
        {timelineSteps.map((step, index) => {
          const isActive =
            timelineSteps.findIndex((s) => s.status === currentStatus) >= index;
          const isCurrent = step.status === currentStatus;

          return (
            <div key={step.status} className="flex flex-col items-center">
              <span
                className={`w-12 h-12 rounded-full flex items-center justify-center mb-2 ${
                  isActive
                    ? isCurrent
                      ? "bg-primary-500 text-white"
                      : "bg-green-500 text-white"
                    : "bg-gray-200 text-gray-500"
                }`}
              >
                <FontAwesomeIcon icon={step.icon} className="text-sm" />
              </span>
              <span
                className={`text-xs text-center ${
                  isActive ? "text-gray-800" : "text-gray-500"
                }`}
              >
                {step.label}
              </span>
            </div>
          );
        })}
      </div>

      {/* Progress Bar */}
      <div className="relative h-1 bg-gray-200 rounded-full">
        <div
          className="absolute top-0 right-0 h-full bg-primary-500 rounded-full transition-all duration-500"
          style={{
            width: `${
              timelineSteps.findIndex((s) => s.status === currentStatus) * 50
            }%`,
          }}
        ></div>
      </div>
    </section>
  );
}

export default OrderProgressTimeline;
