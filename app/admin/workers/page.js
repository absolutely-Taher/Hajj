import Button from "@/app/_components/Button";
import WorkerCard from "@/app/_components/WorkerCard";
import { faPlus } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

const data = [
  {
    id: 1,
    name: "سعيد أحمد الزهراني",
    age: 38,
    policies: {
      policy1: true,
      policy2: false,
      policy3: true,
      policy4: false,
      policy5: true,
      policy6: false,
    },
    dateJoined: "2023-02-10",
    phone: "0551234567",
  },
  {
    id: 2,
    name: "عبدالله فهد القحطاني",
    age: 44,
    policies: {
      policy1: false,
      policy2: true,
      policy3: false,
      policy4: true,
      policy5: true,
      policy6: true,
    },
    dateJoined: "2022-11-05",
    phone: "0569876543",
  },
  {
    id: 3,
    name: "محمد خالد الشمري",
    age: 29,
    policies: {
      policy1: true,
      policy2: true,
      policy3: false,
      policy4: false,
      policy5: true,
      policy6: false,
    },
    dateJoined: "2023-07-20",
    phone: "0543219876",
  },
  {
    id: 4,
    name: "علي حسن الحربي",
    age: 35,
    policies: {
      policy1: false,
      policy2: false,
      policy3: true,
      policy4: true,
      policy5: false,
      policy6: true,
    },
    dateJoined: "2021-05-15",
    phone: "0539988776",
  },
  {
    id: 5,
    name: "فواز ناصر العتيبي",
    age: 41,
    policies: {
      policy1: true,
      policy2: true,
      policy3: true,
      policy4: true,
      policy5: false,
      policy6: false,
    },
    dateJoined: "2020-09-30",
    phone: "0581112233",
  },
  {
    id: 6,
    name: "إبراهيم محمد العسيري",
    age: 33,
    policies: {
      policy1: true,
      policy2: false,
      policy3: false,
      policy4: true,
      policy5: true,
      policy6: true,
    },
    dateJoined: "2023-01-12",
    phone: "0593331122",
  },
  {
    id: 7,
    name: "خالد عبدالله المالكي",
    age: 46,
    policies: {
      policy1: false,
      policy2: true,
      policy3: true,
      policy4: false,
      policy5: false,
      policy6: true,
    },
    dateJoined: "2019-03-22",
    phone: "0577643321",
  },
  {
    id: 8,
    name: "ماجد علي الشهراني",
    age: 31,
    policies: {
      policy1: true,
      policy2: true,
      policy3: true,
      policy4: false,
      policy5: false,
      policy6: true,
    },
    dateJoined: "2022-06-11",
    phone: "0501239988",
  },
  {
    id: 9,
    name: "سامي حسن الجهني",
    age: 39,
    policies: {
      policy1: true,
      policy2: false,
      policy3: false,
      policy4: true,
      policy5: true,
      policy6: false,
    },
    dateJoined: "2021-08-19",
    phone: "0517766554",
  },
  {
    id: 10,
    name: "عبدالرحمن صالح المطيري",
    age: 28,
    policies: {
      policy1: false,
      policy2: false,
      policy3: true,
      policy4: true,
      policy5: true,
      policy6: true,
    },
    dateJoined: "2023-10-01",
    phone: "0523322114",
  },
  {
    id: 11,
    name: "فيصل سعد الدوسري",
    age: 37,
    policies: {
      policy1: true,
      policy2: true,
      policy3: false,
      policy4: false,
      policy5: true,
      policy6: true,
    },
    dateJoined: "2020-12-17",
    phone: "0556677889",
  },
  {
    id: 12,
    name: "عبدالمجيد ناصر اليامي",
    age: 42,
    policies: {
      policy1: false,
      policy2: true,
      policy3: true,
      policy4: false,
      policy5: false,
      policy6: false,
    },
    dateJoined: "2022-02-24",
    phone: "0562244668",
  },
  {
    id: 13,
    name: "بندر حمد السبيعي",
    age: 30,
    policies: {
      policy1: true,
      policy2: false,
      policy3: true,
      policy4: true,
      policy5: true,
      policy6: false,
    },
    dateJoined: "2023-04-03",
    phone: "0533335555",
  },
  {
    id: 14,
    name: "سلمان راشد العتيبي",
    age: 48,
    policies: {
      policy1: false,
      policy2: false,
      policy3: false,
      policy4: true,
      policy5: true,
      policy6: true,
    },
    dateJoined: "2018-11-07",
    phone: "0588765432",
  },
  {
    id: 15,
    name: "طارق فهد البلوي",
    age: 36,
    policies: {
      policy1: true,
      policy2: true,
      policy3: true,
      policy4: false,
      policy5: false,
      policy6: true,
    },
    dateJoined: "2021-09-28",
    phone: "0506655443",
  },
  {
    id: 16,
    name: "عمار عبدالله الحارثي",
    age: 32,
    policies: {
      policy1: false,
      policy2: true,
      policy3: false,
      policy4: true,
      policy5: true,
      policy6: true,
    },
    dateJoined: "2023-03-18",
    phone: "0591122334",
  },
  {
    id: 17,
    name: "أحمد علي الغامدي",
    age: 34,
    policies: {
      policy1: true,
      policy2: false,
      policy3: true,
      policy4: false,
      policy5: true,
      policy6: false,
    },
    dateJoined: "2022-07-06",
    phone: "0512233445",
  },
  {
    id: 18,
    name: "صالح محمد الزيدي",
    age: 45,
    policies: {
      policy1: false,
      policy2: false,
      policy3: true,
      policy4: true,
      policy5: true,
      policy6: true,
    },
    dateJoined: "2020-10-10",
    phone: "0573344556",
  },
  {
    id: 19,
    name: "حسن عبدالعزيز باوزير",
    age: 27,
    policies: {
      policy1: true,
      policy2: true,
      policy3: false,
      policy4: false,
      policy5: false,
      policy6: true,
    },
    dateJoined: "2023-08-22",
    phone: "0528877665",
  },
  {
    id: 20,
    name: "رائد سالم السلمي",
    age: 40,
    policies: {
      policy1: true,
      policy2: false,
      policy3: true,
      policy4: true,
      policy5: false,
      policy6: false,
    },
    dateJoined: "2021-01-15",
    phone: "0509988776",
  },
];

