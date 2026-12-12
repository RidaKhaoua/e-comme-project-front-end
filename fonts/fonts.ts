import { Inter, Lora } from "next/font/google";

export const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap", // this loading strategy ensures that the font is displayed immediately using a fallback font until the custom font is fully loaded, preventing invisible text during loading.
  weight: ["100", "300", "400", "500", "600", "700", "800", "900"],
});

export const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
  display: "swap",
});
