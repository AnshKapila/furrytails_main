// Turns a journal draft (docs/journal-drafts/NN-*.md) into its article page
// and registry entry.
//
//   node scripts/journal-draft-to-page.mjs docs/journal-drafts/15-fig-neroli.md [...]
//
// Add 3-4 "Key takeaways" for the slug in src/data/journal-takeaways.ts.
//
// Writes src/app/journal/<slug>/page.tsx and prints each JOURNAL_ARTICLES entry
// (as JSON) to stdout, to paste at the top of the registry in src/lib/journal.ts.
//
// Draft format: "# Title", a "| Field | Value |" table (SEO title, Meta
// description, Primary keyword, Secondary, Category · read time, Products,
// Related, Excerpt, OG description, Hero image alt, Hero position), a
// "**Standfirst:**" line, "---", the body, then "## FAQs" with "**Q?**" / answer
// pairs. Body supports ## / ### headings, paragraphs, - and 1. lists, tables,
// ![alt](src) images, **bold**, *italic* and [links](/path).

import fs from 'node:fs';
import path from 'node:path';

const LINK = 'LINK';

function field(md, name) {
  const m = md.match(new RegExp(`^\\| ${name.replace(/[()≤·]/g, '.')}[^|]* \\| (.*) \\|$`, 'm'));
  return m ? m[1].replace(/\\\|/g, '|').trim() : '';
}

