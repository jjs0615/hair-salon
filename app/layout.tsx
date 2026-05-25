import type { Metadata } from "next";
import { Noto_Serif_KR, Noto_Sans_KR } from "next/font/google";
import "./globals.css";

const notoSerifKR = Noto_Serif_KR({
  weight: ["200", "300", "400"],
  subsets: ["latin"],
  variable: "--font-serif-kr",
  display: "swap",
});

const notoSansKR = Noto_Sans_KR({
  weight: ["300", "400", "500"],
  subsets: ["latin"],
  variable: "--font-sans-kr",
  display: "swap",
});

export const metadata: Metadata = {
  title: "헤어 살롱",
  description: "정성을 담은 헤어 케어",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ko"
      className={`${notoSerifKR.variable} ${notoSansKR.variable}`}
    >
      <body className="bg-[#faf9f7] text-[#111111] font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
