import type { Metadata } from "next";
import CurvedLineDemo from "@/components/demo";

export const metadata: Metadata = {
  title: "Demo Curved Line",
  description: "Preview komponen CurvedDivider dan AnimatedCurve.",
  robots: { index: false, follow: false },
};

export default function DemoPage() {
  return <CurvedLineDemo />;
}
