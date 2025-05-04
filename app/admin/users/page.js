import UserTable from "@/app/_components/UserTable";

const users = [
  {
    id: "المعرف",
    name: "الاسم",
    numberOfPeople: "عدد الأشخاص",
    dateJoined: "تاريخ الانضمام",
    description: "الوصف",
    image: "الصورة",
  },
  {
    id: 1,
    name: "حملة خادم الحرمين",
    numberOfPeople: 500,
    dateJoined: "2023-11-01",
    description:
      "توفير الوجبات الساخنة والمياه للحجاج في المشاعر المقدسة خلال موسم الحج.",
    image: null,
  },
  {
    id: 2,
    name: "حملة ضيوف الرحمن",
    numberOfPeople: 350,
    dateJoined: "2024-02-15",
    description:
      "خدمات نقل ومرافقة للحجاج والمعتمرين من المطار إلى أماكن الإقامة والمشاعر.",
    image: null,
  },
  {
    id: 3,
    name: "حملة راحة الحاج",
    numberOfPeople: 280,
    dateJoined: "2022-05-10",
    description: "توفير سلال غذائية وعبوات ماء في عرفات ومزدلفة ومنى.",
    image: null,
  },
  {
    id: 4,
    name: "حملة إفطار المعتمر",
    numberOfPeople: 400,
    dateJoined: "2023-03-20",
    description: "توزيع وجبات إفطار وسحور على المعتمرين داخل الحرم وفي محيطه.",
    image: null,
  },
  {
    id: 5,
    name: "حملة العناية بالحاج",
    numberOfPeople: 150,
    dateJoined: "2021-07-01",
    description: "خدمات طبية وإسعافية أولية للحجاج والمعتمرين داخل المشاعر.",
    image: null,
  },
  {
    id: 6,
    name: "حملة طريق الحجيج",
    numberOfPeople: 320,
    dateJoined: "2023-06-18",
    description: "توزيع عبوات ماء ووجبات خفيفة على الحجاج أثناء تنقلاتهم.",
    image: null,
  },
  {
    id: 7,
    name: "حملة مكة تجمعنا",
    numberOfPeople: 275,
    dateJoined: "2024-01-10",
    description: "تنظيم حملات توعوية وإرشادية للحجاج بلغات متعددة في مكة.",
    image: null,
  },
  {
    id: 8,
    name: "حملة خير الزاد",
    numberOfPeople: 200,
    dateJoined: "2022-08-25",
    description: "توفير وجبات جاهزة وأكياس نوم للحجاج المتأخرين في السكن.",
    image: null,
  },
  {
    id: 9,
    name: "حملة التيسير على الحاج",
    numberOfPeople: 370,
    dateJoined: "2023-04-11",
    description: "توزيع مستلزمات شخصية وملابس إحرام للمحتاجين من الحجاج.",
    image: null,
  },
  {
    id: 10,
    name: "حملة أمنيات الحجيج",
    numberOfPeople: 180,
    dateJoined: "2024-05-01",
    description: "توفير باقات اتصال وإنترنت مجاناً لتيسير التواصل للحجاج.",
    image: null,
  },
];

export default function Page() {
  return <UserTable users={users} />;
}
