import type { Metadata, Viewport } from "next";
import { Inter, Inter_Tight, JetBrains_Mono } from "next/font/google";
import { BookCall } from "@/components/BookCall";
import { SITE_URL } from "@/lib/site-url";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
  weight: ["500", "600", "800"],
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["500"],
});

const title = "Diziket | Software, AI agents & digital growth";
const description =
  "Custom software, AI systems and digital growth for ambitious businesses, from first idea to production.";

// One place for page metadata. The share image comes from opengraph-image.tsx
// and the icons from icon.svg / apple-icon.tsx (Next.js file conventions).
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: title, template: "%s | Diziket" },
  description,
  applicationName: "Diziket",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Diziket",
    locale: "en_US",
    title,
    description,
  },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  // Lets fixed elements use env(safe-area-inset-*) on notched phones.
  viewportFit: "cover",
};

// Runs before first paint: hides reveal blocks at their start state so they
// never flash in before animating. Falls back to visible if the app never boots.
const revealBoot = `(function(){try{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;var d=document.documentElement;d.classList.add('reveal-on');setTimeout(function(){if(!d.classList.contains('motion-ready'))d.classList.remove('reveal-on')},4000)}catch(e){}})()`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${interTight.variable} ${jetbrains.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: revealBoot }} />
      </head>
      {/* Browser extensions (e.g. Grammarly) add attributes to <body> before
          React loads; ignore those attribute differences. */}
      <body suppressHydrationWarning>
        {children}
        <BookCall />
      </body>
    </html>
  );
}
