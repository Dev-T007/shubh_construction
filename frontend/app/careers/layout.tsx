import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Apply for jobs at Shubh Construction, a civil and industrial construction company in Bharuch, Gujarat.",
  alternates: {
    canonical: "https://www.shubhconstructions.com/careers",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
