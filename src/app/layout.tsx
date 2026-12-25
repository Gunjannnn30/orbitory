import type { Metadata, Viewport } from "next";
import "./globals.css";
import { EncyclopediaShell } from "@/components/encyclopedia/encyclopedia-shell";

export const metadata: Metadata = {
  title: {
    default: "Orbitory — A Universe of Company Stories, Told as Books",
    template: "%s · Orbitory",
  },
  description:
    "An interactive business-story encyclopedia spanning two solar systems and ten deeply sourced company books: Food Delivery & Local Commerce (Zomato, Swiggy, DoorDash, Uber Eats, Deliveroo) and Ride-Hailing & Urban Mobility (Uber, Lyft, Grab, DiDi, Bolt).",
  applicationName: "Orbitory",
  keywords: [
    "business stories",
    "company biographies",
    "food delivery",
    "ride-hailing",
    "zomato",
    "swiggy",
    "doordash",
    "uber eats",
    "deliveroo",
    "uber",
    "lyft",
    "grab",
    "didi",
    "bolt",
    "product management",
  ],
  authors: [{ name: "Orbitory" }],
  openGraph: {
    title: "Orbitory — A Universe of Company Stories, Told as Books",
    description:
      "Explore two solar systems and ten complete, source-linked business biographies across Food Delivery & Local Commerce and Ride-Hailing & Urban Mobility.",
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
