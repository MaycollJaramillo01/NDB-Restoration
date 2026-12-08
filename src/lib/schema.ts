// JSON-LD builders. Everything comes from src/config/site.ts so structured data never
// contradicts visible content. No ratings, reviews, prices or street address are emitted.
import { site } from '../config/site';
import type { Service, Faq } from '../data/services';

const abs = (path: string) => new URL(path, site.url).href;
export const BUSINESS_ID = `${site.url}/#business`;
const WEBSITE_ID = `${site.url}/#website`;

export function business() {
  return {
    '@context': 'https://schema.org',
    '@type': 'HomeAndConstructionBusiness',
    '@id': BUSINESS_ID,
    name: site.name,
    legalName: site.legalName,
    url: site.url,
    logo: abs('/icon-512.png'),
    image: abs('/og-default.jpg'),
    description: site.description,
    telephone: site.phone.e164,
    email: site.email,
    address: { '@type': 'PostalAddress', addressLocality: site.city, addressRegion: site.region, addressCountry: site.country },
    areaServed: [
      { '@type': 'City', name: 'Atlanta', containedInPlace: { '@type': 'State', name: 'Georgia' } },
    ],
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      opens: '00:00',
      closes: '23:59',
    },
    contactPoint: { '@type': 'ContactPoint', telephone: site.phone.e164, contactType: 'emergency', availableLanguage: 'English', areaServed: 'US-GA' },
    sameAs: site.social.map((s) => s.href),
  };
}

export function website() {
  return { '@context': 'https://schema.org', '@type': 'WebSite', '@id': WEBSITE_ID, url: site.url, name: site.name, publisher: { '@id': BUSINESS_ID }, inLanguage: 'en-US' };
}

export function breadcrumbs(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: abs(it.path) })),
  };
}

export function serviceSchema(s: Service) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': abs(`/services/${s.slug}#service`),
    name: s.name,
    serviceType: s.name,
    description: s.metaDescription,
    url: abs(`/services/${s.slug}`),
    provider: { '@id': BUSINESS_ID },
    areaServed: { '@type': 'City', name: 'Atlanta', containedInPlace: { '@type': 'State', name: 'Georgia' } },
  };
}

export function faqSchema(faqs: Faq[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
}

export function articleSchema(a: { title: string; description: string; path: string; published: Date; updated?: Date }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: a.title,
    description: a.description,
    url: abs(a.path),
    mainEntityOfPage: abs(a.path),
    datePublished: a.published.toISOString().slice(0, 10),
    dateModified: (a.updated ?? a.published).toISOString().slice(0, 10),
    author: { '@id': BUSINESS_ID },
    publisher: { '@id': BUSINESS_ID },
    image: abs('/og-default.jpg'),
  };
}
