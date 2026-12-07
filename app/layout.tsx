import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import SiteNav from "@/components/site-nav";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: {
    default: "Kairo — Developer & Creative",
    template: "%s — Kairo",
  },
  description:
    "The portfolio of a Computer Science student and aspiring software developer, with a creative side by Kairo.Hues.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${poppins.variable} h-full antialiased`}
    >
      <body className="min-h-full">
        <SiteNav />
        {children}
      </body>
    </html>
  );
}
