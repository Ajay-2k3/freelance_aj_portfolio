import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { SiteLoader } from "@/components/layout/site-loader";
import { MotionProvider } from "@/components/animation/motion-provider";
import { site } from "@/data/site";
import { getSiteUrl, personSchema } from "@/lib/seo";
import "./globals.css";
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});
export const metadata: Metadata = {
  metadataBase: getSiteUrl(),
  title: { default: "Ajay S — Systems that convert", template: "%s — Ajay S" },
  description: site.description,
  robots: getSiteUrl()
    ? { index: true, follow: true }
    : { index: false, follow: false },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <head>
        {/* Runs before paint to avoid a theme flash. */}
        {/* eslint-disable-next-line @next/next/no-sync-scripts */}
        <script src="/theme.js" />
        {/* Starts before paint; its timeout also works without React. */}
        {/* eslint-disable-next-line @next/next/no-sync-scripts */}
        <script src="/site-loader.js" />
      </head>
      <body>
        <SiteLoader />
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personSchema()).replace(/</g, "\\u003c"),
          }}
        />
        <MotionProvider>
          <Header />
          <main id="main-content" tabIndex={-1}>
            {children}
          </main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
