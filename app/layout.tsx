import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "돈이돼지 안심 보상제",
  description:
    "돈이돼지 현금 출금 및 게임미션 보상 확인을 위한 안심 보상제 안내 페이지입니다.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
