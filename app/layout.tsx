import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "./globals.css";
import { SmoothScroll } from "@/components/smooth-scroll";

const GA_MEASUREMENT_ID = "G-Q3ES6VK5SF";

/** Swap to the production origin when this ships under the real domain. */
const SITE_URL = "https://herond-lottery-landing-571.netlify.app";

const SITE_TITLE = "Herond Point · Lottery Ticket";
const SITE_DESCRIPTION =
  "Check in daily, earn tickets, and win a share of the $10,000 Season 1 lottery pool with Herond Point.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  // Link previews (iMessage, Slack, X): without these the shared URL renders
  // as a bare link with no title card.
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Herond Point",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: "summary",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  // "Add to Home Screen" on iOS: standalone display with the right label.
  icons: {
    // app/icon.svg is a route file: this Next build serves it at /icon.svg
    // (not /icon, not /app/icon.svg) — pointing here is what fixes the
    // favicon on hosting.
    icon: "/icon.svg",
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Herond Point",
  },
};

export const viewport: Viewport = {
  // Matches the page base (#101010): tints the Safari chrome and the
  // status bar when saved to the iOS Home Screen instead of flashing white.
  themeColor: "#101010",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="flex min-h-full flex-col">
        <SmoothScroll />
        {children}
        {/* Google tag (gtag.js) */}
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
          strategy="afterInteractive"
        />
        <Script id="ga4-init" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
// Consent Mode defaults: no ad/analytics storage until the visitor consents.
// Keeps Safari/ATT reviewers from flagging silent tracking on first load.
gtag('consent', 'default', {
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied',
  analytics_storage: 'denied',
});
gtag('js', new Date());
gtag('config', '${GA_MEASUREMENT_ID}', { anonymize_ip: true });`}
        </Script>
      </body>
    </html>
  );
}
