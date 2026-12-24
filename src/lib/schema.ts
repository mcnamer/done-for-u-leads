import { absoluteUrl } from './utils';
import { contact, licenses, site, socials } from '@/content/site';
import { businesses } from '@/content/businesses';
import { faqs } from '@/content/faqs';

const PERSON_ID = absoluteUrl('/#jody');

/** PO Box 282 is a mailing address, not an office open to visitors. */
const mailingAddress = {
  '@type': 'PostalAddress',
  postOfficeBoxNumber: contact.mailing.replace(/^PO Box\s*/i, ''),
  addressLocality: contact.city,
  addressRegion: contact.region,
  postalCode: contact.postalCode,
  addressCountry: contact.country,
};

const credentials = [
  {
    '@type': 'EducationalOccupationalCredential',
    name: `${licenses.broker.name} License #${licenses.broker.number}`,
    credentialCategory: 'license',
    identifier: licenses.broker.number,
    recognizedBy: { '@type': 'GovernmentOrganization', name: licenses.broker.issuer },
  },
  {
    '@type': 'EducationalOccupationalCredential',
    name: `${licenses.mlo.name}, NMLS ID ${licenses.mlo.nmls}`,
    credentialCategory: 'license',
    identifier: licenses.mlo.nmls,
    url: licenses.mlo.url,
    recognizedBy: { '@type': 'Organization', name: 'Nationwide Multistate Licensing System (NMLS)' },
  },
];

const affiliations = [
  {
    '@type': 'RealEstateAgent',
    name: licenses.brokerage.name,
    alternateName: licenses.brokerage.dba,
    identifier: `WA firm license #${licenses.brokerage.firmLicense}`,
  },
  {
    '@type': 'FinancialService',
    name: licenses.lender.name,
    identifier: `NMLS ID ${licenses.lender.nmls}`,
    url: licenses.lender.url,
  },
];

export const personSchema = {
  '@type': 'Person',
  '@id': PERSON_ID,
  name: site.person,
  url: absoluteUrl('/'),
  image: absoluteUrl('/images/jody/jody-hero-1200.webp'),
  jobTitle: 'Real Estate Broker and Founder of Done For You Leads',
  email: `mailto:${contact.email}`,
  telephone: contact.phone,
  description: site.description,
  address: mailingAddress,
  sameAs: socials.map((s) => s.href),
  hasCredential: credentials,
  affiliation: affiliations,
  knowsAbout: [
    'Real estate lead generation',
    'Buyer and seller lead campaigns',
    'Real estate marketing',
    'Lead follow-up and conversion',
    'Real estate coaching',
    'Residential real estate',
  ],
  worksFor: businesses.map((b) => ({
    '@type': 'Organization',
    name: b.name,
    url: b.href,
  })),
};

export const localBusinessSchema = {
  '@type': 'ProfessionalService',
  '@id': absoluteUrl('/#business'),
  name: site.name,
  url: absoluteUrl('/'),
  image: absoluteUrl('/logo/jm-mark-256.png'),
  email: `mailto:${contact.email}`,
  telephone: contact.phone,
  priceRange: '$$',
  serviceType: 'Real estate lead generation',
  founder: { '@id': PERSON_ID },
  // The business's own profiles (structured data only; the footer still links Jody's).
  sameAs: [
    'https://www.instagram.com/doneforyou_leads/',
    'https://www.facebook.com/profile.php?id=61591132034782',
    'https://x.com/DFY_Leads',
    'https://www.tiktok.com/@dfy_leads',
    'https://www.pinterest.com/DoneForYouLeads/',
  ],
  address: mailingAddress,
  areaServed: contact.serviceArea.map((name) => ({
    '@type': 'AdministrativeArea',
    name,
  })),
};

export const websiteSchema = {
  '@type': 'WebSite',
  '@id': absoluteUrl('/#website'),
  url: absoluteUrl('/'),
  name: site.name,
  description: site.description,
  publisher: { '@id': PERSON_ID },
};

export const faqSchema = {
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({
    '@type': 'Question',
    name: f.question,
    acceptedAnswer: { '@type': 'Answer', text: f.answer },
  })),
};

export function breadcrumbSchema(trail: { name: string; path: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

/** Wraps any set of schema nodes into one graph document. */
export function graph(...nodes: object[]) {
  return { '@context': 'https://schema.org', '@graph': nodes };
}
