import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Formulir Keluhan",
  description:
    "Sampaikan keluhan atau kendala Anda kepada tim 4GENZ — kami akan menindaklanjutinya secepat mungkin.",
};

export default function KeluhanLayout({
  children,
}: {
  children: ReactNode;
}) {
  return children;
}
