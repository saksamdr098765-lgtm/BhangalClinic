import { ECG_PRICE, getTestPrice, tests } from "./tests";
import { packagesData } from "./packages";
import SITE_CONFIG from "../SITE_CONFIG";

const getPackagePrice = (slug) =>
  packagesData.find((p) => p.slug === slug)?.price ?? "";

export const prices = [

  {
    slug: "blood-test-price-garhshankar",
    seo: {
      title: "Blood Test Price in Garhshankar | Full Price List",
      description:
        "Check blood test prices in Garhshankar — CBC, Thyroid, Diabetes, Lipid Profile, Vitamin D & more, starting from 300, with doorstep home sample collection.",
      keywords: [
        "blood test price garhshankar",
        "blood test cost garhshankar",
        "blood test price list garhshankar",
        "cheap blood test near me garhshankar",
      ],

    },
    hero: {
   
      title: "Blood Test Price in Garhshankar",
      subtitle:
        "Compare prices on 200+ blood tests in Garhshankar with free home sample collection across Garhshankar and online reports.",
      image: "/prices/blood-test.webp",
   
    },
    priceCard: {
      actualPrice: 400,
      offerPrice: 300,
      offerText: "Starting Price",
      reportTime: "24 hours",
      fasting: "Varies by Test",
      sampleType: "Blood",
      homeCollection: true,
      labVisit: true,
   
      includes: {
        title: "Every Booking Includes",
        items: [
          "Free Doorstep Home Sample Collection",
          "Digital Report on WhatsApp & Email",
      
          "No Advance Payment Required",
        ],
      },
    },
    whyGetTest: {
      title: "Why Get a Blood Test in Garhshankar",
      description:
        "Regular blood testing helps detect health conditions early and supports timely medical decisions for you and your family.",
      reasons: [
        {
          title: "Early Detection of Health Issues",
          description: "Identifies diabetes, anemia, thyroid disorders, and infections before symptoms worsen.",
        },
        {
          title: "Monitor Ongoing Conditions",
          description: "Track chronic conditions like diabetes and thyroid disorders with regular follow-up testing.",
        },
        {
          title: "Convenient & Affordable",
          description: "Home sample collection and transparent pricing make routine screening accessible for every family.",
        },
      ],
    },
  faqs: [
    {
      question: "How much does a blood test cost in Garhshankar?",
      answer: "Individual blood tests in Garhshankar start from ₹49, with most routine tests priced between ₹399 and ₹899 at DK Bhangal Laboratory.",
    },
    {
      question: "What is the cheapest blood test?",
      answer: "ESR (Erythrocyte Sedimentation Rate) and Random Blood Sugar are among our most affordable individual tests, starting from ₹49. For patients needing multiple tests, our basic health checkup packages offer even better value than booking single tests separately.",
    },
    {
      question: "Is home sample collection available in Garhshankar?",
      answer: "Yes, our trained phlebotomists provide doorstep home sample collection across Garhshankar and nearby villages at no extra charge.",
    },
    {
      question: "Which blood tests are most commonly booked in Garhshankar?",
      answer: "CBC, Blood Sugar, HbA1c, Thyroid Profile, Lipid Profile, Liver Function Test, and Kidney Function Test are among our most booked tests.",
    },
    {
      question: "How fast do I get my digital report?",
      answer: "Most routine blood test reports are delivered digitally on WhatsApp & Email within 24 hours.",
    },
  ],
    relatedTests: [
      "thyroid-profile",
      "platelet-count",
      "blood-sugar-test"
    ],
    interlinks: {
      badge: "Included Services & Local Availability",
      heading: "What's Included & Nearby Availability",
      description: "Checking blood test prices? Explore what is included in this price and verify local availability near you in Garhshankar.",
      items: [
        {
          title: "What's Included in This Price?",
          subtitle: "Blood Test Service Details",
          description: "Understand everything included in our blood testing service — from sterile sample collection to online report delivery",
          href: "/services/blood-tests",
          icon: "FiActivity",
          badge: "Service Details",
          badgeColor: "bg-teal-100 text-teal-800 border-teal-200",
          btnText: "Explore Service Included",
          tracking: "price-interlink-service",
        },
        {
          title: "Available Near You in Garhshankar",
          subtitle: "Location & Home Collection",
          description: "Check our diagnostic lab center, doorstep home sample collection coverage across Garhshankar city and surrounding villages, and operating hours.",
          href: "/locations/blood-test-in-garhshankar",
          icon: "FiMapPin",
          badge: "Garhshankar Location",
          badgeColor: "bg-sky-100 text-sky-800 border-sky-200",
          btnText: "Visit Garhshankar Hub",
          tracking: "price-interlink-location",
        },
        {
          title: "Complete Blood Tests Guide",
          subtitle: "Clinical Diagnostic Guide",
          description: "Read our comprehensive guide covering blood test types, fasting preparation, and normal ranges.",
          href: "/blogs/list-of-blood-tests",
          icon: "FiBookOpen",
          badge: "Health Guide",
          btnText: "Read Blood Test Guide",
        }],
    },
    cta: {
      title: "Book Your Blood Test in Garhshankar Today",
      description: "Affordable pricing, reports within 24 hours, and doorstep home sample collection across Garhshankar.",
      offerPrice: 300,
      actualPrice: 400,
      buttonText: "Book a Test",
      testName: "Blood Test",
      blogUrl: "/blogs/list-of-blood-tests",
      serviceUrl: "/services/blood-tests",
      locationUrl: "/locations/blood-test-in-garhshankar",
      packageUrl: "/packages",
      highlights: ["Home Sample Collection", "Digital Report", "Affordable Rate", "Reports Within 24 Hours"],
    },
    packageComparison: {
      type: "option",
      title: "Single Blood Test vs. Full Body Checkup Package",
      subtitle: "Should you book just an individual blood test or upgrade to a complete health checkup package?",
      featuredPackageSlug: "bhangal-basic-profile-plus",
      optionA: {
        title: "Just Single Blood Test",
        highlights: [
          "Targeted screening for specific blood parameters",
          "Free Doorstep Home Sample Collection",
          "Does not cover complete organ systems (Liver, Kidney, Thyroid, Diabetes)",
        ],
      },
      optionB: {
        badge: "BEST VALUE OVERALL",
        subtitle: "RECOMMENDED OPTION B",
        title: "Bhangal Basic Profile Plus",
        highlights: [
          "Includes Blood Test + 55 Health Parameters",
          "Evaluates Diabetes, Thyroid, Liver, Kidney, Lipid & Blood Count",
          "Free Doorstep Home Sample Collection",
          "Save over 50% compared to booking single tests separately",
        ],
      },
    },
  },
  {
  slug: "ecg-test-price-garhshankar",
  seo: {
    title: "ECG Test Price in Garhshankar | Full Price List",
    description:
      `Check ECG test prices in Garhshankar — in-house 12-lead ECG starting from ₹${ECG_PRICE} at our Garhshankar centre, with reports delivered online.`,
    keywords: [
      "ecg test price garhshankar",
      "ecg cost garhshankar",
      "ecg test price list garhshankar",
      "ecg test price near me garhshankar",
      "cheap ecg test near me garhshankar",
    ],
  },
  homeCollection:false,
  hero: {
    badge: "",
    title: "ECG Test Price in Garhshankar",
    subtitle:
      "Compare pricing on 12-lead ECG testing in Garhshankar with convenient walk-in testing at our centre.",
    image: "/prices/ecg-test.webp",
  },
  priceCard: {
    actualPrice: 300,
    offerPrice: ECG_PRICE,
    offerText: "Starting Price",
    reportTime: "24 hours",
    fasting: "Not Required",
    sampleType: "ECG Recording",
    homeCollection: false,
    labVisit: true,

    includes: {
      title: "Every Booking Includes",
      items: [
        "Digital Report on WhatsApp & Email",
        "No Advance Payment Required",
      ],
    },
  },
  whyGetTest: {
    title: "Why Get an ECG Test in Garhshankar",
    description:
      "Regular ECG testing helps detect heart rhythm issues and blockages early, supporting timely medical decisions for you and your family.",
    reasons: [
      {
        title: "Early Detection of Heart Issues",
        description: "Identifies arrhythmias, heart blockages, and silent heart attacks before symptoms worsen.",
      },
      {
        title: "Monitor Existing Conditions",
        description: "Track heart health for patients with high blood pressure, diabetes, or prior cardiac history.",
      },
      {
        title: "Convenient & Affordable",
        description: "In-house 12-lead ECG testing at our Garhshankar centre and transparent pricing make cardiac screening accessible for local families.",
      },
    ],
  },
  faqs: [
    {
      question: "How much does an ECG test cost in Garhshankar?",
      answer: `ECG testing in Garhshankar starts from ₹${ECG_PRICE} at Bhangal Clinical Laboratories & ECG Center, conducted at our diagnostic centre opposite Civil Hospital.`,
    },
    {
      question: "What is the ECG cost compared to private hospitals?",
      answer: "ECG testing at our centre features transparent pricing, 12-lead recording, and trained technicians.",
    },
    {
      question: "Is home ECG collection available in Garhshankar?",
      answer: "No, ECG testing is conducted exclusively at our diagnostic centre opposite Civil Hospital, Garhshankar, as 12-lead ECG requires proper electrical grounding and a quiet resting environment. Blood tests are available for home sample collection, while ECG requires a centre visit.",
    },
    {
      question: "How fast do I get my ECG report?",
      answer: "ECG reports are delivered digitally on WhatsApp & Email within 24 hours.",
    },
    {
      question: "Does the ECG price vary by test type?",
      answer: "Yes, pricing can vary between a standard resting 12-lead ECG and additional cardiac services like stress ECG (TMT) or Holter monitoring. Contact us for a detailed rate list.",
    },
  ],
  relatedTests:[
    "lipid-profile",
    "total-cholesterol",
    "triglycerides-test",
    "hdl-cholesterol",
    "ldl-cholesterol",
    "vldl-cholesterol",
    "serum-potassium",
    "cpk-mb-test",
    "troponin-t-test",
  ],
  interlinks: {
    badge: "Included Services & Local Availability",
    heading: "What's Included & Nearby Availability",
    description: "Checking ECG test prices? Explore what is included in this price and verify local availability near you in Garhshankar.",
    items: [
      {
        title: "What's Included in This Price?",
        subtitle: "ECG Test Service Details",
        description: "Understand everything included in our ECG testing service — from electrode placement to accurate 12-lead recording and reporting.",
        href: "/services/ecg-test",
        icon: "FiActivity",
        badge: "Service Details",
        badgeColor: "bg-teal-100 text-teal-800 border-teal-200",
        btnText: "Explore Service Included",
        tracking: "price-interlink-service",
      },
      {
        title: "Available Near You in Garhshankar",
        subtitle: "Location & Home Collection",
        description: "Visit our diagnostic center opposite Civil Hospital on Sri Anandpur Sahib Road, Garhshankar with convenient operating hours from 7:30 AM.",
        href: "/locations/ecg-test-in-garhshankar",
        icon: "FiMapPin",
        badge: "Garhshankar Location",
        badgeColor: "bg-sky-100 text-sky-800 border-sky-200",
        btnText: "Visit Garhshankar Hub",
        tracking: "price-interlink-location",
      },
        {
          title: "12-Lead ECG Test Complete Guide",
          subtitle: "Heart Health Guide",
          description: "Learn how a 12-lead resting ECG works, when doctors recommend it, and how to understand your report.",
          href: "/blogs/ecg-test-full-guide",
          icon: "FiBookOpen",
          badge: "Health Guide",
          btnText: "Read ECG Guide",
        }],
  },
  cta: {
    title: "Book Your ECG Test in Garhshankar Today",
    description: "Affordable pricing, reports within 24 hours, and professional in-lab 12-lead ECG testing in Garhshankar.",
    offerPrice: ECG_PRICE,
    actualPrice: 300,
    buttonText: "Book a Test",
    testName: "ECG Test",
    blogUrl: "/blogs/ecg-interpretation-guide",
    serviceUrl: "/services/ecg-test",
    locationUrl: "/locations/ecg-test-in-garhshankar",
    packageUrl: "/packages",
    highlights: ["12-Lead ECG", "Digital Report", "Affordable Rate", "Reports Within 24 Hours"],
  },
  packageComparison: {
    type: "option",
    title: "Single ECG Test vs. Cardiac & Full Body Package",
    subtitle: "Should you book just a 12-Lead ECG or upgrade to a complete health checkup package with cardiac screening?",
    featuredPackageSlug: "bhangal-basic-profile-plus",
    optionA: {
      title: "Just 12-Lead ECG Test",
      highlights: [
        "12-Lead ECG cardiac rhythm recording at our Garhshankar centre",
        "Reports within 24 hours",
        "Does not include blood health, lipid profile, or organ screening",
      ],
    },
    optionB: {
      badge: "BEST VALUE OVERALL",
      subtitle: "RECOMMENDED OPTION B",
      title: "Bhangal Basic Profile Plus",
      highlights: [
        "Comprehensive organ, blood & cholesterol screening",
        "Evaluates Diabetes, Thyroid, Liver, Kidney & Blood Count",
        "Free Doorstep Home Sample Collection",
        "Complete cardiovascular risk prevention",
      ],
    },
  },
},
{
  slug: "cbc-test-price-garhshankar",
  seo: {
    title: "CBC Test Price in Garhshankar | Complete Blood Count Price List",
    description:
      `Check CBC test price in Garhshankar — Complete Blood Count, starting from ₹${getTestPrice("cbc-test")}, with doorstep home sample collection and reports within 24 hours.`,
    keywords: [
      "cbc test price garhshankar",
      "cbc test cost garhshankar",
      "cbc test price list garhshankar",
      "cbc test price near me garhshankar",
      "cheap cbc test near me garhshankar",
      "complete blood count price garhshankar",
    ],
  },
  homeCollection: true,
  hero: {
    badge: "",
    title: "CBC Test Price in Garhshankar",
    subtitle:
      "Compare pricing on Complete Blood Count (CBC) testing in Garhshankar with accurate lab processing and doorstep home sample collection.",
    image: "/prices/cbc-test.webp",
  },
  priceCard: {
    actualPrice: 350,
    offerPrice: getTestPrice("cbc-test"),
    offerText: "Starting Price",
    reportTime: "24 hours",
    fasting: "Not Required",
    sampleType: "Blood Sample",
    homeCollection: true,
    labVisit: true,

    includes: {
      title: "Every Booking Includes",
      items: [
        "Digital Report on WhatsApp & Email",
        "No Advance Payment Required",
  
      ],
    },
  },
  whyGetTest: {
    title: "Why Get a CBC Test in Garhshankar",
    description:
      "Regular CBC testing helps detect anemia, infection, and blood disorders early, supporting timely medical decisions for you and your family.",
    reasons: [
      {
        title: "Early Detection of Blood Disorders",
        description: "Identifies anemia, low platelet count, and infection markers before symptoms worsen.",
      },
      {
        title: "Monitor Existing Conditions",
        description: "Track blood health for patients with chronic illness, pregnancy, or ongoing treatment.",
      },
      {
        title: "Convenient & Affordable",
        description: "Home sample collection and transparent CBC test pricing make routine screening accessible for every family.",
      },
    ],
  },
  faqs: [
    {
      question: "How much does a CBC test cost in Garhshankar?",
      answer: `CBC testing in Garhshankar starts from ₹${getTestPrice("cbc-test")} at Bhangal Clinical Laboratories & ECG Center, with home sample collection available at no extra charge.`,
    },
    {
      question: "What is the CBC test cost compared to private hospitals?",
      answer: `CBC testing starts at ₹${getTestPrice("cbc-test")} with free home sample collection across Garhshankar, partner laboratory processing, and online reports.`,
    },
    {
      question: "Is home sample collection available for CBC test in Garhshankar?",
      answer: "Yes, our trained technicians provide doorstep CBC sample collection across Garhshankar and nearby villages.",
    },
    {
      question: "How fast do I get my CBC test report?",
      answer: "CBC test reports are delivered digitally on WhatsApp & Email within 24 hours of sample collection.",
    },
    {
      question: "Does the CBC test price vary by package?",
      answer: "Yes, pricing can vary if CBC is booked standalone versus as part of a full body checkup or health package. Contact us for a detailed rate list.",
    },
    {
      question: "Is fasting required before a CBC test?",
      answer: "No, fasting is not required for a CBC test. You can eat and drink normally before your sample is collected.",
    },
  ],
 relatedTests :[
  "platelet-count",
  "absolute-eosinophil-count",
  "esr-test",
  "peripheral-blood-film",
  "bleeding-time-clotting-time",
  "blood-group-test",
  "dengue-test",
  "mp-antigen-test",
],
  interlinks: {
    badge: "Included Services & Local Availability",
    heading: "What's Included & Nearby Availability",
    description: "Checking CBC test prices? Explore what is included in this price and verify local availability near you in Garhshankar.",
    items: [
      {
        title: "What's Included in This Price?",
        subtitle: "CBC Test Service Details",
        description: "Understand everything included in our CBC testing service — from sample collection to accurate blood count analysis and reporting.",
        href: "/tests/cbc-test",
        icon: "FiActivity",
        badge: "Service Details",
        badgeColor: "bg-teal-100 text-teal-800 border-teal-200",
        btnText: "Explore Service Included",
        tracking: "price-interlink-service",
      },
      {
        title: "Available Near You in Garhshankar",
        subtitle: "Location & Home Collection",
        description: "Check our diagnostic center, doorstep home sample collection coverage across Garhshankar city and surrounding villages, and operating hours.",
        href: "/locations/cbc-test-in-garhshankar",
        icon: "FiMapPin",
        badge: "Garhshankar Location",
        badgeColor: "bg-sky-100 text-sky-800 border-sky-200",
        btnText: "Visit Garhshankar Hub",
        tracking: "price-interlink-location",
      },
        {
          title: "Complete Blood Count (CBC) Guide",
          subtitle: "Haematology Guide",
          description: "Understand hemoglobin, WBC, RBC, and platelet count normal values and what abnormal levels mean.",
          href: "/blogs/cbc-test-full-guide",
          icon: "FiBookOpen",
          badge: "Health Guide",
          btnText: "Read CBC Guide",
        }],
  },
  cta: {
    title: "Book Your CBC Test in Garhshankar Today",
    description: "Affordable pricing, reports within 24 hours, and doorstep home sample collection across Garhshankar.",
    offerPrice: getTestPrice("cbc-test"),
    actualPrice: 350,
    buttonText: "Book a Test",
    testName: "CBC Test",
    blogUrl: "/blogs/cbc-test-full-guide",
    serviceUrl: "/tests/cbc-test",
    locationUrl: "/locations/cbc-test-in-garhshankar",
    packageUrl: "/packages",
    highlights: ["Home Sample Collection", "Digital Report", "Affordable Rate", "Reports Within 24 Hours"],
  },
  packageComparison: {
    type: "option",
    title: "Single CBC Test vs. Full Body Package",
    subtitle: "Should you book just the Complete Blood Count (CBC) or upgrade to a complete health checkup panel?",
    featuredPackageSlug: "bhangal-basic-profile-plus",
    optionA: {
      title: "Just Complete Blood Count (CBC)",
      highlights: [
        "Detailed 24-parameter blood count screening",
        "Free Doorstep Home Sample Collection",
        "Does not cover organ functions (Liver, Kidney, Thyroid, Diabetes)",
      ],
    },
    optionB: {
      badge: "BEST VALUE OVERALL",
      subtitle: "RECOMMENDED OPTION B",
      title: "Bhangal Basic Profile Plus",
      highlights: [
        "Includes Complete CBC + 55 Total Diagnostic Parameters",
        "Comprehensive Liver, Kidney, Thyroid, Diabetes & Lipid screening",
        "Free Doorstep Home Sample Collection",
        "Save over 50% compared to booking individual tests",
      ],
    },
  },
},
 {
  slug: "blood-sugar-hba1c-test-price-garhshankar",
 
  seo: {
    title: "Blood Sugar & HbA1c Test Price in Garhshankar | Full Price List",
    description:
      `Check Blood Sugar and HbA1c test prices in Garhshankar — starting from ₹${getTestPrice("blood-sugar-test")}, with doorstep home sample collection and reports within 24 hours.`,
    keywords: [
      "blood sugar test price garhshankar",
      "hba1c test price garhshankar",
      "sugar test cost garhshankar",
      "diabetes test price garhshankar",
      "sugar test price near me garhshankar",
      "hba1c test price",
    ],
  },
 
  homeCollection: true,
 
  hero: {
  
    title: "Blood Sugar & HbA1c Test Price in Garhshankar",
    subtitle:
      "Compare prices on Fasting Sugar, Random Sugar, and HbA1c testing in Garhshankar with accurate lab processing and doorstep home sample collection.",
    image: "/prices/blood-sugar-hba1c-test.webp",
  },
 
  priceCard: {
    actualPrice: 99,
    offerPrice: getTestPrice("blood-sugar-test"),
    offerText: "Blood Sugar Starting Price",
    reportTime: "24 hours",
    fasting: "Required for Fasting Sugar Only",
    sampleType: "Blood Sample",
    homeCollection: true,
    labVisit: true,
 
    includes: {
      title: "Every Booking Includes",
      items: [
        "Free Doorstep Home Sample Collection",
        "Digital Report on WhatsApp & Email",
        "No Advance Payment Required",
      ],
    },
  },
 
  whyGetTest: {
    title: "Why Get a Blood Sugar or HbA1c Test in Garhshankar",
    description:
      "Regular blood sugar and HbA1c testing helps detect diabetes early and supports timely medical decisions for you and your family.",
    reasons: [
      {
        title: "Early Detection of Diabetes",
        description:
          "Identifies prediabetes and diabetes before symptoms worsen or complications develop.",
      },
      {
        title: "Track Long-Term Control",
        description:
          "HbA1c shows your 3-month average, helping doctors monitor treatment effectiveness over time.",
      },
      {
        title: "Convenient & Affordable",
        description:
          "Home sample collection and transparent pricing make diabetes screening accessible for every family.",
      },
    ],
  },
 
  faqs: [
    {
      question: "How much does a blood sugar test cost in Garhshankar?",
      answer:
        "Blood sugar testing in Garhshankar starts from ₹30 at Bhangal Clinical Laboratories & ECG Center, with home sample collection available at no extra charge.",
    },
    // {
    //   question: "How much does an HbA1c test cost?",
    //   answer:
    //     "HbA1c testing is priced separately from a single-day sugar test due to specialized processing, typically starting from ₹399. Contact us for the current exact rate.",
    // },
    {
      question: "Is home sample collection available for sugar tests in Garhshankar?",
      answer:
        "Yes, our trained phlebotomists provide doorstep sample collection for Blood Sugar and HbA1c testing across Garhshankar and nearby villages.",
    },
    {
      question: "Which is cheaper — sugar test or HbA1c?",
      answer:
        "A standalone Fasting or Random Blood Sugar test is generally cheaper than HbA1c, since HbA1c requires more specialized lab processing to measure the 3-month average.",
    },
    {
      question: "How fast do I get my report?",
      answer:
        "Both Blood Sugar and HbA1c reports are delivered digitally on WhatsApp & Email within 24 hours of sample collection.",
    },
    {
      question: "Does the price vary if I book both tests together?",
      answer:
        "Yes, booking Blood Sugar and HbA1c together, or as part of a diabetic health package, is usually more cost-effective than booking them separately. Contact us for a bundled rate.",
    },
  ],
 
  relatedTests: [
  "cbc-test",
  "platelet-count",
  "absolute-eosinophil-count",
  "esr-test",
  "peripheral-blood-film",
  "bleeding-time-clotting-time",
  "blood-sugar-test",
  "glucose-tolerance-test",
  "glucose-challenge-test"
],
 
  interlinks: {
    badge: "Included Services & Local Availability",
    heading: "What's Included & Nearby Availability",
    description:
      "Checking Blood Sugar or HbA1c prices? Explore what is included in this price and verify local availability near you in Garhshankar.",
    items: [
      {
        title: "What's Included in This Price?",
        subtitle: "Blood Sugar & HbA1c Service Details",
        description:
          "Understand everything included in our testing service — from sample collection to lab analysis and reporting.",
        href: "/tests/blood-sugar-test",
        icon: "FiActivity",
        badge: "Service Details",
        badgeColor: "bg-teal-100 text-teal-800 border-teal-200",
        btnText: "Explore Service Included",
        tracking: "price-interlink-service",
      },
      {
        title: "Available Near You in Garhshankar",
        subtitle: "Location & Home Collection",
        description:
          "Check our diagnostic center, doorstep home sample collection coverage across Garhshankar city and surrounding villages, and operating hours.",
        href: "/locations/blood-sugar-hba1c-test-in-garhshankar",
        icon: "FiMapPin",
        badge: "Garhshankar Location",
        badgeColor: "bg-sky-100 text-sky-800 border-sky-200",
        btnText: "Visit Garhshankar Hub",
        tracking: "price-interlink-location",
      },
        {
          title: "Blood Sugar & HbA1c Test Guide",
          subtitle: "Diabetes Management Guide",
          description: "Understand the key differences between fasting blood glucose and 3-month HbA1c for diabetes diagnosis.",
          href: "/blogs/blood-sugar-hba1c-test-full-guide",
          icon: "FiBookOpen",
          badge: "Health Guide",
          btnText: "Read Diabetes Guide",
        }],
  },
 
  cta: {
    title: "Book Your Blood Sugar or HbA1c Test in Garhshankar Today",
    description:
      "Affordable pricing, reports within 24 hours, and doorstep home sample collection across Garhshankar.",
    actualPrice: 99,
    offerPrice: getTestPrice("blood-sugar-test"),
    buttonText: "Book a Test",
    testName: "Blood Sugar & HbA1c Test",
    blogUrl: "/blogs/blood-sugar-hba1c-test-full-guide",
    serviceUrl: "/services/blood-tests",
    locationUrl: "/locations/blood-sugar-hba1c-test-in-garhshankar",
    packageUrl: "/packages",
    highlights: [
      "Home Sample Collection",
      "Digital Report",
      "Affordable Rate",
      "Reports Within 24 Hours",
    ],
  },
  packageComparison: {
    type: "option",
    title: "Blood Sugar Test vs. Diabetic & Full Body Package",
    subtitle: "Should you book just a Blood Sugar or HbA1c test or upgrade to a comprehensive diabetic health panel?",
    featuredPackageSlug: "bhangal-diabetic-profile",
    optionA: {
      title: "Just Blood Sugar / HbA1c",
      highlights: [
        "Targeted blood sugar & HbA1c glucose screening",
        "Free Doorstep Home Sample Collection",
        "Does not cover cholesterol, kidney, or liver complications",
      ],
    },
    optionB: {
      badge: "BEST VALUE FOR DIABETICS",
      subtitle: "RECOMMENDED OPTION B",
      title: "Bhangal Diabetic Profile",
      highlights: [
        "Includes HbA1c + 67 Total Diagnostic Parameters",
        "Complete Kidney, Liver, Lipid Profile & Blood Count evaluation",
        "Free Doorstep Home Sample Collection",
        "Comprehensive screening for diabetic organ health",
      ],
    },
  },
},
{
  slug: "full-body-checkup-price-garhshankar",
  seo: {
    title: "Full Body Checkup Price in Garhshankar | Health Packages",
    // 53 chars



    description:
      "Compare full body checkup package prices in Garhshankar — from basic to advance panels, with home sample collection and reports within 24 hours.",
    // 141 chars
    keywords: [
      "full body checkup price garhshankar",
      "full body checkup cost garhshankar",
      "full body checkup package garhshankar",
      "master health checkup price garhshankar",
      "cheap full body checkup near me garhshankar",
    ],
  },
  homeCollection: true,
  hero: {
    title: "Full Body Checkup Price in Garhshankar",
    subtitle:
      "Compare full body checkup packages in Garhshankar — from basic to advance panels — with home sample collection and reports within 24 hours.",
    image: "/prices/full-body-checkup.webp",
  },
  priceCard: {
    actualPrice: 3200,
    offerPrice: 2499,
    offerText: "Advance Package Starting Price",
    reportTime: "24 hours",
    fasting: "10-12 Hours Required",
    sampleType: "Blood & Urine",
    homeCollection: true,
    labVisit: true,
    includes: {
      title: "Every Booking Includes",
      items: [
        "Free Doorstep Home Sample Collection",
        "Digital Report on WhatsApp & Email",
        "No Advance Payment Required",
      ],
    },
  },
  packageComparison: {
    type: "table",
    title: "Compare Our Full Body Checkup Packages",
    subtitle: "Compare all diagnostic checkup packages available in Garhshankar to find the right panel for your health needs.",
    headers: ["Package", "Price", "Tests Included", "Fasting"],
    rows: [
      ["BCL MED Health Pro", "₹800", "5", "10-12 Hrs"],
      ["BCL LFS Diamed Scan", "₹1800", "7", "10-12 Hrs"],
      ["Bhangal Basic Profile", "₹1299", "45", "10-12 Hrs"],
      ["Bhangal Basic Profile Plus", "₹1499", "55", "10-12 Hrs"],
      ["Bhangal Diabetic Profile", "₹1499", "67", "10-12 Hrs"],
      ["Bhangal Ayush Profile 3", "₹1499", "60", "10-12 Hrs"],
      ["Bhangal Advance Full Body Checkup", "₹2499", "70", "10-12 Hrs"],
      ["BCL 4.0 Female Package", "₹2999", "16", "10-12 Hrs"],
      ["Bhangal Senior Citizen Profile", "₹2999", "80", "10-12 Hrs"],
      ["Bhangal Master Health Screen", "₹3500", "79", "10-12 Hrs"],
    ],
  },
  whyGetTest: {
    title: "Why Get a Full Body Checkup in Garhshankar",
    description:
      "A full body checkup helps catch lifestyle disorders and nutritional deficiencies early, supporting timely medical decisions for you and your family.",
    reasons: [
      {
        title: "Screens Multiple Organ Systems at Once",
        description: "Covers diabetes, blood health, liver, kidney, thyroid, and vitamin levels in a single visit.",
      },
      {
        title: "Catches Silent Conditions Early",
        description: "Many risk factors like high cholesterol or thyroid imbalance show no symptoms until later stages.",
      },
      {
        title: "Convenient & Affordable",
        description: "Home sample collection and transparent pricing make annual screening accessible for every family.",
      },
    ],
  },
  faqs: [
    {
      question: "How much does a full body checkup cost in Garhshankar?",
      answer:
        "Our full body checkup packages range from ₹800 to ₹3500 depending on scope. The Advance Full Body Checkup, covering 70 parameters, is priced at ₹2499 (down from ₹3200).",
    },
    {
      question: "What is the cheapest full body checkup available?",
      answer:
        "The BCL MED Health Pro Package, covering 5 core tests (CBC, sugar, liver, kidney, lipid profile), is our most affordable option at ₹800.",
    },
    {
      question: "What is included in the full body checkup price?",
      answer:
        "The price includes all listed lab tests, home sample collection, and a digital report delivered on WhatsApp and Email within 24 hours.",
    },
    {
      question: "Is home sample collection available for full body checkups in Garhshankar?",
      answer:
        "Yes, our trained phlebotomists provide doorstep sample collection for full body checkup packages across Garhshankar and nearby villages.",
    },
    {
      question: "Which full body checkup package is the best value?",
      answer:
        "It depends on your needs — the Advance Full Body Checkup offers the most tests per rupee for comprehensive annual screening at ₹2499. If you only need core screening, the Bhangal Basic Profile at ₹1299 covers CBC, sugar, lipid, liver, kidney, and thyroid.",
    },
    {
      question: "Do I need to fast before a full body checkup?",
      answer:
        "Yes, a fasting period of 10-12 hours is recommended for all our full body checkup packages since they include fasting glucose and lipid profile.",
    },
  ],
  relatedTests: ["cbc-test", "blood-sugar-test", "lipid-profile", "kidney-function-test"],
  interlinks: {
    badge: "Included Services & Local Availability",
    heading: "What's Included & Nearby Availability",
    description:
      "Checking full body checkup prices? Explore what's included and verify local availability near you in Garhshankar.",
    items: [
      {
        title: "What's Included in This Package?",
        subtitle: "Full Body Checkup Details",
        description: "See the complete test breakdown, preparation guidelines, and reporting process.",
        href: "/packages/bhangal-advance-full-body-checkup",
        icon: "FiActivity",
        badge: "Package Details",
        badgeColor: "bg-teal-100 text-teal-800 border-teal-200",
        btnText: "View Full Package",
        tracking: "price-interlink-service",
      },
      {
        title: "Available Near You in Garhshankar",
        subtitle: "Location & Home Collection",
        description: "Check our diagnostic centre, home collection coverage, and operating hours in Garhshankar.",
        href: "/locations/full-body-checkup-in-garhshankar",
        icon: "FiMapPin",
        badge: "Garhshankar Location",
        badgeColor: "bg-sky-100 text-sky-800 border-sky-200",
        btnText: "Visit Garhshankar Hub",
        tracking: "price-interlink-location",
      },
        {
          title: "Full Body Health Checkup Guide",
          subtitle: "Preventive Healthcare Guide",
          description: "Explore why annual full body health screenings are essential, what tests are included, and preparation tips.",
          href: "/blogs/full-body-checkup-full-guide",
          icon: "FiBookOpen",
          badge: "Health Guide",
          btnText: "Read Checkup Guide",
        }],
  },
  cta: {
    title: "Book Your Full Body Checkup in Garhshankar Today",
    description: "Affordable pricing, reports within 24 hours, and doorstep home sample collection across Garhshankar.",
    offerPrice: 2499,
    actualPrice: 3200,
    buttonText: "Book a Test",
    testName: "Full Body Checkup",
    blogUrl: "/blogs/full-body-checkup-full-guide",
    serviceUrl: "/packages/bhangal-advance-full-body-checkup",
    locationUrl: "/locations/full-body-checkup-in-garhshankar",
    packageUrl: "/packages",
    highlights: ["Home Sample Collection", "Digital Report", "Affordable Rate", "Reports Within 24 Hours"],
  },
},
{
  slug: "widal-test-price-garhshankar",
 seo: {
  title: `Widal Test Price in Garhshankar – ₹${getTestPrice("widal-test")} | Reports Within 24 Hours`,
  description:
    `Widal test cost in Garhshankar: ₹${getTestPrice("widal-test")} at Bhangal Lab. Home sample collection, no fasting, digital report on WhatsApp. Call or book now.`,
  keywords: [
    "widal test price garhshankar",
    "widal test cost garhshankar",
    "widal test price list garhshankar",
    "typhoid test price garhshankar",
    "widal test near me garhshankar",
  ],
},
  homeCollection: true,
hero: {
  badge: "Home Sample Collection Available",
  title: `Widal Test Price & Cost in Garhshankar (Starting ₹${getTestPrice("widal-test")})`,
  subtitle:
    "Typhoid (Widal) test at Bhangal Lab, Garhshankar: no fasting, free home sample collection and a digital report on WhatsApp.",
  image: "/prices/widal-test.webp",
},
overview: {
  title: "Widal Test Cost in Garhshankar: What You Pay",
  paragraphs: [
    `The Widal test price in Garhshankar starts from ₹${getTestPrice("widal-test")} at Bhangal Lab, Opposite Civil Hospital, Sri Anandpur Sahib Road. The rate includes sample collection, testing and a digital report, with home collection available across Garhshankar and nearby villages.`,
    "Widal is a blood test that checks for antibodies against Salmonella Typhi and Paratyphi, the bacteria that cause typhoid. It is most useful after the first week of fever, and your doctor may ask for a repeat test to see whether the titre is rising. If you want to understand your result, read our Widal test normal range and result guide.",
  ],
  linkText: "Widal test normal range and result guide",
  linkHref: "/tests/widal-test",
},

priceList: {
  title: "Fever & Typhoid Test Price List in Garhshankar",
  description: "Rates for the tests doctors commonly advise together for fever.",
  rows: [
    { test: "Widal Test", price: getTestPrice("widal-test"), note: "Typhoid antibody titres" },
    { test: "Typhidot Test (IgM/IgG)", price: getTestPrice("typhidot-test"), note: "More specific for current infection" },
    { test: "Complete Blood Count (CBC)", price: getTestPrice("cbc-test"), note: "Infection and platelet check" },
    { test: "Bhangal Fever Maxi Profile", price: 1500, note: "Widal + CBC + Dengue + Malaria" },
  ],
},
  priceCard: {
    actualPrice: 100,
    offerPrice: getTestPrice("widal-test"),
    offerText: "Starting Price",
    reportTime: "24 hours",
    fasting: "Not Required",
    sampleType: "Blood Sample",
    homeCollection: true,
    labVisit: true,
    includes: {
      title: "Every Booking Includes",
      items: [
        "Digital Report on WhatsApp & Email",
        "No Advance Payment Required",
      ],
    },
  },
  whyGetTest: {
    title: "Why Get a Widal Test in Garhshankar",
    description:
      "Regular Widal testing helps detect typhoid fever early, supporting timely treatment and preventing complications.",
    reasons: [
      {
        title: "Early Typhoid Detection",
        description: "Identifies typhoid fever before it progresses to more severe complications.",
      },
      {
        title: "Confirm Persistent Fever Cause",
        description: "Helps distinguish typhoid from other causes of prolonged fever.",
      },
      {
        title: "Convenient & Affordable",
        description: "Home sample collection and transparent pricing make typhoid screening accessible for every family.",
      },
    ],
  },
  faqs: [
    {
      question: "How much does a Widal test cost in Garhshankar?",
      answer: `Widal testing in Garhshankar starts from ₹${getTestPrice("widal-test")} at Bhangal Clinical Laboratories & ECG Center, with home sample collection available at no extra charge.`,
    },
    {
      question: "Is home sample collection available for Widal test in Garhshankar?",
      answer: "Yes, our trained technicians provide doorstep Widal sample collection across Garhshankar and nearby villages.",
    },
    {
      question: "How fast do I get my Widal test report?",
      answer: "Widal test reports are delivered digitally on WhatsApp & Email within 24 hours.",
    },
    {
      question: "Is fasting required before a Widal test?",
      answer: "No, fasting is not required for a Widal test. You can eat and drink normally before your sample is collected.",
    },
    {
  question: "Does the Widal test price vary by package?",
  answer:
    `The standalone Widal test costs ₹${getTestPrice("widal-test")}. If booked inside the Bhangal Fever Maxi Profile (Widal + CBC + Dengue + Malaria), the package rate applies instead. Call or WhatsApp us to confirm the right option for your symptoms.`,
},
{
  question: "Which is better, Widal or Typhidot, and what does each cost?",
  answer:
    `Widal (₹${getTestPrice("widal-test")}) is the more affordable screening test. Typhidot (₹${getTestPrice("typhidot-test")}) checks IgM and IgG antibodies and is generally more specific for a current infection. Your doctor will advise which one suits your symptoms and how many days you have had fever.`,
},
  ],
  relatedTests: ["typhidot-test", "cbc-test", "esr-test", "crp-quantitative-test", "vdrl-test"],
  interlinks: {
    badge: "Included Services & Local Availability",
    heading: "What's Included & Nearby Availability",
    description: "Checking Widal test prices? Explore what is included in this price and verify local availability near you in Garhshankar.",
    items: [
      {
        title: "What's Included in This Price?",
        subtitle: "Widal Test Service Details",
        description: "Understand everything included in our Widal testing service — from sample collection to accurate antibody titre analysis and reporting.",
        href: "/tests/widal-test",
        icon: "FiActivity",
        badge: "Service Details",
        badgeColor: "bg-teal-100 text-teal-800 border-teal-200",
        btnText: "Explore Service Included",
        tracking: "price-interlink-service",
      },
      {
        title: "Available Near You in Garhshankar",
        subtitle: "Location & Home Collection",
        description: "Check our diagnostic center, doorstep home sample collection coverage across Garhshankar city and surrounding villages, and operating hours.",
        href: "/locations/widal-test-in-garhshankar",
        icon: "FiMapPin",
        badge: "Garhshankar Location",
        badgeColor: "bg-sky-100 text-sky-800 border-sky-200",
        btnText: "Visit Garhshankar Hub",
        tracking: "price-interlink-location",
      },
        {
          title: "Widal Test for Typhoid Fever Guide",
          subtitle: "Infectious Disease Guide",
          description: "Understand how the Widal agglutination test works for detecting Salmonella infection and accurate timing.",
          href: "/blogs/widal-test-full-guide",
          icon: "FiBookOpen",
          badge: "Health Guide",
          btnText: "Read Widal Guide",
        },
        {
          title: "Typhoid test price",
          subtitle: "Typhoid Fever Screening",
          description: "Compare standalone typhoid screening rates and fever panel packages in Garhshankar.",
          href: "/prices/typhoid-test-price-garhshankar",
          icon: "FiTag",
          badge: "Compare Pricing",
          badgeColor: "bg-amber-100 text-amber-800 border-amber-200",
          btnText: "Typhoid test price",
          tracking: "price-interlink-typhoid-price",
        }],
  },
  cta: {
    title: "Book Your Widal Test in Garhshankar Today",
    description: "Affordable pricing, reports within 24 hours, and doorstep home sample collection across Garhshankar.",
    offerPrice: getTestPrice("widal-test"),
    actualPrice: 100,
    buttonText: "Book a Test",
      phone: "+918968038602",
    testName: "Widal Test",
    blogUrl: "/blogs/widal-test-full-guide",
    serviceUrl: "/tests/widal-test",
    locationUrl: "/locations/widal-test-in-garhshankar",
    packageUrl: "/packages",
    highlights: ["Home Sample Collection", "Digital Report", "Affordable Rate", "Reports Within 24 Hours"],
  },
  packageComparison: {
    type: "option",
    title: "Single Widal Test vs. Fever Panel Package",
    subtitle: "Should you book just the Widal test or upgrade to a complete fever screening panel?",
    featuredPackageSlug: "bhangal-fever-maxi-profile",
    optionA: {
      title: "Just Widal Test",
      highlights: [
        "Targeted typhoid antibody screening",
        "Free Doorstep Home Sample Collection",
        "Does not cover dengue, malaria, or CBC infection markers",
      ],
    },
    optionB: {
      badge: "BEST VALUE FOR FEVER",
      subtitle: "RECOMMENDED OPTION B",
      title: "Bhangal Fever Maxi Profile",
      highlights: [
        "Includes Widal + CBC + Dengue + Malaria screening",
        "Comprehensive fever cause evaluation in one panel",
        "Free Doorstep Home Sample Collection",
        "Save compared to booking individual fever tests separately",
      ],
    },
  },
},
{
  slug: "typhoid-test-price-garhshankar",
  seo: {
    title: "Typhoid Test Price in Garhshankar | Blood Test Cost",
    description:
      `Check typhoid test (Widal) price in Garhshankar — starting from ₹${getTestPrice("widal-test")}, with doorstep home sample collection and reports within 24 hours.`,
    keywords: [
      "typhoid test price garhshankar",
      "typhoid test cost garhshankar",
      "typhoid test price list garhshankar",
      "typhoid test near me garhshankar",
      "typhoid blood test price garhshankar",
      "typhoid test price near me",
    ],
  },
  homeCollection: true,
  hero: {
    badge: "",
    title: "Typhoid Test Price in Garhshankar",
    subtitle:
      "Compare pricing on typhoid fever screening (Widal Test) in Garhshankar with accurate lab processing and doorstep home sample collection.",
    image: "/prices/typhoid-test.webp",
  },
  priceCard: {
    actualPrice: 100,
    offerPrice: getTestPrice("widal-test"),
    offerText: "Starting Price (Widal Test)",
    reportTime: "24 hours",
    fasting: "Not Required",
    sampleType: "Blood Sample",
    homeCollection: true,
    labVisit: true,
    includes: {
      title: "Every Booking Includes",
      items: [
        "Digital Report on WhatsApp & Email",
        "No Advance Payment Required",
      ],
    },
  },
  whyGetTest: {
    title: "Why Get a Typhoid Test in Garhshankar",
    description:
      "Regular typhoid screening helps detect the infection early, supporting timely treatment and preventing complications.",
    reasons: [
      {
        title: "Early Typhoid Detection",
        description: "Identifies typhoid fever before it progresses to more severe complications.",
      },
      {
        title: "Confirm Persistent Fever Cause",
        description: "Helps distinguish typhoid from other causes of prolonged fever.",
      },
      {
        title: "Convenient & Affordable",
        description: "Home sample collection and transparent pricing make typhoid screening accessible for every family.",
      },
    ],
  },
  faqs: [
    {
      question: "How much does a typhoid test cost in Garhshankar?",
      answer: `Typhoid screening via the Widal Test starts from ₹${getTestPrice("widal-test")} when booked through our centre, with free home sample collection across Garhshankar and partner laboratory processing.`,
    },
    {
      question: "Which test is used to diagnose typhoid?",
      answer: "Widal testing for typhoid checks antibody titres against Salmonella Typhi and Paratyphi. Samples are collected at our Garhshankar centre or at your home and processed by a partner laboratory.",
    },
    {
      question: "Is home sample collection available for typhoid test in Garhshankar?",
      answer: "Yes, our trained technicians provide doorstep sample collection for typhoid (Widal) testing across Garhshankar and nearby villages.",
    },
    {
      question: "How fast do I get my typhoid test report?",
      answer: "Typhoid test (Widal) reports are delivered digitally on WhatsApp & Email within 24 hours.",
    },
    {
      question: "Is fasting required before a typhoid test?",
      answer: "No, fasting is not required for a typhoid (Widal) test. You can eat and drink normally before your sample is collected.",
    },
    {
      question: "Does the typhoid test price vary by package?",
      answer: "Yes, pricing can vary if the typhoid test is booked standalone versus as part of a fever profile package alongside CBC and dengue screening. Contact us for a detailed rate list.",
    },
  ],
  relatedTests: ["widal-test", "typhidot-test", "cbc-test", "esr-test", "dengue-test"],
  interlinks: {
    badge: "Included Services & Local Availability",
    heading: "What's Included & Nearby Availability",
    description: "Checking typhoid test prices? Explore what is included in this price and verify local availability near you in Garhshankar.",
    items: [
      {
        title: "What's Included in This Price?",
        subtitle: "Typhoid (Widal) Test Service Details",
        description: "Understand everything included in our typhoid testing service — from sample collection to accurate antibody titre analysis and reporting.",
        href: "/tests/widal-test",
        icon: "FiActivity",
        badge: "Service Details",
        badgeColor: "bg-teal-100 text-teal-800 border-teal-200",
        btnText: "Explore Service Included",
        tracking: "price-interlink-service",
      },
      {
        title: "Available Near You in Garhshankar",
        subtitle: "Location & Home Collection",
        description: "Check our diagnostic center, doorstep home sample collection coverage across Garhshankar city and surrounding villages, and operating hours.",
        href: "/locations/typhoid-test-in-garhshankar",
        icon: "FiMapPin",
        badge: "Garhshankar Location",
        badgeColor: "bg-sky-100 text-sky-800 border-sky-200",
        btnText: "Visit Garhshankar Hub",
        tracking: "price-interlink-location",
      },
        {
          title: "Typhoid Fever Diagnosis & Testing",
          subtitle: "Enteric Fever Guide",
          description: "Learn about symptoms, Typhidot rapid tests, Widal titers, and when to get tested for enteric fever.",
          href: "/blogs/typhoid-test-full-guide",
          icon: "FiBookOpen",
          badge: "Health Guide",
          btnText: "Read Typhoid Guide",
        },
        {
          title: "Widal test price",
          subtitle: "Widal Agglutination Test",
          description: "Check dedicated Widal antibody titre pricing and fever panel packages in Garhshankar.",
          href: "/prices/widal-test-price-garhshankar",
          icon: "FiTag",
          badge: "Compare Pricing",
          badgeColor: "bg-amber-100 text-amber-800 border-amber-200",
          btnText: "Widal test price",
          tracking: "price-interlink-widal-price",
        }],
  },
  cta: {
    title: "Book Your Typhoid Test in Garhshankar Today",
    description: "Affordable pricing, reports within 24 hours, and doorstep home sample collection across Garhshankar.",
    offerPrice: getTestPrice("widal-test"),
    actualPrice: 100,
    buttonText: "Book a Test",
    testName: "Typhoid Test (Widal)",
    blogUrl: "/blogs/typhoid-test-full-guide",
    serviceUrl: "/tests/widal-test",
    locationUrl: "/locations/typhoid-test-in-garhshankar",
    packageUrl: "/packages",
    highlights: ["Home Sample Collection", "Digital Report", "Affordable Rate", "Reports Within 24 Hours"],
  },
  packageComparison: {
    type: "option",
    title: "Single Typhoid Test vs. Fever Panel Package",
    subtitle: "Should you book just the typhoid (Widal) test or upgrade to a complete fever screening panel?",
    featuredPackageSlug: "bhangal-fever-maxi-profile",
    optionA: {
      title: "Just Typhoid Test (Widal)",
      highlights: [
        "Targeted typhoid antibody screening",
        "Free Doorstep Home Sample Collection",
        "Does not cover dengue, malaria, or CBC infection markers",
      ],
    },
    optionB: {
      badge: "BEST VALUE FOR FEVER",
      subtitle: "RECOMMENDED OPTION B",
      title: "Bhangal Fever Maxi Profile",
      highlights: [
        "Includes Widal + CBC + Dengue + Malaria screening",
        "Comprehensive fever cause evaluation in one panel",
        "Free Doorstep Home Sample Collection",
        "Save compared to booking individual fever tests separately",
      ],
    },
  },
},
{
  slug: "dengue-test-price-garhshankar",
  seo: {
    title: "Dengue Test Price in Garhshankar | NS1, IgG IgM",
    // 47 chars
    description:
      `Dengue test price in Garhshankar starts at ₹${getTestPrice("dengue-test")}. See the price list for dengue test, CBC and platelet count, with home sample collection and reports within 24 hours.`,
    // 137 chars
    keywords: [
      "dengue test price garhshankar",
      "dengue test price",
      "dengue blood test price",
      "dengue ns1 test price",
      "dengue igg igm test price",
      "dengue test price list",
      "cbc and dengue test price",
      "dengue test package",
    ],
  },
  homeCollection: true,
  hero: {
    badge: "",
    title: "Dengue Test Price in Garhshankar",
    subtitle:
      "Clear pricing for dengue testing (NS1 antigen, IgM and IgG) in Garhshankar, plus the related tests doctors usually order alongside it.",
    image: "/prices/dengue-test.webp",
  },
  priceCard: {
    actualPrice: 800,
    offerPrice: getTestPrice("dengue-test"),
    offerText: "Dengue Test Price",
    reportTime: "24 hours",
    fasting: "Not Required",
    sampleType: "Blood Sample",
    homeCollection: true,
    labVisit: true,
    includes: {
      title: "Every Booking Includes",
      items: [
        "NS1 Antigen + IgM + IgG Testing",
        "Digital Report on WhatsApp & Email",
        "No Advance Payment Required",
      ],
    },
  },
  whyGetTest: {
    title: "Why Get a Dengue Test in Garhshankar",
    description:
      "A fever that lasts beyond two or three days is worth testing, because dengue can look like an ordinary viral fever at first.",
    reasons: [
      {
        title: "Confirms the Cause of Fever",
        description: "Separates dengue from other fevers such as typhoid, malaria or flu, so treatment is not guesswork.",
      },
      {
        title: "Helps You Catch the Critical Phase",
        description: "Knowing it is dengue means you and your doctor watch platelets and warning signs when they matter most.",
      },
      {
        title: "Rest at Home, Test at Home",
        description: "Home sample collection spares an unwell patient the trip to a crowded hospital.",
      },
    ],
  },
  faqs: [
    {
      question: "How much does a dengue test cost in Garhshankar?",
      answer: `The dengue test at Bhangal Clinical Laboratories & ECG Center is priced at ₹${getTestPrice("dengue-test")}, covering NS1 antigen and IgM and IgG antibodies, with home sample collection available.`,
    },
    {
      question: "What is included in the dengue test price?",
      answer: "The price covers testing for dengue NS1 antigen and IgM and IgG antibodies from a single blood sample, plus a digital report on WhatsApp and email.",
    },
    {
      question: "Do I need a CBC or platelet count with the dengue test?",
      answer: "Doctors commonly order a CBC or platelet count alongside it, since the dengue test confirms infection while platelets show how it is affecting your blood. Both are listed in the price table below.",
    },
    {
      question: "Is the dengue test cheaper in a government hospital?",
      answer: "Government hospitals may offer dengue testing at low or no cost, especially in outbreak season. A private lab like ours adds home collection and faster digital reports.",
    },
    {
      question: "Is home sample collection available for the dengue test?",
      answer: "Yes, our technicians collect samples at home across Garhshankar and nearby villages.",
    },
    {
      question: "How fast do I get my dengue report?",
      answer: "Reports are usually ready within 24 hours and are sent digitally on WhatsApp and email.",
    },
  ],
  relatedTests: [
    "platelet-count",
    "cbc-test",
    "esr-test",
    "mp-antigen-test",
    "widal-test",
    "chikungunya-igm-test",
  ],
  interlinks: {
    badge: "Included Services & Local Availability",
    heading: "What's Included & Nearby Availability",
    description: "Checking dengue test prices? See exactly what the test covers and confirm home collection near you in Garhshankar.",
    items: [
      {
        title: "What Does the Dengue Test Cover?",
        subtitle: "NS1, IgM & IgG Details",
        description: "Learn how the three markers work, which day of fever suits which marker, and how to prepare for the test.",
        href: "/tests/dengue-test",
        icon: "FiActivity",
        badge: "Service Details",
        badgeColor: "bg-teal-100 text-teal-800 border-teal-200",
        btnText: "Explore Dengue Test",
        tracking: "price-interlink-service",
      },
      {
        title: "Available Near You in Garhshankar",
        subtitle: "Location & Home Collection",
        description: "See our Garhshankar lab, the areas where we collect samples at home, and our opening hours.",
        href: "/locations/dengue-test-in-garhshankar",
        icon: "FiMapPin",
        badge: "Garhshankar Location",
        badgeColor: "bg-sky-100 text-sky-800 border-sky-200",
        btnText: "Visit Garhshankar Hub",
        tracking: "price-interlink-location",
      },
        {
          title: "Dengue Fever Test & Platelet Guide",
          subtitle: "Viral Fever Guide",
          description: "Complete guide to NS1 antigen, Dengue IgM/IgG antibodies, and monitoring platelet counts during dengue.",
          href: "/blogs/dengue-test-full-guide",
          icon: "FiBookOpen",
          badge: "Health Guide",
          btnText: "Read Dengue Guide",
        }],
  },
  cta: {
    title: "Book Your Dengue Test in Garhshankar Today",
    description: "Transparent pricing, digital reports, and home sample collection across Garhshankar.",
    offerPrice: getTestPrice("dengue-test"),
    actualPrice: 800,
    buttonText: "Book a Test",
    testName: "Dengue Test",
    blogUrl: "/blogs/dengue-test-full-guide",
    serviceUrl: "/tests/dengue-test",
    locationUrl: "/locations/dengue-test-in-garhshankar",
    packageUrl: "/packages",
    highlights: ["Home Sample Collection", "Digital Report", "Clear Pricing", "Reports Within 24 Hours"],
  },
  packageComparison: {
    type: "table",
    title: "Dengue-Related Test Price List",
    subtitle: "Tests commonly ordered with or instead of a dengue test during a fever, with current prices at our Garhshankar lab.",
    headers: ["Test", "Price", "Why It Is Done With Dengue", "Fasting"],
    rows: [
      ["Dengue Test (NS1 + IgM + IgG)", `₹${getTestPrice("dengue-test")}`, "Confirms dengue infection", "Not Required"],
      ["Platelet Count", `₹${getTestPrice("platelet-count")}`, "Tracks the platelet drop during dengue", "Not Required"],
      ["CBC", `₹${getTestPrice("cbc-test")}`, "Platelets, WBC and hematocrit in one report", "Not Required"],
      ["ESR", `₹${getTestPrice("esr-test")}`, "Shows inflammation level", "Not Required"],
      ["MP Antigen (Malaria)", `₹${getTestPrice("mp-antigen-test")}`, "Rules out malaria in the same fever", "Not Required"],
      ["Widal (Typhoid)", `₹${getTestPrice("widal-test")}`, "Rules out typhoid in prolonged fever", "Not Required"],
      ["Chikungunya IgM", `₹${getTestPrice("chikungunya-igm-test")}`, "Similar symptoms to dengue", "Not Required"],
    ],
  },
},
{
  slug: "vitamin-d-test-price-garhshankar",
  seo: {
    title: `Vitamin D Test (D3) Price in Garhshankar | ₹${getTestPrice("vitamin-d-test")}`,
    // 48 chars
    description:
      `Vitamin D3 test price in Garhshankar: ₹${getTestPrice("vitamin-d-test")}. Home sample collection, reports within 24 hours and no fasting needed.`,
    // 120 chars
    keywords: [
      "vitamin d test price garhshankar",
      "vitamin d test price",
      "vitamin d3 test price",
      "vitamin d blood test price",
      "vitamin d test cost",
      "vitamin d test price list",
      "vitamin d test package",
      "vitamin d and b12 test price",
    ],
  },
  homeCollection: true,
  hero: {
    badge: "",
    title: "Vitamin D Test (D3) Price in Garhshankar",
    subtitle:
      "Clear pricing for the vitamin D3 test in Garhshankar, plus the bone-health tests doctors often order with it.",
    image: "/prices/vitamin-d-test.webp",
  },
  priceCard: {
    actualPrice: 1200,
    offerPrice: getTestPrice("vitamin-d-test"),
    offerText: "Vitamin D3 Test Offer Price",
    reportTime: "24 hours",
    fasting: "Not Required",
    sampleType: "Blood Sample",
    homeCollection: true,
    labVisit: true,
    includes: {
      title: "Every Booking Includes",
      items: [
        "Vitamin D3 Blood Test",
        "Digital Report on WhatsApp & Email",
        "No Advance Payment Required",
      ],
    },
  },
  whyGetTest: {
    title: "Why Get a Vitamin D3 Test in Garhshankar",
    description:
      "Tiredness, body aches and hair fall have many causes, and a blood level is the only reliable way to know if vitamin D is one of them.",
    reasons: [
      {
        title: "Symptoms Alone Cannot Tell",
        description: "Low vitamin D, low B12, thyroid problems and anaemia can feel alike. A number removes the guesswork.",
      },
      {
        title: "Treatment Starts From Your Level",
        description: "Doctors choose the supplement plan from your result, so a starting value matters.",
      },
      {
        title: "Track Your Progress",
        description: "A repeat test after a course of treatment shows whether your level has actually improved.",
      },
    ],
  },
  faqs: [
    {
      question: "How much does a vitamin D3 test cost in Garhshankar?",
      answer: `The vitamin D3 test at Bhangal Clinical Laboratories & ECG Center is priced at ₹${getTestPrice("vitamin-d-test")} against an MRP of ₹1200, with home sample collection available.`,
    },
    {
      question: "Why is a vitamin D3 test costlier than a routine blood test?",
      answer: "Vitamin D is measured on a specialised immunoassay analyser with its own reagents, which makes it dearer than routine tests such as blood sugar or CBC.",
    },
    {
      question: "Is the vitamin D test the same as the vitamin D3 test?",
      answer: "Yes. Our vitamin D test is the Vitamin D3 test, so the price on this page covers whichever name your doctor uses.",
    },
    {
      question: "Can I get vitamin D and B12 tested together, and what does it cost?",
      answer: "Yes. Both can be run from the same blood sample. Contact us for the combined rate, or see our Advance Full Body Checkup, which includes both.",
    },
    {
      question: "Is the vitamin D test cheaper in a government hospital?",
      answer: "Availability and price at government facilities vary. A private lab like ours adds home collection and quick digital reports.",
    },
    {
      question: "Is home sample collection available for the vitamin D3 test?",
      answer: "Yes, our technicians collect samples at home across Garhshankar and nearby villages.",
    },
  ],
  relatedTests: [
    "serum-calcium",
    "alkaline-phosphatase-test",
    "cbc-test",
    "kidney-function-test",
    "uric-acid-test",
    "blood-sugar-test",
  ],
  interlinks: {
    badge: "Included Services & Local Availability",
    heading: "What's Included & Nearby Availability",
    description: "Checking vitamin D3 test prices? See what the test covers and confirm home collection near you in Garhshankar.",
    items: [
      {
        title: "What Does the Vitamin D3 Test Cover?",
        subtitle: "Vitamin D3 Test Details",
        description: "Learn what the result means, how to prepare, and how the normal range is read.",
        href: "/tests/vitamin-d-test",
        icon: "FiActivity",
        badge: "Service Details",
        badgeColor: "bg-teal-100 text-teal-800 border-teal-200",
        btnText: "Explore Vitamin D3 Test",
        tracking: "price-interlink-service",
      },
      {
        title: "Available Near You in Garhshankar",
        subtitle: "Location & Home Collection",
        description: "See our Garhshankar lab, the areas where we collect samples at home, and our opening hours.",
        href: "/locations/vitamin-d-test-in-garhshankar",
        icon: "FiMapPin",
        badge: "Garhshankar Location",
        badgeColor: "bg-sky-100 text-sky-800 border-sky-200",
        btnText: "Visit Garhshankar Hub",
        tracking: "price-interlink-location",
      },
    ],
  },
  cta: {
    title: "Book Your Vitamin D3 Test in Garhshankar Today",
    description: "Transparent pricing, digital reports and home sample collection across Garhshankar.",
    offerPrice: getTestPrice("vitamin-d-test"),
    actualPrice: 1200,
    buttonText: "Book a Test",
    testName: "Vitamin D3 Test",
    blogUrl: "/blogs/vitamin-d-deficiency-symptoms-guide",
    serviceUrl: "/tests/vitamin-d-test",
    locationUrl: "/locations/vitamin-d-test-in-garhshankar",
    packageUrl: "/packages",
    highlights: ["Home Sample Collection", "Digital Report", "Clear Pricing", "Reports Within 24 Hours"],
  },
  packageComparison: {
    type: "table",
    title: "Vitamin D3 Test and Related Test Price List",
    subtitle: "Bone-health and fatigue tests commonly ordered with or after a vitamin D3 test, with current prices at our Garhshankar lab.",
    headers: ["Test", "Price", "Why It Is Done With Vitamin D", "Fasting"],
    rows: [
      ["Vitamin D3", `₹${getTestPrice("vitamin-d-test")}`, "Measures your vitamin D level", "Not Required"],
      ["Serum Calcium", `₹${getTestPrice("serum-calcium")}`, "Vitamin D helps absorb calcium", "Not Required"],
      ["Alkaline Phosphatase (ALP)", `₹${getTestPrice("alkaline-phosphatase-test")}`, "Raised in some bone conditions", "Not Required"],
      ["Kidney Function Test", `₹${getTestPrice("kidney-function-test")}`, "Kidneys help activate vitamin D", "Not Required"],
      ["CBC", `₹${getTestPrice("cbc-test")}`, "Checks for anaemia when you feel tired", "Not Required"],
      ["Bhangal Advance Full Body Checkup", "₹2499", "70 tests including Vitamin D and B12", "10-12 Hrs"],
    ],
  },
},
{
  slug: "vitamin-b12-test-price-garhshankar",
  seo: {
    title: `Vitamin B12 Test Price in Garhshankar | ₹${getTestPrice("vitamin-b12-test")}`,
    // 44 chars
    description:
      `Vitamin B12 test price in Garhshankar: ₹${getTestPrice("vitamin-b12-test")}. Combo with Vitamin D3 at ₹${getTestPrice("vitamin-d3-b12-combo")}. Home sample collection and reports within 24 hours.`,
    // 133 chars
    keywords: [
      "vitamin b12 test price garhshankar",
      "vitamin b12 test price",
      "vitamin b12 test cost",
      "b12 test price",
      "vitamin b12 blood test price",
      "vitamin d and b12 test price",
      "vitamin d and b12 test",
      "vitamin b12 test price list",
      "vitamin b12 test package",
    ],
  },
  homeCollection: true,
  hero: {
    badge: "",
    title: "Vitamin B12 Test Price in Garhshankar",
    subtitle:
      "Clear pricing for the vitamin B12 test in Garhshankar, with a Vitamin D3 + B12 combo and the blood tests doctors often order alongside it.",
    image: "/prices/vitamin-b12-test.webp",
  },
  priceCard: {
    actualPrice: 1000,
    offerPrice: getTestPrice("vitamin-b12-test"),
    offerText: "Vitamin B12 Test Offer Price",
    reportTime: "24 hours",
    fasting: "Not Required",
    sampleType: "Blood Sample",
    homeCollection: true,
    labVisit: true,
    includes: {
      title: "Every Booking Includes",
      items: [
        "Vitamin B12 Blood Test",
        "Digital Report on WhatsApp & Email",
        "No Advance Payment Required",
      ],
    },
  },
  whyGetTest: {
    title: "Why Get a Vitamin B12 Test in Garhshankar",
    description:
      "B12 tablets and injections are very widely taken. A blood level tells you whether you actually need them, and how much your doctor should treat.",
    reasons: [
      {
        title: "Know Before You Supplement",
        description: "A starting level shows whether you are low, borderline or already fine, so treatment is not guesswork.",
      },
      {
        title: "Catch Nerve Symptoms Early",
        description: "Tingling, numbness and balance trouble can become lasting if a deficiency continues, so finding the cause early matters.",
      },
      {
        title: "Track Your Treatment",
        description: "A repeat test after a course of tablets or injections shows whether your level has recovered.",
      },
    ],
  },
  faqs: [
    {
      question: "How much does a vitamin B12 test cost in Garhshankar?",
      answer: `The vitamin B12 test at Bhangal Clinical Laboratories & ECG Center is priced at ₹${getTestPrice("vitamin-b12-test")} against an MRP of ₹1000, with home sample collection available.`,
    },
    {
      question: "How much is the Vitamin D3 + B12 combo, and what do I save?",
      answer: `The Vitamin D3 + B12 combo is ₹${getTestPrice("vitamin-d3-b12-combo")}. Booked separately the two tests are ₹${getTestPrice("vitamin-d-test") + getTestPrice("vitamin-b12-test")}, so the combo saves ₹${getTestPrice("vitamin-d-test") + getTestPrice("vitamin-b12-test") - getTestPrice("vitamin-d3-b12-combo")}. Both are run from one blood sample.`,
    },
    {
      question: "Why is a vitamin B12 test costlier than a routine blood test?",
      answer: "B12 is measured on a specialised immunoassay analyser with its own reagents, which makes it dearer than routine tests such as blood sugar or CBC.",
    },
    {
      question: "Is the B12 test included in a routine blood test or CBC?",
      answer: "No. A routine blood test or CBC does not measure B12. It is booked separately, or comes inside larger packages such as our Advance Full Body Checkup.",
    },
    {
      question: "Is the vitamin B12 test cheaper in a government hospital?",
      answer: "Availability and price at government facilities vary. A private lab like ours adds home collection and quick digital reports.",
    },
    {
      question: "Is home sample collection available for the vitamin B12 test?",
      answer: "Yes, our technicians collect samples at home across Garhshankar and nearby villages.",
    },
  ],
  relatedTests: [
    "vitamin-d-test",
    "cbc-test",
    "peripheral-blood-film",
    "blood-sugar-test",
    "liver-function-test",
  ],
  interlinks: {
    badge: "Included Services & Local Availability",
    heading: "What's Included & Nearby Availability",
    description: "Checking vitamin B12 test prices? See what the test covers and confirm home collection near you in Garhshankar.",
    items: [
      {
        title: "What Does the Vitamin B12 Test Cover?",
        subtitle: "Vitamin B12 Test Details",
        description: "Learn what the result means, how to prepare, and how the normal range is read.",
        href: "/tests/vitamin-b12-test",
        icon: "FiActivity",
        badge: "Service Details",
        badgeColor: "bg-teal-100 text-teal-800 border-teal-200",
        btnText: "Explore Vitamin B12 Test",
        tracking: "price-interlink-service",
      },
      {
        title: "Available Near You in Garhshankar",
        subtitle: "Location & Home Collection",
        description: "See our Garhshankar lab, the areas where we collect samples at home, and our opening hours.",
        href: "/locations/vitamin-b12-test-in-garhshankar",
        icon: "FiMapPin",
        badge: "Garhshankar Location",
        badgeColor: "bg-sky-100 text-sky-800 border-sky-200",
        btnText: "Visit Garhshankar Hub",
        tracking: "price-interlink-location",
      },
    ],
  },
  cta: {
    title: "Book Your Vitamin B12 Test in Garhshankar Today",
    description: "Transparent pricing, digital reports and home sample collection across Garhshankar.",
    offerPrice: getTestPrice("vitamin-b12-test"),
    actualPrice: 1000,
    buttonText: "Book a Test",
    testName: "Vitamin B12 Test",
    blogUrl: "/blogs/vitamin-b12-deficiency-symptoms-guide",
    serviceUrl: "/tests/vitamin-b12-test",
    locationUrl: "/locations/vitamin-b12-test-in-garhshankar",
    packageUrl: "/packages",
    highlights: ["Home Sample Collection", "Digital Report", "Clear Pricing", "Reports Within 24 Hours"],
  },
  packageComparison: {
    type: "table",
    title: "Vitamin B12 Test and Related Test Price List",
    subtitle: "The vitamin B12 test, the D3 + B12 combo, and the blood tests commonly ordered alongside it, with current prices at our Garhshankar lab.",
    headers: ["Test", "Price", "Why It Is Done With Vitamin B12", "Fasting"],
    rows: [
      ["Vitamin B12", `₹${getTestPrice("vitamin-b12-test")}`, "Measures your B12 level", "Not Required"],
      ["Vitamin D3 + B12 Combo", `₹${getTestPrice("vitamin-d3-b12-combo")}`, `Both vitamins from one sample; saves ₹${getTestPrice("vitamin-d-test") + getTestPrice("vitamin-b12-test") - getTestPrice("vitamin-d3-b12-combo")}`, "Not Required"],
      ["Vitamin D3", `₹${getTestPrice("vitamin-d-test")}`, "Low D3 and low B12 often occur together", "Not Required"],
      ["CBC", `₹${getTestPrice("cbc-test")}`, "Shows anaemia and red cell size", "Not Required"],
      ["Peripheral Blood Film", `₹${getTestPrice("peripheral-blood-film")}`, "Examines red cell shape when anaemia is suspected", "Not Required"],
      ["Bhangal Advance Full Body Checkup", "₹2499", "70 tests including Vitamin D and B12", "10-12 Hrs"],
    ],
  },
},
{
  slug: "thyroid-test-price-garhshankar",
  seo: {
    title: `Thyroid Test Price in Garhshankar – ₹${getTestPrice("thyroid-profile")} | T3, T4, TSH`,
    // 54 chars
    description:
      `Thyroid Profile (T3, T4, TSH) price in Garhshankar is ₹${getTestPrice("thyroid-profile")} (MRP ₹500). Free home collection in Garhshankar & reports within 24 hours.`,
    // 133 chars
    keywords: [
      "thyroid test price",
      "thyroid test cost",
      "thyroid profile test price",
      "tsh test price",
      "t3 t4 tsh test price",
      "thyroid function test price",
      "thyroid blood test price",
      "thyroid test price list",
      "thyroid test package",
      "thyroid test price garhshankar",
    ],
  },
  homeCollection: true,
  hero: {
    badge: "Transparent Local Pricing",
    title: "Thyroid Test Price in Garhshankar",
    subtitle:
      "Clear pricing for the Thyroid Profile (T3, T4, TSH) in Garhshankar, along with checkup packages that include thyroid testing and commonly paired blood tests.",
    image: "/prices/thyroid-test-price-garhshankar.webp",
  },
  priceCard: {
    actualPrice: 500,
    offerPrice: getTestPrice("thyroid-profile"),
    offerText: "Thyroid Profile Offer Price",
    reportTime: "24 Hours",
    fasting: "Not Required",
    sampleType: "Blood Sample",
    homeCollection: true,
    labVisit: true,
    includes: {
      title: "Every Booking Includes",
      items: [
        "Thyroid Profile (T3, T4, TSH)",
        "Digital Report on WhatsApp & Email",
        "No Advance Payment Required",
      ],
    },
  },
  whyGetTest: {
    title: "Why Book a Thyroid Test in Garhshankar",
    description:
      "Tiredness, weight shifts and hair fall can overlap with anaemia or vitamin shortages, so testing T3, T4 and TSH gives your doctor objective numbers.",
    reasons: [
      {
        title: "All Three Core Markers in One Price",
        description:
          "Instead of a single marker alone, your doctor gets TSH, T3 and T4 together from one blood sample.",
      },
      {
        title: "Transparent Rate With No Hidden Fees",
        description:
          "The offer price covers sample collection at our Garhshankar centre or home pickup across Garhshankar, plus digital report delivery.",
      },
      {
        title: "Easy Upgrade to Full Body Panels",
        description:
          "If your doctor also wants CBC, blood sugar, lipid or vitamin checks, bundled health packages include T3, T4 and TSH.",
      },
    ],
  },
  faqs: [
    {
      question: "What is the thyroid test price in Garhshankar?",
      answer: `The Thyroid Profile (T3, T4, TSH) at ${SITE_CONFIG.name} costs ₹${getTestPrice("thyroid-profile")} (MRP ₹500), with free home sample collection across Garhshankar and reports within 24 hours.`,
    },
    {
      question: "Is TSH included in the thyroid profile price?",
      answer: `Yes. The Thyroid Profile (T3, T4, TSH) at ₹${getTestPrice("thyroid-profile")} includes TSH, T3 and T4 in one test. For any other thyroid test your doctor has advised, please contact us on WhatsApp or phone (${SITE_CONFIG.phoneFormatted}).`,
    },
    {
      question: "Does the price include home sample collection in Garhshankar?",
      answer:
        "Yes. Home sample collection is free across Garhshankar for eligible bookings, with no advance payment required.",
    },
    {
      question: "Which health packages include T3, T4 and TSH, and what do they cost?",
      answer: `You can book Bhangal Basic Profile (₹${getPackagePrice("bhangal-basic-profile")}, 45 parameters), Bhangal Basic Profile Plus (₹${getPackagePrice("bhangal-basic-profile-plus")}, 55 parameters), or Bhangal Advance Full Body Checkup (₹${getPackagePrice("bhangal-advance-full-body-checkup")}, 70 parameters). All three include T3, T4 and TSH and follow a 10-12 Hours fasting rule because of other tests inside them.`,
    },
    {
      question: "Why do thyroid test prices differ between a single profile and a checkup package?",
      answer:
        "A standalone Thyroid Profile covers only the three thyroid hormones without fasting, whereas full-body packages combine 45 to 70 organ, diabetes, blood count and vitamin markers into one discounted bundle.",
    },
  ],
  relatedTests: [
    "thyroid-profile",
    "cbc-test",
    "blood-sugar-test",
    "lipid-profile",
    "vitamin-d-test",
    "vitamin-b12-test",
  ],
  interlinks: {
    badge: "Included Services & Local Availability",
    heading: "What's Included & Nearby Availability",
    description:
      "Review full Thyroid Profile (T3, T4, TSH) details, explore Garhshankar home collection, or read our thyroid symptoms guide.",
    items: [
      {
        title: "What Does the Thyroid Test Cover?",
        subtitle: "Thyroid Profile Details",
        description:
          "Read about T3, T4, TSH, typical adult TSH ranges, no-fasting preparation and timing.",
        href: "/tests/thyroid-profile",
        icon: "FiActivity",
        badge: "Test Guide",
        badgeColor: "bg-teal-100 text-teal-800 border-teal-200",
        btnText: "View Test Details",
        tracking: "price-interlink-service",
      },
      {
        title: "Available Near You in Garhshankar",
        subtitle: "Location & Home Collection",
        description:
          "Check our Garhshankar centre opposite Civil Hospital, home sample pickup areas and opening hours.",
        href: "/locations/thyroid-test-in-garhshankar",
        icon: "FiMapPin",
        badge: "Garhshankar Location",
        badgeColor: "bg-sky-100 text-sky-800 border-sky-200",
        btnText: "Visit Garhshankar Hub",
        tracking: "price-interlink-location",
      },
      {
        title: "Thyroid Symptoms, Causes & Diet Guide",
        subtitle: "Patient Health Guide",
        description:
          "Learn warning signs of underactive and overactive thyroid, TSH range chart and treatment overview.",
        href: "/blogs/thyroid-symptoms-causes-treatment-guide",
        icon: "FiBookOpen",
        badge: "Health Guide",
        badgeColor: "bg-indigo-100 text-indigo-800 border-indigo-200",
        btnText: "Read Full Guide",
        tracking: "price-interlink-blog",
      },
    ],
  },
  cta: {
    title: "Book Your Thyroid Test in Garhshankar Today",
    description:
      "Clear pricing for Thyroid Profile (T3, T4, TSH) with free home sample collection across Garhshankar and reports within 24 hours.",
    offerPrice: getTestPrice("thyroid-profile"),
    actualPrice: 500,
    buttonText: "Book a Test",
    testName: "Thyroid Profile (T3, T4, TSH)",
    blogUrl: "/blogs/thyroid-symptoms-causes-treatment-guide",
    serviceUrl: "/tests/thyroid-profile",
    locationUrl: "/locations/thyroid-test-in-garhshankar",
    packageUrl: "/packages",
    highlights: [
      "T3, T4 & TSH Included",
      "No Fasting Needed",
      "Free Home Collection",
      "Reports Within 24 Hours",
    ],
  },
  packageComparison: {
    type: "table",
    title: "Thyroid Test, Packages & Related Blood Tests Price List",
    subtitle:
      "Current prices at our Garhshankar centre for the Thyroid Profile (T3, T4, TSH), packages that explicitly include it, and related tests doctors often advise.",
    headers: ["Test / Package", "Price", "What It Covers", "Fasting"],
    rows: [
      [
        "Thyroid Profile (T3, T4, TSH)",
        `₹${getTestPrice("thyroid-profile")}`,
        "T3, T4 and TSH hormone screening",
        "Not Required",
      ],
      [
        "Bhangal Basic Profile",
        `₹${getPackagePrice("bhangal-basic-profile")}`,
        "45 parameters including T3, T4, TSH, CBC, glucose, lipid, liver & kidney",
        "10-12 Hours",
      ],
      [
        "Bhangal Basic Profile Plus",
        `₹${getPackagePrice("bhangal-basic-profile-plus")}`,
        "55 parameters including T3, T4, TSH, HbA1c, iron profile & ESR",
        "10-12 Hours",
      ],
      [
        "Bhangal Advance Full Body Checkup",
        `₹${getPackagePrice("bhangal-advance-full-body-checkup")}`,
        "70 parameters including T3, T4, TSH, Vitamin D, B12, HbA1c & organ profiles",
        "10-12 Hours",
      ],
      [
        "Complete Blood Count (CBC)",
        `₹${getTestPrice("cbc-test")}`,
        "Checks anaemia, RBC, WBC & platelets",
        "Not Required",
      ],
      [
        "Lipid Profile",
        `₹${getTestPrice("lipid-profile")}`,
        "Cholesterol and triglycerides often checked with thyroid",
        "Fasting Recommended",
      ],
      [
        "Vitamin D3 Test",
        `₹${getTestPrice("vitamin-d-test")}`,
        "Checks vitamin D alongside fatigue symptoms",
        "Not Required",
      ],
    ],
  },
},
{
  slug: "lipid-profile-test-price-garhshankar",
  seo: {
    title: `Lipid Profile Test Price in Garhshankar – ₹${getTestPrice("lipid-profile")}`,
    // 46 chars
    description:
      `Lipid profile (cholesterol) test price in Garhshankar is ₹${getTestPrice("lipid-profile")}. Free home collection, reports within 24 hours and a price list with checkup packages.`,
    // 148 chars
    keywords: [
      "lipid profile test price",
      "lipid profile test cost",
      "lipid profile blood test price",
      "cholesterol test price",
      "lipid profile test price list",
      "lipid profile test package",
      "lipid profile test price garhshankar",
      "cholesterol test price garhshankar",
      "lipid profile test price punjab",
      "lipid profile test kharcha",
    ],
  },
  homeCollection: true,
  hero: {
    badge: "Transparent Local Pricing",
    title: "Lipid Profile Test Price in Garhshankar",
    subtitle:
      "Clear pricing for the 5-parameter lipid profile (cholesterol test) in Garhshankar, plus the checkup packages that include it and the tests doctors often pair with it.",
    image: "/tests/lipid-profile.webp", // replace with a dedicated /prices image when ready
  },
  priceCard: {
    actualPrice: 600, // REPLACE with the real MRP from the client (or remove the strikethrough)
    offerPrice: getTestPrice("lipid-profile"),
    offerText: "Lipid Profile Offer Price",
    reportTime: "24 hours",
    fasting: "10-12 Hours Required",
    sampleType: "Blood Sample",
    homeCollection: true,
    labVisit: true,
    includes: {
      title: "Every Booking Includes",
      items: [
        "Total Cholesterol, HDL, LDL, VLDL & Triglycerides",
        "Digital Report on WhatsApp & Email",
        "No Advance Payment Required",
      ],
    },
  },
  whyGetTest: {
    title: "Why Get a Lipid Profile Test in Garhshankar",
    description:
      "High cholesterol usually causes no symptoms, so a blood test is the only way to know your numbers before they affect your heart.",
    reasons: [
      {
        title: "A Silent Risk Needs a Number",
        description: "Cholesterol and triglycerides can be high for years without any warning sign, and only a lipid profile shows them.",
      },
      {
        title: "Track Diet and Treatment Changes",
        description: "A repeat test shows whether diet, exercise or medicine prescribed by your doctor is bringing your numbers down.",
      },
      {
        title: "Easy Morning Collection",
        description: "Fasting samples are easiest in the morning, and free home collection spares you the trip while you are hungry.",
      },
    ],
  },
  faqs: [
    {
      question: "How much does a lipid profile test cost in Garhshankar?",
      answer: `The lipid profile (cholesterol test) at ${SITE_CONFIG.name} costs ₹${getTestPrice("lipid-profile")}, with free home sample collection across Garhshankar and reports within 24 hours.`,
    },
    {
      question: "What is included in the lipid profile price?",
      answer: "The price covers total cholesterol, HDL, LDL, VLDL and triglycerides from one blood sample, along with a digital report on WhatsApp and email.",
    },
    {
      question: "Can I book only a cholesterol, triglycerides, HDL or LDL test?",
      answer: `The ₹${getTestPrice("lipid-profile")} price is for the complete lipid profile, which includes all of these values. If your doctor has advised only one of them, please contact us on WhatsApp or phone (${SITE_CONFIG.phoneFormatted}) before booking.`,
    },
    {
      question: "Which health packages include a lipid profile, and what do they cost?",
      answer: `You can choose BCL MED Health Pro (₹${getPackagePrice("bcl-med-health-pro-package")}), Bhangal Basic Profile (₹${getPackagePrice("bhangal-basic-profile")}, 45 parameters), Bhangal Diabetic Profile (₹${getPackagePrice("bhangal-diabetic-profile")}, 67 parameters) or Bhangal Advance Full Body Checkup (₹${getPackagePrice("bhangal-advance-full-body-checkup")}, 70 parameters). All of them include a lipid profile and follow a 10-12 Hours fasting rule.`,
    },
    {
      question: "Does the price include home sample collection?",
      answer: "Yes. Home sample collection is free across Garhshankar and nearby villages, with no advance payment. Please call to confirm a morning slot for your fasting sample.",
    },
    {
      question: "How much will a lipid profile and an ECG cost together?",
      answer: `They are priced separately: the lipid profile is ₹${getTestPrice("lipid-profile")} and the ECG at our centre is ₹${ECG_PRICE}. You can book both for the same visit to our centre opposite Civil Hospital, since the ECG needs no fasting.`,
    },
  ],
  relatedTests: [
    "blood-sugar-test",
    "thyroid-profile",
    "liver-function-test",
    "kidney-function-test",
    "cbc-test",
    "vitamin-d-test",
  ],
  interlinks: {
    badge: "Included Services & Local Availability",
    heading: "What's Included & Nearby Availability",
    description:
      "Review what the lipid profile measures, find us in Garhshankar, read our cholesterol guide or add an ECG.",
    items: [
      {
        title: "What Does the Lipid Profile Cover?",
        subtitle: "Test Details & Fasting Rules",
        description:
          "Read what each value measures, the 10-12 hours fasting rule, normal ranges and report timing.",
        href: "/tests/lipid-profile",
        icon: "FiActivity",
        badge: "Test Guide",
        badgeColor: "bg-teal-100 text-teal-800 border-teal-200",
        btnText: "View Test Details",
        tracking: "price-interlink-service",
      },
      {
        title: "Available Near You in Garhshankar",
        subtitle: "Location & Home Collection",
        description:
          "Check our centre opposite Civil Hospital, home collection areas and opening hours.",
        href: "/locations/lipid-profile-test-in-garhshankar",
        icon: "FiMapPin",
        badge: "Garhshankar Location",
        badgeColor: "bg-sky-100 text-sky-800 border-sky-200",
        btnText: "Visit Garhshankar Hub",
        tracking: "price-interlink-location",
      },
      {
        title: "Normal Cholesterol Level Guide",
        subtitle: "Chart, Symptoms & Diet",
        description:
          "See the cholesterol, HDL, LDL and triglyceride chart, high cholesterol symptoms, causes and diet tips.",
        href: "/blogs/normal-cholesterol-level-symptoms-diet-guide",
        icon: "FiBookOpen",
        badge: "Health Guide",
        badgeColor: "bg-indigo-100 text-indigo-800 border-indigo-200",
        btnText: "Read Full Guide",
        tracking: "price-interlink-blog",
      },
      {
        title: "ECG Test Price in Garhshankar",
        subtitle: "Heart Rhythm Check",
        description:
          "Many people pair a cholesterol test with an ECG. See the ECG price and what the test involves.",
        href: "/prices/ecg-test-price-garhshankar",
        icon: "FiTag",
        badge: "Compare Pricing",
        badgeColor: "bg-amber-100 text-amber-800 border-amber-200",
        btnText: "ECG test price",
        tracking: "price-interlink-ecg-price",
      },
    ],
  },
  cta: {
    title: "Book Your Lipid Profile Test in Garhshankar Today",
    description:
      "Clear pricing for a complete cholesterol panel, with free home sample collection across Garhshankar and reports within 24 hours.",
    offerPrice: getTestPrice("lipid-profile"),
    actualPrice: 600, // REPLACE with the real MRP from the client (or remove)
    buttonText: "Book a Test",
    testName: "Lipid Profile",
    blogUrl: "/blogs/normal-cholesterol-level-symptoms-diet-guide",
    serviceUrl: "/tests/lipid-profile",
    locationUrl: "/locations/lipid-profile-test-in-garhshankar",
    packageUrl: "/packages",
    highlights: [
      "5-Parameter Lipid Panel",
      "Free Home Collection",
      "Clear Pricing",
      "Reports Within 24 Hours",
    ],
  },
  packageComparison: {
    type: "table",
    title: "Lipid Profile, Packages & Related Tests Price List",
    subtitle:
      "Current prices at our Garhshankar centre for the lipid profile, checkup packages that include it, and tests doctors often pair with it.",
    headers: ["Test / Package", "Price", "What It Covers", "Fasting"],
    rows: [
      [
        "Lipid Profile",
        `₹${getTestPrice("lipid-profile")}`,
        "Total cholesterol, HDL, LDL, VLDL and triglycerides",
        "10-12 Hours",
      ],
      [
        "BCL MED Health Pro",
        `₹${getPackagePrice("bcl-med-health-pro-package")}`,
        "Lipid profile with CBC, fasting glucose, LFT and kidney tests",
        "10-12 Hours",
      ],
      [
        "Bhangal Basic Profile",
        `₹${getPackagePrice("bhangal-basic-profile")}`,
        "45 parameters including lipid, liver, kidney, glucose and T3, T4, TSH",
        "10-12 Hours",
      ],
      [
        "Bhangal Diabetic Profile",
        `₹${getPackagePrice("bhangal-diabetic-profile")}`,
        "67 parameters including HbA1c, lipid, kidney and liver profiles",
        "10-12 Hours",
      ],
      [
        "Bhangal Advance Full Body Checkup",
        `₹${getPackagePrice("bhangal-advance-full-body-checkup")}`,
        "70 parameters including lipid, HbA1c, vitamin D and B12",
        "10-12 Hours",
      ],
      [
        "ECG Test (at our centre)",
        `₹${ECG_PRICE}`,
        "Heart rhythm check often advised alongside a cholesterol test",
        "Not Required",
      ],
      [
        "Thyroid Profile (T3, T4, TSH)",
        `₹${getTestPrice("thyroid-profile")}`,
        "An underactive thyroid can raise cholesterol, so doctors often check both",
        "Not Required",
      ],
      [
        "Blood Sugar Test",
        `₹${getTestPrice("blood-sugar-test")}`,
        "Diabetes often raises triglycerides and lowers HDL",
        "Fasting sugar only",
      ],
    ],
  },
},
{
  slug: "lft-test-price-garhshankar",
  seo: {
    title: `Liver Function Test (LFT) Price in Garhshankar – ₹${getTestPrice("liver-function-test")}`,
    // 53 chars
    description:
      `LFT (liver function test) price in Garhshankar is ₹${getTestPrice("liver-function-test")}. Free home collection, reports within 24 hours and a price list with checkup packages.`,
    // 141 chars
    keywords: [
      "lft test price",
      "liver function test price",
      "liver function test cost",
      "lft test cost",
      "lft blood test price",
      "sgpt test price",
      "sgot sgpt test price",
      "lft test package",
      "lft test price garhshankar",
      "liver function test price garhshankar",
    ],
  },
  homeCollection: true,
  hero: {
    badge: "Transparent Local Pricing",
    title: "LFT Test (Liver Function Test) Price in Garhshankar",
    subtitle:
      "Clear pricing for the complete liver function test in Garhshankar, plus the checkup packages that include it and the tests doctors often pair with it.",
    image: "/prices/liver-function-test.webp", 
  },
  priceCard: {
    actualPrice: 650, // REPLACE with the real MRP from the client (or remove the strikethrough)
    offerPrice: getTestPrice("liver-function-test"),
    offerText: "LFT Offer Price",
    reportTime: "24 hours",
    fasting: "8-10 Hours Advised",
    sampleType: "Blood Sample",
    homeCollection: true,
    labVisit: true,
    includes: {
      title: "Every Booking Includes",
      items: [
        "Bilirubin (Total, Direct, Indirect), SGOT, SGPT & ALP",
        "Digital Report on WhatsApp & Email",
        "No Advance Payment Required",
      ],
    },
  },
  whyGetTest: {
    title: "Why Get a Liver Function Test in Garhshankar",
    description:
      "The liver rarely gives warning signs until it is badly strained, so a blood test is the most reliable early check.",
    reasons: [
      {
        title: "Catch Silent Liver Strain",
        description: "Fatty liver, medicine effects and early hepatitis can raise liver enzymes long before you feel unwell.",
      },
      {
        title: "Find the Cause of Jaundice",
        description: "Separate bilirubin values help your doctor work out why the eyes or skin have turned yellow.",
      },
      {
        title: "Monitor Medicines and Treatment",
        description: "People on long-term medicines or being treated for liver problems need regular checks to track their numbers.",
      },
    ],
  },
  faqs: [
    {
      question: "How much does an LFT test cost in Garhshankar?",
      answer: `The liver function test (LFT) at ${SITE_CONFIG.name} costs ₹${getTestPrice("liver-function-test")}, with free home sample collection across Garhshankar and reports within 24 hours.`,
    },
    {
      question: "What is included in the LFT price?",
      answer: "The price covers total, direct and indirect bilirubin, SGOT, SGPT and ALP from one blood sample, along with a digital report on WhatsApp and email.",
    },
    {
      question: "Can I book only an SGOT, SGPT or bilirubin test?",
      answer: `The ₹${getTestPrice("liver-function-test")} price is for the complete LFT, which includes all of these values. If your doctor has advised only one of them, please contact us on WhatsApp or phone (${SITE_CONFIG.phoneFormatted}) before booking.`,
    },
    {
      question: "Which health packages include an LFT, and what do they cost?",
      answer: `You can choose BCL MED Health Pro (₹${getPackagePrice("bcl-med-health-pro-package")}), Bhangal Basic Profile (₹${getPackagePrice("bhangal-basic-profile")}, 45 parameters), Bhangal Diabetic Profile (₹${getPackagePrice("bhangal-diabetic-profile")}, 67 parameters) or Bhangal Advance Full Body Checkup (₹${getPackagePrice("bhangal-advance-full-body-checkup")}, 70 parameters). All of them include a liver profile and follow a 10-12 Hours fasting rule.`,
    },
    {
      question: "Does the price include home sample collection?",
      answer: "Yes. Home sample collection is free across Garhshankar and nearby villages, with no advance payment. Please call to confirm a morning slot for your fasting sample.",
    },
    {
      question: "Is LFT the same as KFT or RFT?",
      answer: "No. LFT checks the liver, while KFT (also called RFT) checks the kidneys. They are separate panels that doctors often order together in a checkup. Contact us for the current kidney test rate.",
    },
  ],
  relatedTests: [
    "lipid-profile",
    "blood-sugar-test",
    "kidney-function-test",
    "cbc-test",
    "thyroid-profile",
    "vitamin-b12-test",
  ],
  interlinks: {
    badge: "Included Services & Local Availability",
    heading: "What's Included & Nearby Availability",
    description:
      "Review what the LFT measures, find us in Garhshankar, read our liver guide or compare the lipid profile price.",
    items: [
      {
        title: "What Does the LFT Cover?",
        subtitle: "Test Details & Fasting Advice",
        description:
          "Read what each marker measures, the fasting advice, normal ranges and report timing.",
        href: "/tests/liver-function-test",
        icon: "FiActivity",
        badge: "Test Guide",
        badgeColor: "bg-teal-100 text-teal-800 border-teal-200",
        btnText: "View Test Details",
        tracking: "price-interlink-service",
      },
      {
        title: "Available Near You in Garhshankar",
        subtitle: "Location & Home Collection",
        description:
          "Check our centre opposite Civil Hospital, home collection areas and opening hours.",
        href: "/locations/lft-test-in-garhshankar",
        icon: "FiMapPin",
        badge: "Garhshankar Location",
        badgeColor: "bg-sky-100 text-sky-800 border-sky-200",
        btnText: "Visit Garhshankar Hub",
        tracking: "price-interlink-location",
      },
      {
        title: "Liver Symptoms & LFT Guide",
        subtitle: "Fatty Liver, Jaundice & Normal Range",
        description:
          "Liver damage and fatty liver symptoms, SGOT, SGPT and bilirubin ranges, causes and diet.",
        href: "/blogs/liver-damage-fatty-liver-symptoms-lft-guide",
        icon: "FiBookOpen",
        badge: "Health Guide",
        badgeColor: "bg-indigo-100 text-indigo-800 border-indigo-200",
        btnText: "Read Full Guide",
        tracking: "price-interlink-blog",
      },
      {
        title: "Lipid Profile Test Price",
        subtitle: "Cholesterol Panel",
        description:
          "Fatty liver often goes with high triglycerides. See the lipid profile price and packages.",
        href: "/prices/lipid-profile-test-price-garhshankar",
        icon: "FiTag",
        badge: "Compare Pricing",
        badgeColor: "bg-amber-100 text-amber-800 border-amber-200",
        btnText: "Lipid profile price",
        tracking: "price-interlink-lipid-price",
      },
    ],
  },
  cta: {
    title: "Book Your Liver Function Test in Garhshankar Today",
    description:
      "Clear pricing for a complete liver panel, with free home sample collection across Garhshankar and reports within 24 hours.",
    offerPrice: getTestPrice("liver-function-test"),
    actualPrice: 650, // REPLACE with the real MRP from the client (or remove)
    buttonText: "Book a Test",
    testName: "Liver Function Test (LFT)",
    blogUrl: "/blogs/liver-damage-fatty-liver-symptoms-lft-guide",
    serviceUrl: "/tests/liver-function-test",
    locationUrl: "/locations/lft-test-in-garhshankar",
    packageUrl: "/packages",
    highlights: [
      "Complete 6-Marker LFT Panel",
      "Free Home Collection",
      "Clear Pricing",
      "Reports Within 24 Hours",
    ],
  },
  packageComparison: {
    type: "table",
    title: "LFT, Packages & Related Tests Price List",
    subtitle:
      "Current prices at our Garhshankar centre for the liver function test, checkup packages that include it, and tests doctors often pair with it.",
    headers: ["Test / Package", "Price", "What It Covers", "Fasting"],
    rows: [
      [
        "Liver Function Test (LFT)",
        `₹${getTestPrice("liver-function-test")}`,
        "Bilirubin (total, direct, indirect), SGOT, SGPT and ALP",
        "8-10 Hours Advised",
      ],
      [
        "BCL MED Health Pro",
        `₹${getPackagePrice("bcl-med-health-pro-package")}`,
        "LFT with CBC, fasting glucose, lipid and kidney tests",
        "10-12 Hours",
      ],
      [
        "Bhangal Basic Profile",
        `₹${getPackagePrice("bhangal-basic-profile")}`,
        "45 parameters including liver, kidney, lipid, glucose and T3, T4, TSH",
        "10-12 Hours",
      ],
      [
        "Bhangal Diabetic Profile",
        `₹${getPackagePrice("bhangal-diabetic-profile")}`,
        "67 parameters including HbA1c, liver, kidney and lipid profiles",
        "10-12 Hours",
      ],
      [
        "Bhangal Advance Full Body Checkup",
        `₹${getPackagePrice("bhangal-advance-full-body-checkup")}`,
        "70 parameters including liver, lipid, HbA1c, vitamin D and B12",
        "10-12 Hours",
      ],
      [
        "Lipid Profile",
        `₹${getTestPrice("lipid-profile")}`,
        "Fatty liver often goes with high triglycerides and cholesterol",
        "10-12 Hours",
      ],
      [
        "Blood Sugar Test",
        `₹${getTestPrice("blood-sugar-test")}`,
        "Diabetes is a common cause of fatty liver",
        "Fasting sugar only",
      ],
      [
        "Complete Blood Count (CBC)",
        `₹${getTestPrice("cbc-test")}`,
        "Checks anaemia and platelets alongside liver tests",
        "Not Required",
      ],
    ],
  },
},
];



