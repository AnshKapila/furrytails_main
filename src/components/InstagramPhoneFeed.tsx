'use client';

import { useEffect, useState } from 'react';
import type { InstagramFeed, InstagramPost } from '@/lib/instagram';

// Screen of the homepage phone mockup. Shows the live @furrytailjoy profile
// from /api/instagram; until it loads, or whenever it fails, shows the static
// screenshot so the section never looks broken.

const PROFILE_URL = 'https://www.instagram.com/furrytailjoy/';

function compact(n?: number) {
  if (n === undefined) return '–';
  return n >= 1000 ? `${(n / 1000).toFixed(n >= 10000 ? 0 : 1).replace(/\.0$/, '')}K` : String(n);
}

function TypeIcon({ type }: { type: InstagramPost['type'] }) {
  if (type === 'IMAGE') return null;
  return (
    <span className="absolute top-1 right-1 text-white drop-shadow" aria-hidden="true">
      {type === 'VIDEO' ? (
        <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M7 4v16l13-8z" /></svg>
      ) : (
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><rect x="7" y="7" width="13" height="13" rx="2" /><path d="M4 16V5a1 1 0 0 1 1-1h11" /></svg>
      )}
    </span>
  );
}

export default function InstagramPhoneFeed() {
  const [feed, setFeed] = useState<InstagramFeed | null>(null);

  useEffect(() => {
    let alive = true;
    fetch('/api/instagram')
      .then((r) => (r.ok ? r.json() : null))
      .then((j) => alive && j?.feed && setFeed(j.feed))
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);

  if (!feed) {
    return <img src="/instagram_screenshot.webp" alt="Furrytail Instagram Community" className="w-full h-full object-cover object-top" />;
  }

  const { profile, posts } = feed;
  return (
    <div className="w-full h-full overflow-y-auto bg-white text-[#262626] pt-7 [&::-webkit-scrollbar]:hidden" style={{ scrollbarWidth: 'none', fontFamily: 'var(--font-inter)' }}>
      <div className="px-3 pb-2 text-[0.8125rem] font-semibold">{profile.username}</div>

      <div className="flex items-center gap-3 px-3">
        <img
          src={profile.picture || '/furrytail-logo.webp'}
          alt=""
          className="w-14 h-14 rounded-full border border-[#E9E2D7] object-contain bg-white"
        />
        <dl className="flex-1 grid grid-cols-3 text-center">
          {([['posts', profile.posts], ['followers', profile.followers], ['following', profile.following]] as const).map(([label, n]) => (
            <div key={label}>
              <dt className="sr-only">{label}</dt>
              <dd className="text-[0.75rem] font-semibold leading-tight">{compact(n)}</dd>
              <dd aria-hidden="true" className="text-[0.5625rem] text-[#737373]">{label}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="px-3 pt-2 text-[0.625rem] leading-snug">
        <p className="font-semibold">{profile.name || 'Furrytail'}</p>
        <p className="text-[#3B3A38]">Natural pet care for the relationship that asks for nothing.</p>
      </div>

      <div className="px-3 pt-2.5 pb-3">
        <a
          href={PROFILE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="block text-center text-[0.6875rem] font-semibold text-white bg-[#0095F6] rounded-md py-1.5 hover:bg-[#1877F2] transition-colors"
        >
          Follow
        </a>
      </div>

      <ul className="grid grid-cols-3 gap-px border-t border-[#EFEFEF]">
        {posts.map((post) => (
          <li key={post.id} className="relative aspect-[4/5] bg-[#F0EBE4]">
            <a href={post.permalink} target="_blank" rel="noopener noreferrer" aria-label={post.caption || 'Open post on Instagram'}>
              <img src={post.image} alt="" loading="lazy" referrerPolicy="no-referrer" className="absolute inset-0 w-full h-full object-cover" />
              <TypeIcon type={post.type} />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
