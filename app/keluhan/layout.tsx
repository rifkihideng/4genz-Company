import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Formulir Keluhan",
  description:
    "Sampaikan keluhan atau kendala Anda kepada tim 4GENZ — kami akan menindaklanjutinya secepat mungkin.",
  alternates: {
    canonical: "/keluhan",
  },
  openGraph: {
    title: "Formulir Keluhan — 4GENZ",
    description:
      "Sampaikan keluhan atau kendala Anda kepada tim 4GENZ — kami akan menindaklanjutinya secepat mungkin.",
    url: "/keluhan",
    type: "website",
    images: ["/og-image.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Formulir Keluhan — 4GENZ",
    description:
      "Sampaikan keluhan atau kendala Anda kepada tim 4GENZ — kami akan menindaklanjutinya secepat mungkin.",
    images: ["/og-image.png"],
  },
};

export default function KeluhanLayout({
  children,
}: {
  children: ReactNode;
}) {
  return children;
}