export default function Page() {
  return (
    <div className="flex flex-col gap-4 items-end">
      <Button>
        <span>
          <FontAwesomeIcon icon={faPlus} />
        </span>
        <span>إضافة موظف</span>
      </Button>

      <>
        {/* <li
            key={worker.id}
            className="w-full flex flex-col md:flex-row gap-3 bg-grey-300 p-4 rounded-xl"
          >
            <div className="flex flex-col gap-2 justify-center items-center">
              <h3 className="bg-white p-2 rounded-xl w-full font-bold">
                {worker.name}
              </h3>
              <h3 className="bg-white p-2 rounded-xl w-full">{worker.phone}</h3>
              <h3 className="bg-white p-2 rounded-xl w-full">
                {worker.dateJoined}
              </h3>
            </div>

            <div className="flex-1 bg-white rounded-xl p-3">
              <h3 className="text-lg text-center font-bold mb-3">الصلاحيات</h3>

              <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                {Object.entries(worker.policies).map(([policy, value]) => (
                  <li key={policy} className="flex gap-2 items-center">
                    <input
                      type="checkbox"
                      checked={value}
                      // value={value}
                      // onChange={() => {}}
                      name={policy}
                      id={policy}
                      className="w-4 h-4 accent-primary-400"
                    />
                    <label htmlFor={policy}>{policy}</label>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-2 items-center justify-center">
              <button className="flex gap-3 items-center px-3 py-1.5 rounded-xl bg-red-500 text-white w-full justify-center">
                <span>حذف</span>
                <span>
                  <FontAwesomeIcon icon={faTrash} />
                </span>
              </button>
              <button className="flex gap-3 items-center px-3 py-1.5 rounded-xl bg-secondary-500 text-white w-full justify-center">
                <span>تعديل</span>
                <span>
                  <FontAwesomeIcon icon={faPen} />
                </span>
              </button>
              <button className="flex gap-3 items-center px-3 py-1.5 rounded-xl bg-primary-400 text-white w-full justify-center">
                <span>تفاصيل</span>
                <span className="rotate-270">
                  <FontAwesomeIcon icon={faArrowUpRightFromSquare} />
                </span>
              </button>
            </div>
          </li> */}
      </>

      <ul className="flex flex-col gap-6 w-full">
        {data.map((worker) => (
          <WorkerCard key={worker.id} worker={worker} />
        ))}
      </ul>
    </div>
  );
}
