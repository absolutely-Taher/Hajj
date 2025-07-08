import {
  faFacebookF,
  faInstagram,
  faTelegramPlane,
  faWhatsapp,
  faXTwitter,
} from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";
import Logo from "./Logo";

export default function LandingFooter() {
  return (
    <section className="bg-primary-650">
      <div className="main-container py-10 flex flex-col items-center md:flex-row justify-between gap-6">
        <div className="text-center md:text-right">
          <Logo classes="w-[200px] -mt-8" />
          <p className="text-white flex flex-col gap-2 ">
            <Link href="/policies" target="_blank" className="hover:underline">
              سياسة الخصوصية - شروط الاستخدام
            </Link>
            <span>جميع الحقوق محفوظة &copyright;2025</span>
            <span>من تطوير وتصميم: 1-عبدالرحمن محمد. 2-أحمد رمضان</span>
          </p>
        </div>

        <nav>
          <ul className="text-white text-center flex flex-col items-center">
            <h3 className="py-2 px-8 border-b-1 border-b-white">
              سفراء الإعاشة
            </h3>
            <li className="py-2 px-4 rounded-full w-fit hover:bg-secondary-500 transition">
              <Link href="#home">من نحن؟</Link>
            </li>
            <li className="py-2 px-4 rounded-full w-fit hover:bg-secondary-500 transition">
              <Link href="#our-goals">هدفنا</Link>
            </li>
            <li className="py-2 px-4 rounded-full w-fit hover:bg-secondary-500 transition">
              <Link href="#our-vision">رؤيتنا</Link>
            </li>
            <li className="py-2 px-4 rounded-full w-fit hover:bg-secondary-500 transition">
              <Link href="#our-clients">من نخدم؟</Link>
            </li>
            <li className="py-2 px-4 rounded-full w-fit hover:bg-secondary-500 transition">
              <Link href="#our-services">ماذا نقدم؟</Link>
            </li>
          </ul>
        </nav>

        <div className="space-y-2 text-white w-58 text-center">
          <div>
            <h3 className="p-2 mb-2 border-b-1 border-b-white">
              تابعنا علي منصات التواصل
            </h3>
            <ul className="flex gap-3 justify-center">
              <li className="w-8 h-8 rounded-full bg-gray-700 flex justify-center items-center cursor-pointer hover:bg-secondary-500 transition">
                <FontAwesomeIcon icon={faFacebookF} />
              </li>
              <li className="w-8 h-8 rounded-full bg-gray-700 flex justify-center items-center cursor-pointer hover:bg-secondary-500 transition">
                <FontAwesomeIcon icon={faInstagram} />
              </li>
              <li className="w-8 h-8 rounded-full bg-gray-700 flex justify-center items-center cursor-pointer hover:bg-secondary-500 transition">
                <FontAwesomeIcon icon={faXTwitter} />
              </li>
            </ul>
          </div>

          <div>
            <h3 className="p-2 mb-2 border-b-1 border-b-white">
              تواصل معنا من خلال
            </h3>
            <ul className="flex gap-3 justify-center">
              <li className="w-8 h-8 rounded-full bg-gray-700 flex justify-center items-center cursor-pointer hover:bg-secondary-500 transition">
                <FontAwesomeIcon icon={faTelegramPlane} />
              </li>
              <li className="w-8 h-8 rounded-full bg-gray-700 flex justify-center items-center cursor-pointer hover:bg-secondary-500 transition">
                <FontAwesomeIcon icon={faWhatsapp} />
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
