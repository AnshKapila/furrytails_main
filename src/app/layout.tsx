import type { Metadata } from 'next';
import { getBaseUrl } from '@/lib/site-url';
import { HOME_META_DESCRIPTION as DEFAULT_DESCRIPTION, DEFAULT_TITLE, OG_IMAGE, ORG_NAME, jsonLdString, siteJsonLd } from '@/lib/seo';
import { cormorant, inter } from './fonts';
import './globals.css';
import WhatsAppNudge from '@/components/WhatsAppNudge';
import NewsletterPopup from '@/components/NewsletterPopup';
import NectorWidget from '@/components/NectorWidget';
import CookieConsent from '@/components/CookieConsent';

// Caps the shared-cache TTL on every page below this layout. Without it Next
// serves prerendered pages with ``s-maxage=31536000``, and Hostinger's CDN -
// which does not purge on deploy - held a document for 18 hours; because chunk
// filenames are content-hashed, that stale HTML requested the previous build's
// chunks and the stylesheet 404'd, painting the site with no CSS.
//
// middleware.ts already stops document requests being cached, but only those
// sending ``Accept: text/html``. A crawler or prefetch asking with ``*/*``
// would otherwise let the edge store the HTML for a year and serve it on to
// browsers, so this keeps the ceiling at five minutes for those too. It also
// means WooCommerce product changes surface without a redeploy.
export const revalidate = 300;

// Root metadata doubles as the homepage's (app/page.tsx is a client component
// and cannot export its own). Pages that set `title` override it entirely.
export const metadata: Metadata = {
  metadataBase: new URL(getBaseUrl()),
  title: DEFAULT_TITLE,
  description: DEFAULT_DESCRIPTION,
  applicationName: ORG_NAME,
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
  },
  openGraph: {
    type: 'website',
    siteName: ORG_NAME,
    locale: 'en_IN',
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [OG_IMAGE],
  },
  // Card type only. With no twitter title, description or image of its own, Next
  // fills them from each page's openGraph - set them here and every page would
  // inherit the homepage's instead.
  twitter: { card: 'summary_large_image' },
  // Search Console ownership: set NEXT_PUBLIC_GSC_VERIFICATION in hPanel to the
  // content="" value Google gives for the HTML-tag method (build-time var).
  verification: process.env.NEXT_PUBLIC_GSC_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GSC_VERIFICATION }
    : undefined,
  // Meta Business domain verification (Business settings > Brand safety >
  // Domains > furrytailjoy.com, meta-tag method). Not a secret. Must stay in the
  // server-rendered <head>: Meta's checker does not run JavaScript.
  other: { 'facebook-domain-verification': 'fi5k8plj46xsahk8pgx1i9btj3izm9' },
  icons: {
    icon: 'https://static.kite.ai/image/upload/v1785039469/app/eaccac4c-a287-4e55-89be-8007fdbfaef1/sfz9mtw46huqdvgxykuq.png',
    shortcut: 'https://static.kite.ai/image/upload/v1785039469/app/eaccac4c-a287-4e55-89be-8007fdbfaef1/sfz9mtw46huqdvgxykuq.png',
    apple: 'https://static.kite.ai/image/upload/v1785039469/app/eaccac4c-a287-4e55-89be-8007fdbfaef1/sfz9mtw46huqdvgxykuq.png',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-IN">
      <body className={`${cormorant.variable} ${inter.variable}`}>
        {/* Brand + website entity for search engines and AI answer engines */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(siteJsonLd()) }} />
        {/* Journal RSS feed. A raw <link> (React hoists it into <head>) rather than
            metadata.alternates: pages that set alternates.canonical replace the
            whole alternates object, which would drop the feed from those pages. */}
        <link rel="alternate" type="application/rss+xml" title={`${ORG_NAME} Journal`} href="/journal/feed.xml" />
        {/* Google Analytics loads only after the visitor accepts cookies */}
        <CookieConsent />
        {children}
        <WhatsAppNudge />
        <NewsletterPopup />
        <NectorWidget />
      </body>
    </html>
  );
}

