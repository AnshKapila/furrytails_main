// Live @furrytailjoy feed for the homepage "Share your story" phone mockup.
//
// Instagram API with Instagram login (graph.instagram.com), read-only
// (instagram_business_basic). The token is INSTAGRAM_ACCESS_TOKEN, set in
// hPanel; see .env.example.
//
// Long-lived tokens last 60 days and can be refreshed once they are a day old.
// hPanel env vars cannot be written from here, so a refreshed token is kept in
// .cache/instagram-token.json and preferred over the env value while it is
// newer. If the env token is replaced in hPanel, the new one wins on restart
// (the file records which env token it was refreshed from).
//
// Media URLs from Instagram's CDN are signed and expire after a few days, so
// the feed is re-fetched hourly rather than cached for long.

import { promises as fs } from 'node:fs';
import path from 'node:path';

const API = 'https://graph.instagram.com';
const FEED_TTL_MS = 60 * 60 * 1000;
const REFRESH_EVERY_MS = 7 * 24 * 60 * 60 * 1000;
const WARN_BELOW_DAYS = 10;
const TOKEN_FILE = path.join(process.cwd(), '.cache', 'instagram-token.json');

export type InstagramPost = {
  id: string;
  type: 'IMAGE' | 'VIDEO' | 'CAROUSEL_ALBUM';
  /** Square-croppable image: the thumbnail for videos, the first slide for carousels. */
  image: string;
  permalink: string;
  caption: string;
};

export type InstagramProfile = {
  username: string;
  name?: string;
  picture?: string;
  posts?: number;
  followers?: number;
  following?: number;
};

export type InstagramFeed = { profile: InstagramProfile; posts: InstagramPost[] };

type StoredToken = { token: string; fromEnv: string; refreshedAt: number; expiresAt: number };

let stored: StoredToken | null | undefined;
let cache: { at: number; feed: InstagramFeed } | null = null;
let inflight: Promise<InstagramFeed | null> | null = null;

async function currentToken(): Promise<string | null> {
  const env = process.env.INSTAGRAM_ACCESS_TOKEN?.trim();
  if (!env) return null;
  if (stored === undefined) {
    try {
      stored = JSON.parse(await fs.readFile(TOKEN_FILE, 'utf8')) as StoredToken;
    } catch {
      stored = null;
    }
  }
  // A refreshed token only counts if it came from the env token in use now.
  return stored && stored.fromEnv === env && stored.expiresAt > Date.now() ? stored.token : env;
}

// Fire-and-forget: a failed refresh leaves the current token working.
async function maybeRefresh(token: string) {
  const env = process.env.INSTAGRAM_ACCESS_TOKEN!.trim();
  if (stored && stored.fromEnv === env && Date.now() - stored.refreshedAt < REFRESH_EVERY_MS) return;
  try {
    const res = await fetch(
      `${API}/refresh_access_token?grant_type=ig_refresh_token&access_token=${encodeURIComponent(token)}`,
      { cache: 'no-store' },
    );
    const json = await res.json();
    if (!res.ok || !json.access_token) {
      console.warn('[instagram] token refresh failed', json?.error?.message ?? res.status);
      return;
    }
    const expiresAt = Date.now() + Number(json.expires_in) * 1000;
    stored = { token: json.access_token, fromEnv: env, refreshedAt: Date.now(), expiresAt };
    await fs.mkdir(path.dirname(TOKEN_FILE), { recursive: true });
    await fs.writeFile(TOKEN_FILE, JSON.stringify(stored));
    const days = Math.floor((expiresAt - Date.now()) / 86_400_000);
    if (days < WARN_BELOW_DAYS) {
      console.warn(`[instagram] access token expires in ${days} days - generate a new one in the Meta dashboard`);
    }
  } catch (err) {
    console.warn('[instagram] token refresh error', err);
  }
}

async function get<T>(pathAndQuery: string, token: string): Promise<T> {
  const sep = pathAndQuery.includes('?') ? '&' : '?';
  const res = await fetch(`${API}${pathAndQuery}${sep}access_token=${encodeURIComponent(token)}`, { cache: 'no-store' });
  const json = await res.json();
  if (!res.ok) throw new Error(json?.error?.message ?? `HTTP ${res.status}`);
  return json as T;
}

async function load(): Promise<InstagramFeed | null> {
  const token = await currentToken();
  if (!token) return null;

  const [me, media] = await Promise.all([
    get<{
      username: string;
      name?: string;
      profile_picture_url?: string;
      media_count?: number;
      followers_count?: number;
      follows_count?: number;
    }>('/me?fields=username,name,profile_picture_url,media_count,followers_count,follows_count', token),
    get<{
      data: { id: string; media_type: InstagramPost['type']; media_url?: string; thumbnail_url?: string; permalink: string; caption?: string }[];
    }>('/me/media?fields=id,media_type,media_url,thumbnail_url,permalink,caption&limit=12', token),
  ]);

  void maybeRefresh(token);

  return {
    profile: {
      username: me.username,
      name: me.name,
      picture: me.profile_picture_url,
      posts: me.media_count,
      followers: me.followers_count,
      following: me.follows_count,
    },
    posts: media.data
      .map((m) => ({
        id: m.id,
        type: m.media_type,
        image: (m.media_type === 'VIDEO' ? m.thumbnail_url : m.media_url) ?? '',
        permalink: m.permalink,
        caption: (m.caption ?? '').split('\n')[0].slice(0, 120),
      }))
      .filter((p) => p.image),
  };
}

/** Latest posts, cached for an hour. Null when no token is set or Instagram fails and nothing is cached. */
export async function getInstagramFeed(): Promise<InstagramFeed | null> {
  if (cache && Date.now() - cache.at < FEED_TTL_MS) return cache.feed;
  inflight ??= load()
    .then((feed) => {
      if (feed) cache = { at: Date.now(), feed };
      return feed;
    })
    .catch((err) => {
      console.error('[instagram] feed fetch failed:', err instanceof Error ? err.message : err);
      // Serve the last good feed if there is one. Its image URLs may expire
      // eventually, but that beats an empty section for a short outage.
      return cache?.feed ?? null;
    })
    .finally(() => {
      inflight = null;
    });
  return inflight;
}
