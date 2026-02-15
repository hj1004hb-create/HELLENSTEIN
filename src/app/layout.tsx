import type { Metadata } from "next";
import { Playfair_Display } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/organisms/Header";
import { Footer } from "@/components/organisms/Footer";

const playfair = Playfair_Display({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "HELLENSTEIN | Sleep as Art.",
  description: "Urban Sanctuary. 수면은 단순한 휴식이 아닌, 하루를 완성하는 예술적 행위입니다.",
  openGraph: {
    title: "HELLENSTEIN | Sleep as Art.",
    description: "도심 속의 고요한 안식처. Sculptural Quiet Luxury.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className={playfair.variable}>
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
