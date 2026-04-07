import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Unipas | ユニパス",
  description: "日本の大学生のためのオールインワンキャンパスアプリ",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ja"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-gray-200 flex justify-center">
        {/* 모바일 앱처럼 중앙 정렬 + 최대 너비 제한 */}
        <div className="w-full max-w-[390px] min-h-screen bg-[#F2F4F6] relative shadow-2xl">
          {children}
        </div>
      </body>
    </html>
  );
}
