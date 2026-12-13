import type { Metadata } from "next";
import { site } from "@/libs/site";
import "./globals.css";

export const metadata: Metadata = {
  title: site.name,
  description: site.description,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body className="bg-[#faf9f5] text-[#192c28] antialiased">{children}</body>
    </html>
  );
}
