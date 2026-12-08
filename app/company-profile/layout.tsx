import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Profil Perusahaan",
  description:
    "Kenali 4GENZ — generasi baru pemikir, pembangun, dan pemecah masalah di balik solusi digital untuk generasi berikutnya.",
};

export default function CompanyProfileLayout({
  children,
}: {
  children: ReactNode;
}) {
  return children;
}
