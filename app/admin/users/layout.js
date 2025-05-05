import UsersTabs from "@/app/_components/UsersTabs";

import {
  faHandHoldingDollar,
  faPeopleGroup,
  faTriangleExclamation,
  faTruck,
  faTruckRampBox,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

const links = [
  {
    href: "/admin/users",
    label: "الحملات",
    icon: <FontAwesomeIcon icon={faPeopleGroup} />,
  },
  {
    href: "/admin/users/supplyers",
    label: "الموردين",
    icon: <FontAwesomeIcon icon={faTruck} />,
  },
  {
    href: "/admin/users/food-centers",
    label: "شركات الإعاشة",
    icon: <FontAwesomeIcon icon={faTruckRampBox} />,
  },
  {
    href: "/admin/users/charities",
    label: "الجمعيات الخيرية",
    icon: <FontAwesomeIcon icon={faHandHoldingDollar} />,
  },
];

export default function Layout({ children }) {
  return (
    <div className="flex flex-col gap-4 h-screen">
      <UsersTabs links={links} />

      <div className="relative">
        <h2 className="absolute right-0 -bottom-13.5 bg-amber-300 py-2 px-4 rounded-lg text-center text-sm font-bold">
          <FontAwesomeIcon icon={faTriangleExclamation} className="ml-3" />
          هذه معلومات غير دقيقة, هي فقط للاختبار
        </h2>
        {children}
      </div>
    </div>
  );
}
