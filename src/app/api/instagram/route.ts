import { NextResponse } from 'next/server';
import { getInstagramFeed } from '@/lib/instagram';

// Same-origin feed for the homepage Instagram mockup. The token never leaves
// the server. getInstagramFeed() caches for an hour in memory, so this route is
// dynamic rather than ISR: a build-time snapshot would bake in signed image
// URLs that expire.

export const dynamic = 'force-dynamic';

export async function GET() {
  const feed = await getInstagramFeed();
  if (!feed || feed.posts.length === 0) {
    return NextResponse.json({ feed: null }, { status: 503, headers: { 'Cache-Control': 'no-store' } });
  }
  return NextResponse.json(
    { feed },
    { headers: { 'Cache-Control': 'public, max-age=600, s-maxage=600, stale-while-revalidate=3600' } },
  );
}
