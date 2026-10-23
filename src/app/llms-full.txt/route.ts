// /llms-full.txt - /llms.txt plus full product text and every article's key
// takeaways, for AI assistants that ingest a whole site in one file.

import { llmsMarkdown, markdownResponse } from '@/lib/llms';

export const revalidate = 3600;

export async function GET() {
  return markdownResponse(await llmsMarkdown({ full: true }));
}
