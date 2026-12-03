import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

// The Gaegu wordmark uses outlines drawn from the photographed sign.
const handwriting = localFont({
  src: [
    { path: "./fonts/sign-handwriting-regular.woff2", weight: "400" },
    { path: "./fonts/sign-handwriting-bold.woff2", weight: "700" },
  ],
  variable: "--font-handwriting",
  display: "swap",
  adjustFontFallback: false,
});

const fallback = localFont({
  src: "./fonts/noto-sans-kr.woff2",
  variable: "--font-fallback",
  weight: "400 800",
  display: "swap",
  adjustFontFallback: false,
  preload: false,
});

export const metadata: Metadata = {
  title: "묭실헤어 | 온수역 1인 미용실",
  description:
    "서울 구로구 경인로 18, 온수역 가까이에서 한 분씩 맞이하는 묭실헤어입니다. 커트·펌·염색 가격표와 전화 예약, 네이버 지도 길찾기를 확인하세요.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className={`${handwriting.variable} ${fallback.variable}`}>
      <body id="top">{children}</body>
    </html>
  );
}
