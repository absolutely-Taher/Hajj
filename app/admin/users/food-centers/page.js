import UserTable from "@/app/_components/UserTable";

const users = [
  {
    id: "المعرف",
    name: "الاسم",
    location: "الموقع",
    dateJoined: "تاريخ الانضمام",
    description: "الوصف",
    companyName: "اسم الشركة",
    phone: "رقم الهاتف",
    image: "الصورة",
  },
  {
    id: 1,
    name: "مركز نور الغذائي",
    location: "منى",
    dateJoined: "2022-06-01",
    description: "تحضير وتوزيع وجبات غذائية ساخنة للحجاج طوال أيام التشريق.",
    companyName: "شركة الحمد للخدمات الغذائية",
    phone: "0599999999",
    image: null,
  },
  {
    id: 2,
    name: "مطبخ البركة المركزي",
    location: "مكة المكرمة",
    dateJoined: "2023-03-18",
    description:
      "تحضير وجبات جاهزة وتوزيعها على حملات الحج بالتنسيق مع الجمعيات الخيرية.",
    companyName: "شركة الحمد للخدمات الغذائية",
    phone: "0599999999",
    image: null,
  },
  {
    id: 3,
    name: "مركز زمزم للتموين",
    location: "عرفات",
    dateJoined: "2021-07-10",
    description: "تقديم وجبات الإفطار والسحور خلال موسم العمرة في رمضان.",
    companyName: "شركة الحمد للخدمات الغذائية",
    phone: "0599999999",
    image: null,
  },
  {
    id: 4,
    name: "مركز ضيافة الحجيج",
    location: "مزدلفة",
    dateJoined: "2022-08-22",
    description: "توزيع وجبات خفيفة ووجبات طوارئ للحجاج المتأخرين.",
    companyName: "شركة الحمد للخدمات الغذائية",
    phone: "0599999999",
    image: null,
  },
  {
    id: 5,
    name: "مركز المائدة الخيرية",
    location: "المدينة المنورة",
    dateJoined: "2023-04-05",
    description: "تحضير وجبات غذائية يومية وتوزيعها عند المسجد النبوي.",
    companyName: "شركة الحمد للخدمات الغذائية",
    phone: "0599999999",
    image: null,
  },
  {
    id: 6,
    name: "مركز طعام الرحمن",
    location: "مكة المكرمة",
    dateJoined: "2024-01-01",
    description: "إعداد سلال غذائية ووجبات ساخنة بالتعاون مع حملات الحج.",
    companyName: "شركة الحمد للخدمات الغذائية",
    phone: "0599999999",
    image: null,
  },
];

export default function Page() {
  return <UserTable users={users} />;
}
