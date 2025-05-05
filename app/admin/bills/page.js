import DealsList from "@/app/_components/DealsList";

const data = [
  {
    id: 1,
    from: { type: "campaign", name: "حملة ضيوف الرحمن" },
    to: { type: "supplier", name: "شركة زمزم للمياه" },
    amount: 20000,
    profit: 3000,
    description: "شراء 500 كرتون مياه زمزم للحجاج",
  },
  {
    id: 2,
    from: { type: "charity", name: "جمعية الإحسان الخيرية" },
    to: { type: "food-center", name: "مطبخ البركة المركزي" },
    amount: 15000,
    profit: 2250,
    description: "تحضير 1000 وجبة غذائية ساخنة",
  },
  {
    id: 3,
    from: { type: "campaign", name: "حملة النور للحج" },
    to: { type: "food-center", name: "مركز نور الغذائي" },
    amount: 18000,
    profit: 2700,
    description: "توفير 300 كيلو أرز و 150 كيلو دجاج",
  },
  {
    id: 4,
    from: { type: "charity", name: "مؤسسة سقيا الحاج" },
    to: { type: "supplier", name: "شركة الراشد للنقل" },
    amount: 25000,
    profit: 3750,
    description: "خدمات نقل مياه ومواد غذائية لمواقع الحجيج",
  },
  {
    id: 5,
    from: { type: "campaign", name: "حملة الرحمة" },
    to: { type: "charity", name: "جمعية البر والإحسان" },
    amount: 10000,
    profit: 1500,
    description: "دعم مالي لتوزيع وجبات جافة في مزدلفة",
  },
  {
    id: 6,
    from: { type: "food-center", name: "مركز طعام الرحمن" },
    to: { type: "supplier", name: "مؤسسة الحرمين للتموين" },
    amount: 22000,
    profit: 3300,
    description: "شراء 100 كيلو لحم و 200 كيلو أرز",
  },
  {
    id: 7,
    from: { type: "supplier", name: "مؤسسة خيام السلام" },
    to: { type: "campaign", name: "حملة الهداية" },
    amount: 17000,
    profit: 2550,
    description: "توريد 50 خيمة مكيفة للحجاج",
  },
  {
    id: 8,
    from: { type: "charity", name: "مؤسسة العطاء المبارك" },
    to: { type: "supplier", name: "مركز العناية الطبية" },
    amount: 12000,
    profit: 1800,
    description: "شراء معدات إسعافات أولية للحملات",
  },
  {
    id: 9,
    from: { type: "campaign", name: "حملة بيت الله" },
    to: { type: "food-center", name: "مركز ضيافة الحجيج" },
    amount: 21000,
    profit: 3150,
    description: "تقديم 700 وجبة إفطار و500 وجبة غداء",
  },
  {
    id: 10,
    from: { type: "charity", name: "جمعية نور الحاج" },
    to: { type: "food-center", name: "مركز زمزم للتموين" },
    amount: 16000,
    profit: 2400,
    description: "إعداد سلال غذائية متنوعة للحجاج",
  },
  {
    id: 11,
    from: { type: "food-center", name: "مركز المائدة الخيرية" },
    to: { type: "supplier", name: "مؤسسة الوادي الأخضر" },
    amount: 19500,
    profit: 2925,
    description: "شراء 250 كيلو من الخضروات والتمور",
  },
  {
    id: 12,
    from: { type: "campaign", name: "حملة المودة" },
    to: { type: "charity", name: "جمعية العون والإغاثة" },
    amount: 14000,
    profit: 2100,
    description: "تمويل سلال غذائية وتوزيعها للحجاج المحتاجين",
  },
  {
    id: 13,
    from: { type: "supplier", name: "شركة البركات" },
    to: { type: "food-center", name: "مركز طعام الرحمن" },
    amount: 23000,
    profit: 3450,
    description: "توريد معدات طهي وأواني كبيرة الحجم",
  },
  {
    id: 14,
    from: { type: "charity", name: "مؤسسة التراحم الإنسانية" },
    to: { type: "supplier", name: "شركة المؤن الوطنية" },
    amount: 17500,
    profit: 2625,
    description: "شراء 200 بطانية وملابس لحجاج كبار السن",
  },
  {
    id: 15,
    from: { type: "campaign", name: "حملة الصفوة" },
    to: { type: "food-center", name: "مركز المائدة الخيرية" },
    amount: 19000,
    profit: 2850,
    description: "تحضير وجبات فاخرة لمجموعة كبار السن",
  },
];

export default function Page() {
  return (
    <>
      <h2>Filter & Sorters</h2>

      <DealsList data={data} />
    </>
  );
}
