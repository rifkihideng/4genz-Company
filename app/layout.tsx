import type { Metadata, Viewport } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import { MobileBottomNav } from "@/components/ui/mobile-bottom-nav";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "4GENZ Company",
    template: "%s — 4GENZ",
  },
  description:
    "4GENZ adalah perusahaan teknologi independen yang membangun solusi digital untuk generasi berikutnya.",
  applicationName: "4GENZ",
  keywords: [
    "4GENZ",
    "pengembangan perangkat lunak",
    "pengembangan website",
    "solusi digital",
  ],
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: "4GENZ",
    title: "4GENZ Company",
    description:
      "4GENZ adalah perusahaan teknologi independen yang membangun solusi digital untuk generasi berikutnya.",
  },
  twitter: {
    card: "summary",
    title: "4GENZ Company",
    description:
      "4GENZ adalah perusahaan teknologi independen yang membangun solusi digital untuk generasi berikutnya.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F8F8F6" },
    { media: "(prefers-color-scheme: dark)", color: "#0B0B0F" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      suppressHydrationWarning
      className={`${inter.variable} ${fraunces.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col pb-[4.5rem] sm:pb-0">
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){try{var t=localStorage.getItem('theme');if(t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme: dark)').matches)){document.documentElement.classList.add('dark');}}catch(e){}})();",
          }}
        />
        <link rel="preconnect" href="https://cdn.21st.dev" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://cdn.21st.dev" />
        {children}
        <MobileBottomNav />
      </body>
    </html>
  );
}
