import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import { QueryProvider } from "@/providers/QueryProvider";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "DevBlog - Where Developers Share",
    template: "%s | DevBlog",
  },
  description:
    "A social platform for developers to share posts, ideas, and knowledge.",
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
