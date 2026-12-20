import SITE_CONFIG from "@/app/SITE_CONFIG";

export function getLocationSchema(location) {
  const url = `${SITE_CONFIG.url}/locations/${location.slug}`;
  const imagePath = location.coverImage || location.hero?.image || SITE_CONFIG.ogImage;

  const schemas = [
    // Medical Business
    {
      "@context": "https://schema.org",
      "@type": "MedicalClinic",

      "@id": `${url}#medicalclinic`,

      name: `${SITE_CONFIG.name} - ${location.city}`,

      url,

      ...(imagePath ? { image: `${SITE_CONFIG.url}${imagePath}` } : {}),

      description: location.shortDescription,

      telephone: SITE_CONFIG.phone,

      email: SITE_CONFIG.email,

     address: {
         "@type": "PostalAddress",
         streetAddress: `${SITE_CONFIG.address.line1}, ${SITE_CONFIG.address.street}`,
         addressLocality: SITE_CONFIG.address.city,
         addressRegion: SITE_CONFIG.address.state,
         postalCode: SITE_CONFIG.address.postalCode,
         addressCountry: "IN",
       },

      geo: {
        "@type": "GeoCoordinates",
        latitude: SITE_CONFIG.coordinates.latitude,
        longitude: SITE_CONFIG.coordinates.longitude,
      },

      openingHours: location.hours,

      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
          ],
          opens: "07:30",
          closes: "20:00",
        },
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: "Saturday",
          opens: "08:30",
          closes: "17:30",
        },
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: "Sunday",
          opens: "09:00",
          closes: "16:00",
        },
        {
          "@type": "OpeningHoursSpecification",
          name: "Hours for the elderly",
          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
            "Sunday",
          ],
          opens: "09:00",
          closes: "17:00",
        },
      ],

      areaServed: location.areas,

   priceRange: "₹30 - ₹7999",

      medicalSpecialty: "Diagnostic Laboratory",

    },

    // Medical WebPage
    {
      "@context": "https://schema.org",

      "@type": "MedicalWebPage",

      "@id": `${url}#webpage`,

      url,

      name: location.title,

      description: location.shortDescription,

      inLanguage: "en-IN",

      isPartOf: {
        "@id": `${SITE_CONFIG.url}/#website`,
      },

      about: {
        "@id": `${url}#medicalclinic`,
      },

      primaryImageOfPage: {
        "@type": "ImageObject",

        url: `${SITE_CONFIG.url}${location.coverImage}`,
      },
    },

    // Breadcrumb
    {
      "@context": "https://schema.org",

      "@type": "BreadcrumbList",

      "@id": `${url}#breadcrumb`,

      itemListElement: [
        {
          "@type": "ListItem",

          position: 1,

          name: "Home",

          item: SITE_CONFIG.url,
        },
        {
          "@type": "ListItem",

          position: 2,

          name: "Locations",

          item: `${SITE_CONFIG.url}/locations`,
        },
        {
          "@type": "ListItem",

          position: 3,

          name: location.city,

          item: url,
        },
      ],
    },

    // Service
    {
      "@context": "https://schema.org",

      "@type": "Service",

      "@id": `${url}#services`,

      serviceType: "Diagnostic Laboratory Services",

      provider: {
        "@id": `${url}#medicalclinic`,
      },

      areaServed: {
        "@type": "City",

        name: location.city,
      },

    hasOfferCatalog: {
  "@type": "OfferCatalog",
  name: "Diagnostic Services",
  itemListElement: location.services.map((service) => ({
    "@type": "Offer",
    availability: "https://schema.org/InStock",
    itemOffered: {
      "@type": "MedicalTest",
      name: service
        .replace(/-/g, " ")
        .replace(/\b\w/g, (c) => c.toUpperCase()),
    },
  })),
},
    },
  ];

  // FAQ Schema

  if (location.faq?.length) {
    schemas.push({
      "@context": "https://schema.org",

      "@type": "FAQPage",

      "@id": `${url}#faq`,

      mainEntity: location.faq.map((item) => ({
        "@type": "Question",

        name: item.question,

        acceptedAnswer: {
          "@type": "Answer",

          text: item.answer,
        },
      })),
    });
  }

  return schemas;
}