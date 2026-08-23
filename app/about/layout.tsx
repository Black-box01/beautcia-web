import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Beautcia - Our Story & Mission",
  description:
    "Learn about Beautcia — Nigeria's booking and payment app for beauty professionals. Built to stop income loss from no-shows and WhatsApp chaos.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About Beautcia - Our Story & Mission",
    description:
      "Nigeria's booking and payment app for beauty professionals and wellness experts.",
    type: "website",
  },
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
