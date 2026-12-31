import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Contact Us",
  description: "Reach out to SureEdge Tax & Advisory with any questions. We respond within 2 business days.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact Us | SureEdge Tax & Advisory",
    description: "Reach out with questions. We respond within 2 business days.",
    url: "/contact",
    images: ["/sureedge-banner-preview.jpg"],
  },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
