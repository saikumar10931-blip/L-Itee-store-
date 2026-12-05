import type { Metadata } from "next";
import "./style.css";
export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? "https://" + process.env.VERCEL_PROJECT_PRODUCTION_URL
      : "http://127.0.0.1:3001",
  ),
  title: {
    default: "L-itee | Gourmet Pickles & Sweets",
    template: "%s | L-itee",
  },
  description:
    "Explore traditional Indian pickles, premium sweets and festive gift boxes from L-itee.",
  openGraph: {
    title: "L-itee | Gourmet Pickles & Sweets",
    description: "Authentic Taste. Timeless Tradition.",
    images: ["/images/hero.webp"],
  },
  icons: { icon: "/branding/mark.svg" },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN">
      <body>{children}</body>
    </html>
  );
}
