import type { Metadata } from "next";
import { Cairo } from "next/font/google";
import "./globals.css";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-cairo",
});

export const metadata: Metadata = {
  title: "دَرْب | نظام التشغيل الذكي للنقل الجماعي والشركات في العراق",
  description:
    "منصة دَرْب لإدارة خطوط الموظفين والطلاب، عقود نقل الشركات B2B، السفر بين المحافظات، وشحن الطرود السريع بإدارة ذكاء اصطناعي 24/7 في العراق.",
  icons: {
    icon: "/logo.png",
    apple: "/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" className={cairo.variable}>
      <body className="font-sans bg-[#F8FAFC] text-[#0B1F3A] antialiased selection:bg-[#10B981] selection:text-white">
        {children}
      </body>
    </html>
  );
}