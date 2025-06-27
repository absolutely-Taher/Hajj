import Image from "next/image";

import image_1 from "@/public/our-goals image-1.png";
import image_2 from "@/public/our-goals image-2.png";

import green_dots_4 from "@/public/our-goals lower-image.png";
import green_dots_3 from "@/public/our-goals lower-side-image.png";
import green_dots_1 from "@/public/our-goals upper-image.png";
import green_dots_2 from "@/public/our-goals upper-side-image.png";

export default function LandingOurGoalsSection() {
  return (
    <section
      className="relative min-h-[60vh] py-16 flex items-center overflow-hidden bg-white"
      id="our-goals"
      aria-label="أهداف المنصة"
    >
      <Image
        src={green_dots_1}
        alt="green dots"
        width={353}
        height={121}
        className="absolute top-0 left-1/2 -translate-x-1/2"
      />
      <Image
        src={green_dots_2}
        alt="green dots"
        width={97}
        height={259}
        className="absolute right-0 top-0 hidden sm:block"
      />
      <Image
        src={green_dots_3}
        alt="green dots"
        width={95}
        height={253}
        className="absolute right-0 bottom-0 hidden sm:block"
      />
      <Image
        src={green_dots_4}
        alt="green dots"
        width={321}
        height={136}
        className="absolute bottom-0 left-1/2 -translate-x-1/2"
      />

      <div className="main-container py-10 lg:flex items-center justify-between gap-6">
        <article className="lg:w-2/4 text-center lg:text-right relative z-20">
          <h2 className="text-6xl font-bold mb-10">هدفنا</h2>

          <ul className="text-xl text-[#616161] flex flex-col gap-3 list-disc list-inside">
            <li>
              ربط الكوادر العاملة في قطاع الإعاشة خلال مواسم الحج والعمرة في
              منصة رقمية موحدة.
            </li>
            <li>
              تسهيل التواصل الفعّال بين العاملين والمنشآت المرتبطة بقطاع
              الإعاشة.
            </li>
            <li>
              تنظيم العمليات الميدانية الخاصة بخدمات الإعاشة بطريقة أكثر كفاءة.
            </li>
            <li>
              رفع كفاءة تقديم خدمات الإعاشة بما يواكب متطلبات الحجاج والمعتمرين.
            </li>
            <li>
              تحقيق أعلى معايير الجودة والرضا لدى المستفيدين من خدمات الإعاشة.
            </li>
          </ul>
        </article>

        <div className="items-center gap-10 relative hidden lg:flex">
          <figure className="xl:w-[388px] xl:h-[506px] w-[273px] h-[356px] relative z-10 rounded-2xl overflow-hidden">
            <Image
              src={image_1}
              fill
              alt="هدفنا - صورة 1"
              className="object-cover"
            />
          </figure>
          <figure className="xl:w-[587px] xl:h-[475px] w-[400px] h-[300px] absolute right-1/2 -bottom-10 translate-x-1/2 z-5">
            <Image
              src={image_2}
              fill
              alt="هدفنا - صورة 2"
              className="object-cover object-bottom"
            />
          </figure>
        </div>
      </div>
    </section>
  );
}
