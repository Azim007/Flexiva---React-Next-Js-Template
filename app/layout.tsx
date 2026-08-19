import type { Metadata } from "next";
import { Hepta_Slab, Bricolage_Grotesque } from "next/font/google";
import Preloader from "@/components/elements/Preloader";

import "@/public/assets/css/bootstrap.css";
import "@/public/assets/css/style.css";
import "@/public/assets/css/responsive.css";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/autoplay";
import 'swiper/css/effect-fade'

const heptaSlab = Hepta_Slab({
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
});

const bricolageGrotesque = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Flexiva - Pain Recovery",
  description:
    "Explore curated pain recovery treatments, rehabilitation programs, and wellness packages worldwide",
  keywords: [
    "travel",
    "tour booking",
    "holiday packages",
    "adventure travel",
    "Flexiva",
  ],
  openGraph: {
    title: "Flexiva - Pain Recovery",
    description:
      "Explore curated pain recovery treatments, rehabilitation programs, and wellness packages worldwide",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${heptaSlab.className} ${bricolageGrotesque.className}`}>
        <Preloader />
        {children}
      </body>
    </html>
  );
}
