import {
  faCalendar,
  faEnvelope,
  faPhone,
  faCheck,
  faTrash,
  faPencil,
  faEye,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Button from "./Button";
import Link from "next/link";

export default function WorkerCard({ worker }) {
  return (
    <li className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
      <div className="flex justify-between items-center px-6 py-4 bg-gray-50 rounded-t-xl border-b border-gray-100">
        <h2 className="text-xl font-semibold text-secondary">
          سعيد أحمد الزهراني
        </h2>
        {/* <span className="bg-green-100 text-green-600 px-3 py-1 rounded-full text-sm font-medium">
          نشط
        </span> */}
      </div>

      <div className="p-6 flex justify-between flex-col lg:items-center lg:flex-row gap-6 text-sm md:text-base">
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            {/* <span className="text-gray-500 min-w-[120px]">رقم الجوال:</span> */}
            <span className="text-white w-10 h-10 flex justify-center items-center bg-primary-400 rounded-full">
              <FontAwesomeIcon icon={faPhone} />
            </span>
            <span className="font-medium text-gray-700">0551234567</span>
          </div>
          <div className="flex items-center gap-2">
            {/* <span className="text-gray-500 min-w-[120px]">
              البريد الإلكتروني:
            </span> */}
            <span className="text-white w-10 h-10 flex justify-center items-center bg-primary-400 rounded-full">
              <FontAwesomeIcon icon={faEnvelope} />
            </span>
            <span className="font-medium text-gray-700 overflow-hidden whitespace-nowrap">
              saeed.alzahrani@example.com
            </span>
          </div>
          <div className="flex items-center gap-2">
            {/* <span className="text-gray-500 min-w-[120px]">تاريخ الانضمام:</span> */}
            <span className="text-white w-10 h-10 flex justify-center items-center bg-primary-400 rounded-full">
              <FontAwesomeIcon icon={faCalendar} />
            </span>
            <span className="font-medium text-gray-700">10 فبراير 2023</span>
          </div>
        </div>

        <div className="bg-gray-50 rounded-lg p-5">
          <h3 className="text-lg font-semibold text-center mb-4 pb-2 border-b border-gray-200">
            الصلاحيات
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            <PolicyCheckbox policy="الصلاحية الأولى" />
            <PolicyCheckbox policy="الصلاحية الثانية" />
            <PolicyCheckbox policy="الصلاحية الثالثة" />
            <PolicyCheckbox policy="الصلاحية الرابعة" />
            <PolicyCheckbox policy="الصلاحية الخامسة" />
            <PolicyCheckbox policy="الصلاحية السادسة" />
          </div>
        </div>
      </div>

      <div className="flex gap-2 px-4 py-3 bg-gray-50 rounded-b-xl border-t border-gray-100">
        <Button type="danger">
          <FontAwesomeIcon icon={faTrash} />
          <span>حذف</span>
        </Button>
        <Button type="warning">
          <FontAwesomeIcon icon={faPencil} />
          <span>تعديل</span>
        </Button>
        <Link href={`/admin/workers/${worker.id}`}>
          <Button>
            <FontAwesomeIcon icon={faEye} />
            <span>تفاصيل</span>
          </Button>
        </Link>
      </div>
    </li>
  );
}

function PolicyCheckbox({ policy }) {
  return (
    <div className="flex items-center gap-2">
      <label className="custom-checkbox">
        <input type="checkbox" id={policy} />
        <span>
          <FontAwesomeIcon icon={faCheck} />
        </span>
      </label>
      <span className="text-gray-700 text-sm">{policy}</span>
    </div>
  );
}