// Typography for JSX text: curly quotes, en dashes, escaped braces.
function typo(s) {
  return s
    .replace(/(?<!ISO \d*)(\d)-(\d)/g, '$1–$2')
    .replace(/ - /g, ' – ')
    .replace(/(^|[\s(\[“])"/g, '$1“')
    .replace(/"/g, '”')
    .replace(/(^|[\s(\[“])'/g, '$1‘')
    .replace(/'/g, '’');
}

function escapeJsx(s) {
  return s.replace(/[{}<>]/g, (c) => ({ '{': '&#123;', '}': '&#125;', '<': '&lt;', '>': '&gt;' })[c]);
}

/** Inline markdown → JSX. */
function inline(text) {
  let out = '';
  const re = /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*|\*([^*]+)\*/g;
  let last = 0;
  let m;
  while ((m = re.exec(text))) {
    out += escapeJsx(typo(text.slice(last, m.index)));
    if (m[1]) {
      const href = m[2];
      const label = inline(m[1]);
      out += href.startsWith('/')
        ? `<Link href="${href}" className={${LINK}}>${label}</Link>`
        : `<a href="${href}" className={${LINK}} target="_blank" rel="noopener noreferrer">${label}</a>`;
    } else if (m[3]) out += `<strong>${inline(m[3])}</strong>`;
    else if (m[4]) out += `<em>${inline(m[4])}</em>`;
    last = re.lastIndex;
  }
  return out + escapeJsx(typo(text.slice(last)));
}

/** FAQ answers keep markdown links (ArticleFaqs renders them); emphasis is dropped. */
const faqText = (s) => typo(s.trim().replace(/\*\*?([^*]+)\*\*?/g, '$1'));

function body(md) {
  const lines = md.split(/\r?\n/);
  const out = [];
  const I = '            ';
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (!line.trim() || line.trim() === '---') continue;
    let m;
    if ((m = line.match(/^## (.*)/))) out.push(`${I}<h2 className="text-3xl font-display mt-16 mb-6">${inline(m[1])}</h2>`);
    else if ((m = line.match(/^### (.*)/))) out.push(`${I}<h3 className="text-2xl font-display mt-10 mb-4">${inline(m[1])}</h3>`);
    else if ((m = line.match(/^!\[([^\]]*)\]\(([^)]+)\)/))) {
      out.push(`${I}<div className="my-16">
${I}  <Image
${I}    src="${m[2]}"
${I}    alt="${typo(m[1]).replace(/"/g, '&quot;')}"
${I}    width={1184}
${I}    height={864}
${I}    className="w-full rounded-[2px]"
${I}    sizes="(max-width: 768px) 100vw, 700px"
${I}  />
${I}</div>`);
    } else if (/^\s*- /.test(line) || /^\s*\d+\. /.test(line)) {
      const ordered = /^\s*\d+\. /.test(line);
      const items = [];
      while (i < lines.length && (ordered ? /^\s*\d+\. /.test(lines[i]) : /^\s*- /.test(lines[i]))) {
        items.push(lines[i].replace(/^\s*(- |\d+\. )/, ''));
        i++;
      }
      i--;
      const tag = ordered ? 'ol' : 'ul';
      const cls = ordered ? 'space-y-4 mt-6 list-decimal pl-5' : 'space-y-3 pl-5 list-disc';
      out.push(`${I}<${tag} className="${cls}">\n${items.map((t) => `${I}  <li>${inline(t)}</li>`).join('\n')}\n${I}</${tag}>`);
    } else if (line.startsWith('|')) {
      const rows = [];
      while (i < lines.length && lines[i].startsWith('|')) {
        rows.push(lines[i].replace(/^\||\|$/g, '').split('|').map((c) => c.trim()));
        i++;
      }
      i--;
      const [head, , ...rest] = rows;
      out.push(`${I}<div className="overflow-x-auto my-10">
${I}  <table className="w-full text-left text-[0.9375rem] border-collapse">
${I}    <thead>
${I}      <tr className="border-b border-[#3B3A38]/20">
${head.map((h) => `${I}        <th className="py-3 pr-4 font-medium">${inline(h)}</th>`).join('\n')}
${I}      </tr>
${I}    </thead>
${I}    <tbody>
${rest.map((r) => `${I}      <tr className="border-b border-[#E9E2D7]">\n${r.map((c) => `${I}        <td className="py-3 pr-4 align-top">${inline(c)}</td>`).join('\n')}\n${I}      </tr>`).join('\n')}
${I}    </tbody>
${I}  </table>
${I}</div>`);
    } else {
      // Paragraph: join soft-wrapped lines.
      const para = [line];
      while (i + 1 < lines.length && lines[i + 1].trim() && !/^(#|!\[|\||\s*- |\s*\d+\. |---)/.test(lines[i + 1])) para.push(lines[++i]);
      out.push(`${I}<p>\n${I}  ${inline(para.join(' '))}\n${I}</p>`);
    }
  }
  return out.join('\n\n');
}

function convert(file) {
  const md = fs.readFileSync(file, 'utf8');
  const title = md.match(/^# (.*)/m)[1].trim();
  const slug = md.match(/\*\*Slug:\*\* `\/journal\/([^`]+)`/)[1];
  const standfirst = md.match(/^\*\*Standfirst:\*\* (.*)$/m)[1].trim();
  const [, rest] = md.split(/^---$/m).length > 1 ? [null, md.slice(md.search(/^---$/m) + 3)] : [null, md];
  const [main, faqPart = ''] = rest.split(/^## FAQs$/m);
  const faqs = [...faqPart.matchAll(/^\*\*(.+?)\*\*\r?\n([\s\S]+?)(?=\r?\n\r?\n|\r?\n\*\*|$)/gm)].map((m) => ({ q: faqText(m[1]), a: faqText(m[2]) }));
  const [category, readTime] = field(md, 'Category').split('·').map((s) => s.trim());
  const heroPos = (field(md, 'Hero position') || 'center 50%').replace(' ', '_');
  const dir = (md.match(/\/images\/journal\/([a-z0-9-]+)\/img1\.webp/) || [])[1];
  const list = (s) => s.split(',').map((x) => x.trim()).filter(Boolean);
  const words = main.split(/\s+/).length;

  const page = `import Image from 'next/image';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ClientProviders from '@/components/ClientProviders';
import ArticleFaqs, { type Faq } from '@/components/journal/ArticleFaqs';
import ArticleJsonLd from '@/components/journal/ArticleJsonLd';
import RelatedArticles from '@/components/journal/RelatedArticles';
import ArticleAuthors from '@/components/journal/ArticleAuthors';
import KeyTakeaways from '@/components/journal/KeyTakeaways';
import { articleMetadata, formatArticleDate, getArticle, getRelatedArticles, ARTICLE_BYLINE } from '@/lib/journal';
import type { Metadata } from 'next';

// Generated from docs/journal-drafts/${path.basename(file)} by
// scripts/journal-draft-to-page.mjs - edit the draft and regenerate, or edit here.

const SLUG = '${slug}';
const ARTICLE = getArticle(SLUG);

export const metadata: Metadata = articleMetadata(SLUG);

const FAQS: Faq[] = ${JSON.stringify(faqs, null, 2).replace(/"q":/g, 'q:').replace(/"a":/g, 'a:')};

const LINK = 'underline decoration-[#8D9A83] underline-offset-4';

export default function ArticlePage() {
  return (
    <ClientProviders>
      <div className="min-h-screen bg-[#F8F5F1] text-[#3B3A38] selection:bg-[#8D9A83]/20">
        <Navbar />
        <ArticleJsonLd slug={SLUG} faqs={FAQS} />

        <main className="pt-32 pb-24 md:pt-40 md:pb-32">
          {/* Header */}
          <header className="max-w-[800px] mx-auto px-6 md:px-8 mb-16 md:mb-20">
            <div className="flex flex-wrap items-center gap-2 text-[0.6875rem] font-normal tracking-[0.06em] text-[#8D9A83] uppercase mb-6">
              <Link href="/journal" className="hover:text-[#3B3A38] transition-colors">Journal</Link>
              <span className="w-1 h-1 rounded-full bg-[#E9E2D7]" />
              <span>{ARTICLE.category}</span>
              <span className="w-1 h-1 rounded-full bg-[#E9E2D7]" />
              <span>{ARTICLE.readTime}</span>
              <span className="w-1 h-1 rounded-full bg-[#E9E2D7]" />
              <time dateTime={ARTICLE.datePublished}>{formatArticleDate(ARTICLE.datePublished)}</time>
              <span className="w-1 h-1 rounded-full bg-[#E9E2D7]" />
              <span>{ARTICLE_BYLINE}</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-light text-[#3B3A38] leading-[1.1] mb-8 font-display">
              ${inline(title)}
            </h1>
            <p className="text-[1.125rem] md:text-[1.25rem] font-light text-[#3B3A38]/80 leading-[1.6]">
              ${inline(standfirst)}
            </p>
          </header>

          {/* Hero Image */}
          <div className="max-w-[1000px] mx-auto px-6 md:px-8 mb-16 md:mb-24">
            <div className="relative aspect-[16/9] md:aspect-[21/9] w-full bg-[#E9E2D7] overflow-hidden rounded-[2px]">
              <Image
                src={ARTICLE.image.src}
                alt={ARTICLE.image.alt}
                fill
                className="object-cover object-[${heroPos}]"
                priority
                sizes="(max-width: 1000px) 100vw, 1000px"
              />
            </div>
          </div>

          <KeyTakeaways slug={SLUG} />

          {/* Article Content */}
          <article className="max-w-[700px] mx-auto px-6 md:px-8 font-light text-[#3B3A38] leading-[1.8] text-[1.0625rem] space-y-8">
${body(main).replace(/^( {12}<p>\n {14})/, '$1').replace(/^ {12}<p>/, '            <p className="text-[1.25rem] leading-[1.6]">')}
          </article>

          <ArticleFaqs faqs={FAQS} />

          <ArticleAuthors />

          <RelatedArticles articles={getRelatedArticles(SLUG)} />
        </main>
        <Footer />
      </div>
    </ClientProviders>
  );
}
`;
  const outDir = path.join('src', 'app', 'journal', slug);
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'page.tsx'), page);

  const date = (md.match(/published (\d{4}-\d{2}-\d{2})/) || [])[1];
  return {
    slug,
    title: typo(title.replace(/[.?!]?$/, (e) => e || '.')),
    seoTitle: field(md, 'SEO title'),
    description: typo(field(md, 'Meta description')),
    excerpt: typo(field(md, 'Excerpt')),
    ogDescription: typo(field(md, 'OG description')),
    category,
    readTime: readTime || `${Math.max(3, Math.round(words / 220))} min read`,
    datePublished: date,
    dateModified: date,
    image: { src: `/images/journal/${dir}/main.webp`, width: 1184, height: 864, alt: typo(field(md, 'Hero image alt')) },
    keywords: [field(md, 'Primary keyword'), ...list(field(md, 'Secondary'))],
    related: list(field(md, 'Related')),
    products: list(field(md, 'Products')),
  };
}

const entries = process.argv.slice(2).map(convert);
console.log(JSON.stringify(entries, null, 2));
