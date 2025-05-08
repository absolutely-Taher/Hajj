import UserTable from "@/app/_components/UserTable";

const users = [
  {
    id: 1,
    name: "الاسم",
    type: "نوع الإمداد",
    dateJoined: "تاريخ_الانضمام",
    description: "الوصف",
    rating: "التقييم",
    companyName: "اسم الشركة",
    phone: "رقم الهاتف",
    image: "الصورة",
  },
  {
    id: 1,
    name: "شركة زمزم للمياه",
    type: "مياه",
    dateJoined: "2022-03-15",
    description:
      "توفير عبوات مياه زمزم المعبأة وتوزيعها على الحجاج والمعتمرين.",
    rating: 4.8,
    companyName: "شركة زمزم للمياه",
    phone: "0599999999",
    image: null,
  },
  {
    id: 2,
    name: "مؤسسة الحرمين للتموين",
    type: "أطعمة",
    dateJoined: "2023-04-10",
    description: "تجهيز وجبات غذائية ساخنة وتوزيعها في عرفات ومنى.",
    rating: 4.6,
    companyName: "مؤسسة الحرمين للتموين",
    phone: "0599999999",
    image: null,
  },
  {
    id: 3,
    name: "مركز العناية الطبية",
    type: "مستلزمات طبية",
    dateJoined: "2021-07-01",
    description: "توفير معدات إسعافات أولية ومواد تعقيم لحملات الحج.",
    rating: 4.3,
    companyName: "مركز العناية الطبية",
    phone: "0599999999",
    image: null,
  },
  {
    id: 4,
    name: "مؤسسة خيام السلام",
    type: "معدات خيام",
    rating: 4.7,
    dateJoined: "2022-08-20",
    description: "توريد خيام مكيفة ومفروشة لاستخدامها في منى وعرفات.",
    companyName: "مؤسسة خيام السلام",
    phone: "0599999999",
    image: null,
  },
  {
    id: 5,
    name: "شركة الراشد للنقل",
    type: "نقل",
    dateJoined: "2023-05-05",
    description: "توفير حافلات مكيفة لنقل الحجاج بين المشاعر المقدسة.",
    rating: 4.5,
    companyName: "شركة الراشد للنقل",
    phone: "0599999999",
    image: null,
  },
  {
    id: 6,
    name: "شركة التغليف الحديثة",
    type: "تغليف وتوزيع",
    dateJoined: "2024-01-12",
    description:
      "تغليف الوجبات والسلال الغذائية وتوزيعها بشكل منظم على الحجاج.",
    rating: 4.2,
    companyName: "شركة التغليف الحديثة",
    phone: "0599999999",
    image: null,
  },
];

export default function Page() {
  return <UserTable users={users} />;
}
