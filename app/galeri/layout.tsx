import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Galeri",
  description:
    "Dokumentasi kegiatan tim 4GENZ — dari sesi kerja, diskusi desain, hingga peluncuran proyek.",
  alternates: {
    canonical: "/galeri",
  },
  openGraph: {
    title: "Galeri — 4GENZ",
    description:
      "Dokumentasi kegiatan tim 4GENZ — dari sesi kerja, diskusi desain, hingga peluncuran proyek.",
    url: "/galeri",
    type: "website",
    images: ["/og-image.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Galeri — 4GENZ",
    description:
      "Dokumentasi kegiatan tim 4GENZ — dari sesi kerja, diskusi desain, hingga peluncuran proyek.",
    images: ["/og-image.png"],
  },
};

export default function GaleriLayout({
  children,
}: {
  children: ReactNode;
}) {
  return children;
}
