import { COMPANY, SITE_URL } from '@/data/company';
import { SERVICES, type ServiceItem } from '@/data/services';
import type { BlogPost } from '@/data/editorial';

export function buildBreadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.path === '/' ? SITE_URL : `${SITE_URL}${item.path}`,
    })),
  };
}

export function buildOrganizationGraph() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['LocalBusiness', 'ProfessionalService'],
        '@id': `${SITE_URL}/#organization`,
        name: COMPANY.fullName,
        alternateName: COMPANY.brandName,
        legalName: COMPANY.legalName,
        url: SITE_URL,
        logo: `${SITE_URL}/Spotlex-World-Logo.png`,
        sameAs: COMPANY.socials.map((social) => social.href),
        telephone: COMPANY.contact.primaryPhoneDisplay,
        email: COMPANY.contact.email,
        foundingDate: String(COMPANY.foundedYear),
        description:
          'Environmental management, waste management, cleaning, fumigation and pest control, septic evacuation, landscaping, consultancy, training, workspaces, and eco-products serving Jos, Plateau State, and Nigeria for over 25 years.',
        address: {
          '@type': 'PostalAddress',
          streetAddress: COMPANY.address.street,
          addressLocality: COMPANY.address.city,
          addressRegion: COMPANY.address.state,
          postalCode: COMPANY.address.postalCode,
          addressCountry: COMPANY.address.countryCode,
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: COMPANY.address.geo.latitude,
          longitude: COMPANY.address.geo.longitude,
        },
        areaServed: [
          { '@type': 'City', name: 'Jos' },
          { '@type': 'AdministrativeArea', name: 'Plateau State' },
          { '@type': 'Country', name: 'Nigeria' },
        ],
        openingHoursSpecification: COMPANY.hours
          .filter((h) => h.schemaDays.length > 0)
          .map((h) => ({
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: h.schemaDays,
            opens: h.opens,
            closes: h.closes,
          })),
        founder: { '@id': `${SITE_URL}/#founder` },
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Environmental & Facility Services',
          itemListElement: SERVICES.map((service, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            item: {
              '@type': 'Service',
              name: service.name,
              url: `${SITE_URL}/services/${service.slug}`,
            },
          })),
        },
      },
      {
        '@type': 'Person',
        '@id': `${SITE_URL}/#founder`,
        name: COMPANY.leadership.name,
        jobTitle: COMPANY.leadership.role,
        honorificSuffix: COMPANY.leadership.credentials,
        worksFor: { '@id': `${SITE_URL}/#organization` },
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: SITE_URL,
        name: COMPANY.fullName,
        publisher: { '@id': `${SITE_URL}/#organization` },
      },
    ],
  };
}

export function buildServiceJsonLd(service: ServiceItem) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': `${SITE_URL}/services/${service.slug}#service`,
        name: service.name,
        serviceType: service.name,
        description: service.directAnswer,
        serviceOutput: service.hormoziOutcome,
        provider: { '@id': `${SITE_URL}/#organization` },
        areaServed: [
          { '@type': 'City', name: 'Jos' },
          { '@type': 'AdministrativeArea', name: 'Plateau State' },
          { '@type': 'Country', name: 'Nigeria' },
        ],
        url: `${SITE_URL}/services/${service.slug}`,
      },
      {
        '@type': 'FAQPage',
        mainEntity: service.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE_URL}/services` },
          {
            '@type': 'ListItem',
            position: 3,
            name: service.shortTitle,
            item: `${SITE_URL}/services/${service.slug}`,
          },
        ],
      },
    ],
  };
}

export function buildBlogPostJsonLd(post: BlogPost) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: post.title,
        description: post.seo.metaDescription,
        datePublished: post.publishedAt,
        dateModified: post.updatedAt,
        author: {
          '@type': 'Person',
          name: `${post.author.name}, ${post.author.credentials}`,
          jobTitle: post.author.role,
        },
        publisher: { '@id': `${SITE_URL}/#organization` },
        mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`,
      },
      ...(post.aeo.faqs.length > 0
        ? [
            {
              '@type': 'FAQPage',
              mainEntity: post.aeo.faqs.map((faq) => ({
                '@type': 'Question',
                name: faq.question,
                acceptedAnswer: { '@type': 'Answer', text: faq.answer },
              })),
            },
          ]
        : []),
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Insights & Blog', item: `${SITE_URL}/blog` },
          {
            '@type': 'ListItem',
            position: 3,
            name: post.title,
            item: `${SITE_URL}/blog/${post.slug}`,
          },
        ],
      },
    ],
  };
}