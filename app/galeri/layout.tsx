import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Galeri",
  description:
    "Dokumentasi kegiatan tim 4GENZ — dari sesi kerja, diskusi desain, hingga peluncuran proyek.",
};

export default function GaleriLayout({
  children,
}: {
  children: ReactNode;
}) {
  return children;
}
