"use client";

import NewUserListItem from "./NewUserListItem";

const data = [
  {
    id: 1,
    type: "حملة",
    name: "حملة دفء الشتاء",
    description:
      "تهدف إلى توزيع البطانيات والمواد الغذائية على الأسر المحتاجة في المناطق الباردة.",
    date: "2024-12-01",
    image: null,
  },
  {
    id: 2,
    type: "مورد",
    name: "مؤسسة الروابي للتموين",
    description:
      "مورد رئيسي للمواد الغذائية مثل الأرز والزيت والسكر بأسعار مخفضة للجمعيات.",
    date: "2023-06-18",
    image: null,
  },
  {
    id: 3,
    type: "مركز إعاشة",
    name: "مركز الإحسان الغذائي",
    description:
      "يوفر وجبات يومية للمحتاجين ويستقبل التبرعات الغذائية من الأفراد والشركات.",
    date: "2022-11-10",
    image: null,
  },
  {
    id: 4,
    type: "جمعية خيرية",
    name: "جمعية الأمل الخيرية",
    description:
      "جمعية غير ربحية تقدم الدعم الغذائي والصحي للأسر ذات الدخل المحدود.",
    date: "2021-03-27",
    image: null,
  },
  {
    id: 5,
    type: "حملة",
    name: "حملة رمضان الخير",
    description: "توزيع سلال غذائية على المحتاجين طوال شهر رمضان المبارك.",
    date: "2024-03-15",
    image: null,
  },
  {
    id: 6,
    type: "مورد",
    name: "شركة الندى للتوريدات",
    description: "توفر المنتجات المجففة والمعلبة للجمعيات والمراكز الخيرية.",
    date: "2023-08-22",
    image: null,
  },
  {
    id: 7,
    type: "مركز إعاشة",
    name: "مطبخ الخير الجماعي",
    description: "يعد الوجبات الساخنة يوميًا ويوزعها على المحتاجين في المدينة.",
    date: "2022-05-05",
    image: null,
  },
  {
    id: 8,
    type: "جمعية خيرية",
    name: "جمعية كفالة",
    description:
      "تعمل على كفالة الأسر الفقيرة وتوفير الغذاء والتعليم والرعاية الصحية.",
    date: "2020-12-12",
    image: null,
  },
  {
    id: 9,
    type: "حملة",
    name: "حملة لا للجوع",
    description:
      "تهدف إلى إنهاء معاناة الجوع في الأحياء الفقيرة من خلال الدعم الغذائي.",
    date: "2024-09-30",
    image: null,
  },
  {
    id: 10,
    type: "مركز إعاشة",
    name: "مركز غذاء الإنسانية",
    description:
      "مركز تطوعي يجمع التبرعات ويوزعها كحصص غذائية على العائلات المحتاجة.",
    date: "2023-02-01",
    image: null,
  },
];

function NewUserList() {
  return (
    <ul className="flex flex-col gap-8 mt-6">
      {data.map((request) => (
        <NewUserListItem key={request.id} request={request} />
      ))}
    </ul>
  );
}

export default NewUserList;
