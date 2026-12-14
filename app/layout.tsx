import type { Metadata } from "next";
import { Lato, Outfit, Teko } from "next/font/google";
import "./globals.css";

const lato = Lato({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const outfit = Outfit({
  variable: "--font-heading",
  subsets: ["latin"],
});

const teko = Teko({
  variable: "--font-ascii",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "KARL — Developer Portfolio",
  description: "KARL's developer dashboard: DEV MODE and LIFE OFFLINE.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${lato.variable} ${outfit.variable} ${teko.variable} h-full antialiased`}
      data-scroll-behavior="smooth"
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
