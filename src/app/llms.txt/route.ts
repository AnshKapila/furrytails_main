// /llms.txt - a plain-Markdown brief of the site for AI answer engines.
// Built in lib/llms.ts, shared with /llms-full.txt and the Markdown homepage.

import { llmsMarkdown, markdownResponse } from '@/lib/llms';

export const revalidate = 3600;

export async function GET() {
  return markdownResponse(await llmsMarkdown());
}
