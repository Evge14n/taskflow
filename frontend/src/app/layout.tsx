import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: {
    default: "TaskFlow - Task Management System",
    template: "%s | TaskFlow",
  },
  description:
    "Professional task management system built with Laravel and Next.js. Organize your projects, track tasks, and boost productivity.",
  keywords: ["task management", "project management", "productivity", "laravel", "nextjs"],
  authors: [{ name: "Євген М." }],
  openGraph: {
    title: "TaskFlow - Task Management System",
    description: "Organize your projects, track tasks, and boost productivity.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
