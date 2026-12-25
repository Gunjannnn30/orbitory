import type { Metadata, Viewport } from "next";
import "./globals.css";
import { EncyclopediaShell } from "@/components/encyclopedia/encyclopedia-shell";

export const metadata: Metadata = {
  title: {
    default: "Orbitory — A Universe of Company Stories",
    template: "%s · Orbitory",
  },
  description:
    "An interactive atlas of deeply sourced company stories spanning three solar systems and fifteen complete profiles across Food Delivery & Local Commerce, Ride-Hailing & Urban Mobility, and Frontier AI & Foundation Models.",
  applicationName: "Orbitory",
  keywords: [
    "business stories",
    "company profiles",
    "food delivery",
    "ride-hailing",
    "artificial intelligence",
    "openai",
    "anthropic",
    "deepmind",
    "xai",
    "mistral ai",
    "zomato",
    "swiggy",
    "doordash",
    "uber",
    "lyft",
    "grab",
    "didi",
    "bolt",
    "product management",
  ],
  authors: [{ name: "Orbitory" }],
  openGraph: {
    title: "Orbitory — A Universe of Company Stories",
    description:
      "Explore three solar systems and fifteen complete, source-linked company profiles across Food Delivery, Ride-Hailing, and Frontier AI.",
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
