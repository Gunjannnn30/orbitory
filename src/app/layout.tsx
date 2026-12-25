import type { Metadata, Viewport } from "next";
import "./globals.css";
import { EncyclopediaShell } from "@/components/encyclopedia/encyclopedia-shell";

export const metadata: Metadata = {
  title: {
    default: "Orbitory — A Universe of Company Stories",
    template: "%s · Orbitory",
  },
  description:
    "An interactive atlas of deeply sourced company stories spanning four solar systems and twenty complete profiles across Food Delivery & Local Commerce, Ride-Hailing & Urban Mobility, Frontier AI & Foundation Models, and Big Tech & Cloud Ecosystems.",
  applicationName: "Orbitory",
  keywords: [
    "business stories",
    "company profiles",
    "food delivery",
    "ride-hailing",
    "artificial intelligence",
    "big tech",
    "cloud computing",
    "google",
    "apple",
    "microsoft",
    "amazon",
    "meta",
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
      "Explore four solar systems and twenty complete, source-linked company profiles across Food Delivery, Ride-Hailing, Frontier AI, and Big Tech.",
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
