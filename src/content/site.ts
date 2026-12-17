/**
 * Single source of truth for identity, contact details, navigation and socials.
 * Every component reads from here — nothing is hard-coded in markup.
 */

export const site = {
  name: 'Done For You Leads',
  person: 'Jody McNamer',
  role: 'Real estate lead generation',
  tagline: 'A simple way for agents to close more leads — and build a business they love.',
  description:
    'Done For You Leads finds what makes you different, then puts it in front of the exact people looking for it — proprietary targeting, micro-audiences and individualized messaging that turn strangers into meaningful conversations with buyers and sellers. Not a one-size-fits-all lead vendor: every campaign is customized and optimized for the individual agent.',
  locale: 'en_US',
} as const;

export const contact = {
  email: 'jody@doneforuleads.com',
  phone: '+1 (206) 910-6880',
  phoneHref: 'tel:+12069106880',
  mailing: 'PO Box 282',
  city: 'Gig Harbor',
  postalCode: '98335',
  region: 'WA',
  regionName: 'Washington',
  country: 'US',
  serviceArea: ['United States', 'Canada'],
  hours: 'Monday – Saturday, 8am – 6pm PT',
} as const;

/** Jody's license details, used in structured data. */
export const licenses = {
  broker: {
    name: 'Washington Real Estate Broker',
    number: '22035618',
    issuer: 'Washington State Department of Licensing',
  },
  brokerage: { name: 'Real Broker, LLC', dba: 'The Real Brokerage', firmLicense: '21488' },
  mlo: {
    name: 'Mortgage Loan Originator',
    nmls: '1781903',
    url: 'https://www.nmlsconsumeraccess.org/EntityDetails.aspx/INDIVIDUAL/1781903',
  },
  lender: {
    name: 'One Real Mortgage Corp.',
    nmls: '198414',
    url: 'https://www.nmlsconsumeraccess.org/EntityDetails.aspx/COMPANY/198414',
  },
} as const;

export const socials = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/jodymcnamer/' },
  { label: 'YouTube', href: 'https://www.youtube.com/@JodyMcNamer' },
  { label: 'Facebook', href: 'https://www.facebook.com/jody.mcnamer/' },
  { label: 'Instagram', href: 'https://www.instagram.com/jmcnamer/' },
] as const;

/** Primary navigation. */
/** Main nav — four links left, three right around the centered logo. */
export const nav = [
  { label: 'How it works', href: '/how-it-works' },
  { label: 'Services', href: '/services' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'FAQ', href: '/faq' },
  { label: 'About', href: '/about-us' },
  { label: 'Insights', href: '/blogs' },
  { label: 'Free resources', href: '/free-resources' },
  { label: 'Contact', href: '/contact-us' },
] as const;

/** How many nav links sit to the left of the centered logo. */
export const navSplit = 4;

/**
 * Trimmed, balanced navigation for the header — three links each side of the
 * centered wordmark, so the logo sits at exact optical centre. The full `nav`
 * (incl. FAQ) still powers the footer and sitemap.
 */
export const headerNav = [
  { label: 'How it works', href: '/how-it-works' },
  { label: 'Services', href: '/services' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'About', href: '/about-us' },
  { label: 'Insights', href: '/blogs' },
  { label: 'Contact', href: '/contact-us' },
] as const;

/** Links to the left of the centered logo (the rest go right). */
export const headerNavSplit = 3;

export const legalNav = [
  { label: 'Privacy policy', href: '/privacy-policies' },
  { label: 'Terms & conditions', href: '/terms-and-conditions' },
] as const;

/** The one conversion that matters. */
export const primaryCta = {
  label: 'Book a strategy call',
  href: '/book',
} as const;

export const proofPoints = [
  { value: '6', suffix: '%', label: 'Average lead call-to-close ratio' },
  { value: '20', suffix: '+', label: 'Years marketing real estate' },
  { value: '10', suffix: '+', label: 'Years generating agent leads' },
  { value: '100', suffix: '%', label: 'Done for you, start to finish' },
] as const;
