import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Shubh Construction in Umraj, Bharuch, Gujarat for civil and industrial construction projects.",
  alternates: {
    canonical: "https://www.shubhconstructions.com/contact-us",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
