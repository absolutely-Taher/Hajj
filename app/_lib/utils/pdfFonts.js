import { Font } from "@react-pdf/renderer";

export function registerTajawalFont() {
  Font.register({
    family: "Tajawal",
    fonts: [
      { src: "/fonts/Tajawal/Tajawal-Regular.ttf" },
      { src: "/fonts/Tajawal/Tajawal-Bold.ttf", weight: "bold" },
    ],
  });
}
