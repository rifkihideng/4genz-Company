import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { MobileBottomNav } from "@/components/ui/mobile-bottom-nav";
import { LanguageProvider } from "@/lib/i18n";
import { siteUrl } from "@/lib/site";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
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
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/logo-4genz.jpeg",
    shortcut: "/logo-4genz.jpeg",
    apple: "/logo-4genz.jpeg",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: "4GENZ",
    url: siteUrl,
    title: "4GENZ Company",
    description:
      "4GENZ adalah perusahaan teknologi independen yang membangun solusi digital untuk generasi berikutnya.",
    images: [
      { url: "/og-image.png", width: 1200, height: 630, alt: "4GENZ" },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "4GENZ Company",
    description:
      "4GENZ adalah perusahaan teknologi independen yang membangun solusi digital untuk generasi berikutnya.",
    images: ["/og-image.png"],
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

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "4GENZ",
  url: siteUrl,
  logo: `${siteUrl}/logo-4genz.jpeg`,
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "4GENZ",
  url: siteUrl,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      suppressHydrationWarning
      data-scroll-behavior="smooth"
      className={`${jakarta.variable} ${spaceGrotesk.variable} h-full antialiased`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){try{var t=localStorage.getItem('theme');if(t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme: dark)').matches)){document.documentElement.classList.add('dark');}}catch(e){}})();",
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col pb-[4.5rem] sm:pb-0">
        <LanguageProvider>
          {children}
          <MobileBottomNav />
        </LanguageProvider>
      </body>
    </html>
  );
}
