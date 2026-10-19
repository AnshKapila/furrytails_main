'use client';

import { useEffect, useRef } from 'react';
import Script from 'next/script';
import { usePathname } from 'next/navigation';
import { META_PIXEL_ID, fbq } from '@/lib/meta-pixel';
import { track } from '@/lib/analytics';

// Rendered by CookieConsent only once the visitor has accepted cookies.
// Meta's base snippet counts the first PageView; client-side navigations don't
// reload the page, so each later route change sends its own.
// The <noscript> image from Meta's snippet is left out on purpose: without
// JavaScript there is no consent banner, so it would track without consent.

export default function MetaPixel() {
  const pathname = usePathname();
  const first = useRef(true);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    fbq('track', 'PageView');
  }, [pathname]);

  // Any WhatsApp link on the site counts as a Contact, wherever it sits.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const target = e.target as Element | null;
      if (target?.closest?.('a[href*="wa.me"], a[href*="api.whatsapp.com"]')) {
        track('contact', { method: 'whatsapp' });
      }
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, []);

  return (
    <Script id="meta-pixel" strategy="afterInteractive">
      {`
        !function(f,b,e,v,n,t,s)
        {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
        n.callMethod.apply(n,arguments):n.queue.push(arguments)};
        if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
        n.queue=[];t=b.createElement(e);t.async=!0;
        t.src=v;s=b.getElementsByTagName(e)[0];
        s.parentNode.insertBefore(t,s)}(window, document,'script',
        'https://connect.facebook.net/en_US/fbevents.js');
        fbq('init', '${META_PIXEL_ID}');
        fbq('track', 'PageView');
      `}
    </Script>
  );
}
