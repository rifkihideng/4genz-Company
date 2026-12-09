import type { Metadata } from "next";
import { SecurityIncident } from "@/components/ui/security-incident";

export const metadata: Metadata = {
  title: "Insiden Keamanan",
  robots: { index: false, follow: false },
};

export default function SecurityIncidentPage() {
  return (
    <SecurityIncident
      contactEmail="4genz.technology@gmail.com"
      updatedAt="9 Desember 2026, 14.00 WIB"
    />
  );
}
