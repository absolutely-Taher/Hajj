"use client";

import { useMemo } from "react";
import IncomingDonationsListItem from "./IncomingDonationsListItem";
import image from "@/public/default-user.svg";

const data = [
  {
    id: 1,
    name: "فاطمة الزهراء",
    date: "2023-01-15",
    rating: 4.5,
    imageUrl: image,
    description: "٢٠ كيلو أرز، ١٠ كيلو سكر، ٥ لترات زيت",
  },
  {
    id: 2,
    name: "سامي العبدالله",
    date: "2022-08-09",
    rating: 4,
    imageUrl: image,
    description: "٣٠ كيلو عدس، ١٥ كيلو فاصوليا، ٥٠ علبة طماطم معلبة",
  },
  {
    id: 3,
    name: "ليلى خالد",
    date: "2021-11-21",
    rating: 4,
    imageUrl: image,
    description: "١٠ كيلو ملح، ٢٥ كيلو دقيق، ١٠ كيلو برغل",
  },
  {
    id: 4,
    name: "يوسف العمري",
    date: "2024-03-03",
    rating: 5,
    imageUrl: image,
    description: "٥٠ كيلو لحم، ٣٠ كيلو دجاج، ٢٠ كيلو بصل",
  },
  {
    id: 5,
    name: "نورة الهاشمي",
    date: "2023-06-17",
    rating: 4.5,
    imageUrl: image,
    description: "١٠ كيلو تمر، ٥ كيلو شاي، ٢ كيلو قهوة عربية",
  },
  {
    id: 6,
    name: "حسن الدوسري",
    date: "2022-04-28",
    rating: 4.0,
    imageUrl: image,
    description: "٢٠ علبة معكرونة، ٤٠ علبة فول، ١٠ كيلو بطاطس",
  },
  {
    id: 7,
    name: "مها العتيبي",
    date: "2023-09-05",
    rating: 3.5,
    imageUrl: image,
    description: "١٠٠ بيضة، ٥ لتر حليب، ٢٠ كيلو طحين",
  },
  {
    id: 8,
    name: "عبدالله الفارس",
    date: "2021-12-19",
    rating: 4.5,
    imageUrl: image,
    description: "٢٥ كيلو حمص، ٣٠ كيلو فاصوليا بيضاء، ١٥ كيلو سكر بني",
  },
  {
    id: 9,
    name: "رنا المصري",
    date: "2024-02-10",
    rating: 2.5,
    imageUrl: image,
    description: "٣٠ كيلو شعير، ٢٠ كيلو ذرة، ١٠ كيلو لبنة مجففة",
  },
  {
    id: 10,
    name: "سلمان الربيعي",
    date: "2022-07-14",
    rating: 3.5,
    imageUrl: image,
    description: "٤٠ علبة فاصوليا معلبة، ١٥ كيلو سمنة، ٢٠ كيلو زيت زيتون",
  },
  {
    id: 11,
    name: "علي بدر",
    date: "2023-10-03",
    rating: 4,
    imageUrl: image,
    description: "١٠ كيلو ملح خشن، ٣٥ كيلو لحم غنم، ٨ كيلو فلفل",
  },
  {
    id: 12,
    name: "هدى منصور",
    date: "2022-02-23",
    rating: 4.5,
    imageUrl: image,
    description: "٥٠ كيلو رز بسمتي، ٢٠ لتر زيت نباتي، ٣٠ كيلو مكرونة",
  },
  {
    id: 13,
    name: "تميم الأنصاري",
    date: "2021-06-30",
    rating: 3.5,
    imageUrl: image,
    description: "٤٠ كيلو دقيق ذرة، ٢٥ كيلو سكر ناعم، ٥ لتر خل",
  },
  {
    id: 14,
    name: "جمانة التميمي",
    date: "2023-04-11",
    rating: 5,
    imageUrl: image,
    description: "٢٠ كيلو لحم بقري، ١٠ كيلو كوسا، ١٥ كيلو باذنجان",
  },
  {
    id: 15,
    name: "بدرية الزين",
    date: "2024-01-25",
    rating: 4,
    imageUrl: image,
    description: "٣٠ كيلو بطاطا، ١٠ كيلو جزر، ٢٥ علبة طحينية",
  },
  {
    id: 16,
    name: "سيف القحطاني",
    date: "2023-08-07",
    rating: 4,
    imageUrl: image,
    description: "٤٠ كيلو شعيرية، ٣٠ كيلو عدس أحمر، ٢٠ كيلو فاصوليا سوداء",
  },
  {
    id: 17,
    name: "آمنة الشمري",
    date: "2022-10-01",
    rating: 4.5,
    imageUrl: image,
    description: "١٠٠ علبة حليب مجفف، ٥٠ علبة جبن، ٢٠ لتر ماء شرب",
  },
  {
    id: 18,
    name: "طارق السبيعي",
    date: "2023-11-12",
    rating: 4.5,
    imageUrl: image,
    description: "٦٠ كيلو لحم مفروم، ٣٠ كيلو دقيق أبيض، ٢٥ كيلو برغل ناعم",
  },
  {
    id: 19,
    name: "شهد المانع",
    date: "2021-09-16",
    rating: 3.5,
    imageUrl: image,
    description: "٢٠ كيلو تمر سكري، ١٥ لتر عصير، ٥ كيلو مكسرات",
  },
  {
    id: 20,
    name: "راشد العسيري",
    date: "2024-05-01",
    rating: 4,
    imageUrl: image,
    description: "٥٠ كيلو أرز، ٤٠ كيلو سكر، ١٥ لتر زيت ذرة",
  },
];

