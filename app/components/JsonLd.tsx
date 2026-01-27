export function OrganizationJsonLd() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'SkyBridge Aviation',
    description: 'Premium private jet charter service providing access to 10,000+ aircraft worldwide with 24/7 concierge support.',
    url: 'https://skybridge-aviation.vercel.app',
    logo: 'https://skybridge-aviation.vercel.app/logo.png',
    sameAs: [],
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+1-888-SKY-BRIDGE',
      contactType: 'customer service',
      availableLanguage: ['English'],
      areaServed: 'Worldwide',
    },
    address: {
      '@type': 'PostalAddress',
      addressCountry: 'US',
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}

export function ServiceJsonLd() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Private Jet Charter',
    description: 'On-demand private jet charter services with access to 10,000+ aircraft worldwide. Empty leg deals save up to 75%.',
    provider: {
      '@type': 'Organization',
      name: 'SkyBridge Aviation',
    },
    serviceType: 'Private Aviation Charter',
    areaServed: {
      '@type': 'Place',
      name: 'Worldwide',
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Private Jet Charter Services',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Light Jet Charter',
            description: 'Up to 2,000 nm range, 6-8 passengers',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Midsize Jet Charter',
            description: 'Up to 3,000 nm range, 8-9 passengers',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Heavy Jet Charter',
            description: 'Up to 6,000 nm range, 12-16 passengers',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Empty Leg Flights',
            description: 'Save up to 75% on repositioning flights',
          },
        },
      ],
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}

export function FAQJsonLd() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'What is an empty leg flight?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'An empty leg flight occurs when a private jet needs to reposition without passengers. These flights are offered at significant discounts, often 50-75% off regular charter rates, making private aviation more accessible.',
        },
      },
      {
        '@type': 'Question',
        name: 'How do I book a private jet?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Simply fill out our quote request form with your travel details. Our aviation advisors will respond within minutes with competitive quotes from vetted operators. No obligation, complete privacy.',
        },
      },
      {
        '@type': 'Question',
        name: 'How many passengers can fly on a private jet?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Passenger capacity varies by aircraft type: Light jets accommodate 6-8 passengers, midsize jets 8-9 passengers, super midsize 9-12 passengers, and heavy/ultra-long-range jets can carry 12-19 passengers.',
        },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}
