import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const googleSansFlex = localFont({
  src: "../../public/fonts/GoogleSansFlex.ttf",
  variable: "--font-google-sans-flex",
  weight: "400",
  style: "normal",
  display: "swap",
});


export const metadata: Metadata = {
  title: "Neukleos — AI built into how business works",
  description: "We rebuild products, operations, creative and performance marketing with AI at the core.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${googleSansFlex.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
