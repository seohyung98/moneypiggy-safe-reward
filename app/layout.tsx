import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "돈이돼지 안심보상제",
  description:
    "열심히 모은 머니, 돈이돼지가 끝까지 책임질게요. 돈이돼지 안심보상제를 소개합니다.",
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
