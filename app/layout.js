import { Cairo, Cairo_Play } from "next/font/google";
import "./globals.css";

import { config } from "@fortawesome/fontawesome-svg-core";
import "@fortawesome/fontawesome-svg-core/styles.css";
import { ToastContainer } from "react-toastify";
import NuqsWrapper from "./_components/NuqsWrapper";
config.autoAddCss = false;

const cairoPlay = Cairo_Play({
  subsets: ["latin"],
});

const cairo = Cairo({
  subsets: ["latin"],
});

export const metadata = {
  title: "سفراء الإعاشة",
  description:
    "Hajj Assistant is a B2B web platform for managing food, supplies, and logistics for Hajj and Umrah campaigns, kitchens/food centers, suppliers, and charities. Streamline operations, orders, and inventory with modern tools, real-time tracking, and seamless collaboration.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`scroll-auto ${cairoPlay.className} ${cairo.className} antialiased`}
      >
        <NuqsWrapper>
          <ToastContainer position="top-center" autoClose={4000} stacked rtl />
          {children}
        </NuqsWrapper>
      </body>
    </html>
  );
}