function IncomingDonationsList({
  searchTerm = "",
  filters = {},
  sortBy = "date-new",
}) {
  const filteredData = useMemo(() => {
    let result = [...data];

    // Apply search filter (name && description)
    if (searchTerm) {
      const searchLower = searchTerm.toLowerCase();
      result = result.filter(
        (donation) =>
          donation.name.toLowerCase().includes(searchLower) ||
          donation.description.toLowerCase().includes(searchLower)
      );
    }

    // Apply rating filter
    if (filters.rating) {
      result = result.filter((donation) => donation.rating >= filters.rating);
    }

    // Apply date range filter
    if (filters.dateRange && filters.dateRange !== "all") {
      const now = new Date();
      let startDate = new Date();

      switch (filters.dateRange) {
        case "today":
          startDate.setHours(0, 0, 0, 0);
          break;
        case "week":
          startDate.setDate(now.getDate() - 7);
          break;
        case "month":
          startDate.setMonth(now.getMonth() - 1);
          break;
        case "year":
          startDate.setFullYear(now.getFullYear() - 1);
          break;
        default:
          break;
      }

      result = result.filter((donation) => {
        const donationDate = new Date(donation.date);
        return donationDate >= startDate;
      });
    }

    // Apply sorting
    switch (sortBy) {
      case "date-new":
        result.sort((a, b) => new Date(b.date) - new Date(a.date));
        break;
      case "date-old":
        result.sort((a, b) => new Date(a.date) - new Date(b.date));
        break;
      case "rating-high":
        result.sort((a, b) => b.rating - a.rating);
        break;
      case "rating-low":
        result.sort((a, b) => a.rating - b.rating);
        break;
      default:
        break;
    }

    return result;
  }, [data, searchTerm, filters, sortBy]);

  return (
    <div className="mb-4">
      {filteredData.length === 0 ? (
        <div className="bg-white rounded-lg p-8 text-center shadow-sm">
          <p className="text-lg text-secondary-800">
            لا توجد تبرعات تطابق معايير البحث
          </p>
          <p className="text-sm text-gray-500 mt-2">
            يرجى تغيير معايير البحث أو الفلترة وإعادة المحاولة
          </p>
        </div>
      ) : (
        <ul className="grid grid-cols-1 gap-4 lg:grid-cols-2 lg:gap-6 xl:grid-cols-3">
          {filteredData.map((donation) => (
            <IncomingDonationsListItem key={donation.id} donation={donation} />
          ))}
        </ul>
      )}
    </div>
  );
}

export default IncomingDonationsList;
