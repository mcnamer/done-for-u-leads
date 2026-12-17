import { absoluteUrl } from '@/lib/utils';
import { contact, licenses, nav, site } from '@/content/site';
import { businesses } from '@/content/businesses';
import { faqs } from '@/content/faqs';
import { posts } from '@/content/posts';

export const dynamic = 'force-static';

/**
 * /llms.txt — a plain-text summary for AI assistants (see llmstxt.org).
 * Built from the same content files as the site, so it stays in step.
 */
export function GET() {
  const lines: string[] = [
    `# ${site.name}`,
    '',
    `> Done For You Leads builds customized lead generation campaigns for real estate agents and loan officers across the United States and Canada: targeting, ad campaigns, CRM setup and follow-up workflows, plus weekly group coaching. It was founded by Jody McNamer, a Washington real estate broker and mortgage loan originator.`,
    '',
    '## Contact',
    '',
    `- Phone: ${contact.phone}`,
    `- Email: ${contact.email}`,
    `- Mailing address: ${contact.mailing}, ${contact.city}, ${contact.region} ${contact.postalCode} (mail only, no walk-in office)`,
    `- Hours: ${contact.hours}`,
    '',
    '## Licenses',
    '',
    `- ${site.person}, ${licenses.broker.name}, License #${licenses.broker.number}, with ${licenses.brokerage.name} (${licenses.brokerage.dba}), WA firm license #${licenses.brokerage.firmLicense}`,
    `- ${site.person}, ${licenses.mlo.name} (NMLS ID ${licenses.mlo.nmls}), sponsored by ${licenses.lender.name} (NMLS ID ${licenses.lender.nmls})`,
    '',
    '## Pages',
    '',
    `- [Home](${absoluteUrl('/')})`,
    ...nav.map((item) => `- [${item.label}](${absoluteUrl(item.href)})`),
    '',
    '## Businesses',
    '',
    ...businesses.map((b) => `- [${b.name}](${b.href}): ${b.summary}`),
    '',
    '## Questions and answers',
    '',
    ...faqs.flatMap((f) => [`### ${f.question}`, '', f.answer, '']),
    '## Articles',
    '',
    ...posts.map((p) => `- [${p.title}](${absoluteUrl(`/blogs/${p.slug}`)}): ${p.excerpt}`),
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
