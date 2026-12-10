import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Profil Perusahaan",
  description:
    "Kenali 4GENZ — generasi baru pemikir, pembangun, dan pemecah masalah di balik solusi digital untuk generasi berikutnya.",
  alternates: {
    canonical: "/company-profile",
  },
  openGraph: {
    title: "Profil Perusahaan — 4GENZ",
    description:
      "Kenali 4GENZ — generasi baru pemikir, pembangun, dan pemecah masalah di balik solusi digital untuk generasi berikutnya.",
    url: "/company-profile",
    type: "website",
    images: ["/og-image.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Profil Perusahaan — 4GENZ",
    description:
      "Kenali 4GENZ — generasi baru pemikir, pembangun, dan pemecah masalah di balik solusi digital untuk generasi berikutnya.",
    images: ["/og-image.png"],
  },
};

export default function CompanyProfileLayout({
  children,
}: {
  children: ReactNode;
}) {
  return children;
}
