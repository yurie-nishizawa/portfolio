import type { Metadata } from "next";
import { Shippori_Mincho, DM_Serif_Display, Jost } from "next/font/google";
import "./globals.css";

const shipporiMincho = Shippori_Mincho({
  weight: ["400", "500", "600", "700"],
  variable: "--font-shippori",
  subsets: ["latin"],
  display: "swap",
});

const dmSerifDisplay = DM_Serif_Display({
  weight: ["400"],
  variable: "--font-dm-serif",
  subsets: ["latin"],
  display: "swap",
});

const jost = Jost({
  weight: ["300", "400", "500", "600"],
  variable: "--font-jost",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Portfolio | フリーランスデザイナー",
  description:
    "店舗・小規模事業者の見せ方を整えるフリーランスデザイナー。チラシ・Web・SNS・ラベルまで対応。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ja"
      className={`${shipporiMincho.variable} ${dmSerifDisplay.variable} ${jost.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
