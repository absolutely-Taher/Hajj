import UserTable from "@/app/_components/UserTable";

const users = [
  {
    id: "المعرف",
    name: "الاسم",
    numberOfPeople: "عدد الأشخاص",
    dateJoined: "تاريخ الانضمام",
    description: "الوصف",
    companyName: "اسم الشركة",
    phone: "رقم الهاتف",
    image: "الصورة",
  },
  {
    id: 1,
    name: "حملة خادم الحرمين",
    numberOfPeople: 500,
    dateJoined: "2023-11-01",
    description:
      "توفير الوجبات الساخنة والمياه للحجاج في المشاعر المقدسة خلال موسم الحج.",
    companyName: "شركة الحمد للخدمات الغذائية",
    phone: "0599999999",
    image: null,
  },
  {
    id: 2,
    name: "حملة ضيوف الرحمن",
    numberOfPeople: 350,
    dateJoined: "2024-02-15",
    description:
      "خدمات نقل ومرافقة للحجاج والمعتمرين من المطار إلى أماكن الإقامة والمشاعر.",
    companyName: "شركة الحمد للخدمات الغذائية",
    phone: "0599999999",
    image: null,
  },
  {
    id: 3,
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
    id: 4,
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
    id: 5,
    name: "مركز نور الغذائي",
    location: "منى",
    dateJoined: "2022-06-01",
    description: "تحضير وتوزيع وجبات غذائية ساخنة للحجاج طوال أيام التشريق.",
    companyName: "شركة الحمد للخدمات الغذائية",
    phone: "0599999999",
    image: null,
  },
  {
    id: 6,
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
    id: 7,
    name: "مركز زمزم للتموين",
    location: "عرفات",
    dateJoined: "2021-07-10",
    description: "تقديم وجبات الإفطار والسحور خلال موسم العمرة في رمضان.",
    companyName: "شركة الحمد للخدمات الغذائية",
    phone: "0599999999",
    image: null,
  },
  {
    id: 8,
    name: "مركز ضيافة الحجيج",
    location: "مزدلفة",
    dateJoined: "2022-08-22",
    description: "توزيع وجبات خفيفة ووجبات طوارئ للحجاج المتأخرين.",
    companyName: "شركة الحمد للخدمات الغذائية",
    phone: "0599999999",
    image: null,
  },
  {
    id: 9,
    name: "مركز المائدة الخيرية",
    location: "المدينة المنورة",
    dateJoined: "2023-04-05",
    description: "تحضير وجبات غذائية يومية وتوزيعها عند المسجد النبوي.",
    companyName: "شركة الحمد للخدمات الغذائية",
    phone: "0599999999",
    image: null,
  },
  {
    id: 10,
    name: "مركز طعام الرحمن",
    location: "مكة المكرمة",
    dateJoined: "2024-01-01",
    description: "إعداد سلال غذائية ووجبات ساخنة بالتعاون مع حملات الحج.",
    companyName: "شركة الحمد للخدمات الغذائية",
    phone: "0599999999",
    image: null,
  },
  {
    id: 11,
    name: "جمعية الإحسان الخيرية",
    location: "مكة المكرمة",
    dateJoined: "2021-12-10",
    description: "تقديم الدعم المالي والعيني للحجاج من ذوي الدخل المحدود.",
    companyName: "شركة الحمد للخدمات الغذائية",
    phone: "0599999999",
    image: null,
  },
  {
    id: 12,
    name: "مؤسسة سقيا الحاج",
    location: "منى",
    dateJoined: "2022-06-15",
    description: "توزيع مياه الشرب الباردة في المشاعر المقدسة طوال موسم الحج.",
    companyName: "شركة الحمد للخدمات الغذائية",
    phone: "0599999999",
    image: null,
  },
  {
    id: 13,
    name: "جمعية العون والإغاثة",
    location: "المدينة المنورة",
    dateJoined: "2023-03-01",
    description: "توفير سلال غذائية ووجبات للحجاج والمعتمرين المحتاجين.",
    companyName: "شركة الحمد للخدمات الغذائية",
    phone: "0599999999",
    image: null,
  },
];

export default function Page() {
  return (
    <>
      <h2>Filters</h2>

      <UserTable users={users} />
    </>
  );
}
