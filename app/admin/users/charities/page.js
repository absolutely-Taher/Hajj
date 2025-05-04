import UserTable from "@/app/_components/UserTable";

const users = [
  {
    id: "المعرف",
    name: "الاسم",
    location: "مكة المكرمة",
    dateJoined: "تاريخ الانضمام",
    description: "الوصف",
    image: "الصورة",
  },
  {
    id: 1,
    name: "جمعية الإحسان الخيرية",
    location: "مكة المكرمة",
    dateJoined: "2021-12-10",
    description: "تقديم الدعم المالي والعيني للحجاج من ذوي الدخل المحدود.",
    image: null,
  },
  {
    id: 2,
    name: "مؤسسة سقيا الحاج",
    location: "منى",
    dateJoined: "2022-06-15",
    description: "توزيع مياه الشرب الباردة في المشاعر المقدسة طوال موسم الحج.",
    image: null,
  },
  {
    id: 3,
    name: "جمعية العون والإغاثة",
    location: "المدينة المنورة",
    dateJoined: "2023-03-01",
    description: "توفير سلال غذائية ووجبات للحجاج والمعتمرين المحتاجين.",
    image: null,
  },
  {
    id: 4,
    name: "مؤسسة التراحم الإنسانية",
    location: "عرفات",
    dateJoined: "2022-07-20",
    description: "تقديم مساعدات طبية وإسعافية في مواقع الحجيج.",
    image: null,
  },
  {
    id: 5,
    name: "جمعية البر والإحسان",
    location: "مزدلفة",
    dateJoined: "2023-05-10",
    description: "توزيع وجبات ساخنة وكسوة للحجاج في أماكن التجمع.",
    image: null,
  },
  {
    id: 6,
    name: "مؤسسة إطعام الخيرية",
    location: "مكة المكرمة",
    dateJoined: "2024-02-05",
    description:
      "جمع فائض الطعام وتوزيعه بشكل صحي على المحتاجين خلال موسم العمرة.",
    image: null,
  },
  {
    id: 7,
    name: "جمعية نور الحاج",
    location: "منى",
    dateJoined: "2022-11-11",
    description: "توزيع المصاحف والمطبوعات الإرشادية بلغات متعددة على الحجاج.",
    image: null,
  },
  {
    id: 8,
    name: "مؤسسة العطاء المبارك",
    location: "المدينة المنورة",
    dateJoined: "2023-08-14",
    description: "توفير وسائل نقل مجانية للحجاج كبار السن داخل المدينة.",
    image: null,
  },
];

export default function Page() {
  return <UserTable users={users} />;
}
