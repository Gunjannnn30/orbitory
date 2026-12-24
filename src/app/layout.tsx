import type { Metadata, Viewport } from "next";
import "./globals.css";
import { EncyclopediaShell } from "@/components/encyclopedia/encyclopedia-shell";

export const metadata: Metadata = {
  title: {
    default: "Orbitory — A Universe of Company Stories, Told as Books",
    template: "%s · Orbitory",
  },
  description:
    "An interactive business-story encyclopedia. Edition One explores Food Delivery & Local Commerce through five deeply sourced company books: Zomato, Swiggy, DoorDash, Uber Eats, and Deliveroo.",
  applicationName: "Orbitory",
  keywords: [
    "business stories",
    "company biographies",
    "food delivery",
    "zomato",
    "swiggy",
    "doordash",
    "uber eats",
    "deliveroo",
    "product management",
  ],
  authors: [{ name: "Orbitory" }],
  openGraph: {
    title: "Orbitory — A Universe of Company Stories, Told as Books",
    description:
      "Explore five complete, source-linked business biographies in Food Delivery & Local Commerce.",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#05060b",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-dvh overflow-x-hidden bg-[#05060b] text-[#f3efe6] antialiased">
        <EncyclopediaShell>{children}</EncyclopediaShell>
      </body>
    </html>
  );
}
