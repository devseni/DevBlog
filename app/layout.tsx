import Header from "@/components/layout/Header";
import { QueryProvider } from "@/providers/QueryProvider";
import type { Metadata } from "next";
import { Geist, Inter } from "next/font/google";
import "./globals.css";
import Footer from "@/components/layout/Footer";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "DevBlog",
  description: "A blog website for dev blogs",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.className} h-full antialiased`}
      suppressHydrationWarning
    >
      <QueryProvider>
        <body className="min-h-full flex flex-col">
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </body>
      </QueryProvider>
    </html>
  );
}
