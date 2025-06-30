"use client";

import ProfileDetails from "@/app/_components/ProfileDetails";

export default function Page() {
  const data = [
    {
      name: "Page A",
      uv: 4000,
      pv: 2400,
      amt: 2400,
    },
    {
      name: "Page B",
      uv: 3000,
      pv: 1398,
      amt: 2210,
    },
    {
      name: "Page C",
      uv: 2000,
      pv: 9800,
      amt: 2290,
    },
    {
      name: "Page D",
      uv: 2780,
      pv: 3908,
      amt: 2000,
    },
    {
      name: "Page E",
      uv: 1890,
      pv: 4800,
      amt: 2181,
    },
    {
      name: "Page F",
      uv: 2390,
      pv: 3800,
      amt: 2500,
    },
    {
      name: "Page G",
      uv: 3490,
      pv: 4300,
      amt: 2100,
    },
  ];

  return (
    <div className="flex flex-col-reverse lg:flex-row gap-6 mt-4">
      <ProfileDetails />
    </div>
  );
  // return (
  //   <div className="bg-grey-300 rounded-xl">
  //     <div className="border-b-1 p-4 flex justify-between items-center">
  //       <h2>معلومات الحساب</h2>

  //       <Button classes="">
  //         <span>
  //           <FontAwesomeIcon icon={faPenToSquare} />
  //         </span>
  //         <span>تعديل</span>
  //       </Button>
  //     </div>

  //     <form className="bg-gray-100 p-4 rounded-xl flex flex-col lg:flex-row gap-6">
  //       <div>
  //         <Avatar classes="w-[250px] mx-auto" />

  //         <Button classes="mt-4 w-full">
  //           <span>
  //             <FontAwesomeIcon icon={faUpload} />
  //           </span>
  //           <span>تحميل صورة</span>
  //         </Button>
  //       </div>

  //       <div className="flex-1 grid grid-cols-1 md:grid-cols-2 lg:gridd-cols-3 gap-4">
  //         <div className="flex flex-col gap-1">
  //           <label htmlFor="name" className="pr-2 text-sm text-gray-500">
  //             الإسم
  //           </label>
  //           <Input id="name" />
  //         </div>
  //         <div className="flex flex-col gap-1">
  //           <label htmlFor="email" className="pr-2 text-sm text-gray-500">
  //             عنوان البريد الإلكتروني
  //           </label>
  //           <Input id="email" />
  //         </div>
  //         <div className="flex flex-col gap-1">
  //           <label htmlFor="phone" className="pr-2 text-sm text-gray-500">
  //             الهاتف
  //           </label>
  //           <Input id="phone" />
  //         </div>
  //         <div className="flex flex-col gap-1">
  //           <label htmlFor="age" className="pr-2 text-sm text-gray-500">
  //             العمر
  //           </label>
  //           <Input id="age" />
  //         </div>
  //         <div className="flex flex-col gap-1">
  //           <label htmlFor="date-joined" className="pr-2 text-sm text-gray-500">
  //             تاريخ الإنضمام
  //           </label>
  //           <Input id="date-joined" />
  //         </div>
  //         <div className="flex flex-col gap-1">
  //           <label htmlFor="address" className="pr-2 text-sm text-gray-500">
  //             العنوان
  //           </label>
  //           <Input id="address" />
  //         </div>
  //       </div>
  //     </form>
  //   </div>
  // );
}
