import type { Metadata } from "next";
import "./globals.css";
import "./portfolio.css";
import { LocaleProvider } from "@/lib/locale";
import en from "@/content/en.json";

export const metadata: Metadata = {
  title: en.meta.title,
  description: en.meta.description,
  applicationName: "Sat Panha Portfolio",
  keywords: [
    "Sat Panha",
    "Software Developer",
    "Full-Stack Development",
    "Applied Data Science",
    "Cambodia",
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-bg text-fg antialiased">
        <LocaleProvider>{children}</LocaleProvider>
      </body>
    </html>
  );
}
