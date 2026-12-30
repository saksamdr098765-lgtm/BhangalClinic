import { FaBolt, FaNotesMedical, FaSyringe, FaVenusMars } from "react-icons/fa";
import {
  FaDroplet,
  FaHeartPulse,
  FaBrain,
  FaBone,
  FaDna,
  FaVirus,
  FaShieldVirus,
  // FaKidney,
  FaLungs,
  FaFlask,
  FaCapsules,
  FaMicroscope,
  FaBottleDroplet,
  FaStethoscope,
  FaVials,
} from "react-icons/fa6";
import { GiKidneys, GiLungs, GiStomach } from "react-icons/gi";
export const tests = [
  // =========================
  // HAEMATOLOGY
  // =========================


  {
    slug: "mp-antigen-test",
    name: "MP Antigen Test",
    shortName: "MP Antigen",
    category: "Haematology",
    organ: "Blood",
    sampleType: "Blood",
    parameterCount: 1,
    fasting: false,
    homeCollection: true,
    popular: false,
    description:
      "Detects malaria parasite antigen for early diagnosis of malaria infection.",
    price: 200,
    reportTime: "24 hours",
    status:"draft"
  },

  {
    slug: "platelet-count",
    name: "Platelet Count",
    shortName: "Platelet",
    category: "Haematology",
    organ: "Blood",
    sampleType: "Blood",
    parameterCount: 1,
    fasting: false,
    homeCollection: true,
    popular: true,
    description:
      "Measures platelet count to evaluate blood clotting disorders and dengue-related thrombocytopenia.",
    price: 150,
    reportTime: "24 hours",
  },

  {
    slug: "absolute-eosinophil-count",
    name: "Absolute Eosinophil Count",
    shortName: "AEC",
    category: "Haematology",
    organ: "Blood",
    sampleType: "Blood",
    parameterCount: 1,
    fasting: false,
    homeCollection: true,
    popular: false,
    description:
      "Measures eosinophil levels to help diagnose allergies, asthma and parasitic infections.",
    price: 150,
    reportTime: "24 hours",
     status:"draft"
  },

  {
    slug: "esr-test",
    name: "Erythrocyte Sedimentation Rate",
    shortName: "ESR",
    category: "Haematology",
    organ: "Blood",
    sampleType: "Blood",
    parameterCount: 1,
    fasting: false,
    homeCollection: true,
    popular: true,
    description:
      "Measures inflammation in the body associated with infections and autoimmune diseases.",
    price: 100,
    reportTime: "24 hours",
       status:"draft"
  },

{
    slug: "cbc-test",
    name: "Complete Blood Count",
    shortName: "CBC",
    category: "Haematology",
    organ: "Blood",
    sampleType: "Blood",
    parameterCount: 24,
    fasting: false,
    homeCollection: true,
    popular: true,
    description:
      "CBC (Complete Blood Count) test checks red blood cells, white blood cells, platelets and hemoglobin levels to evaluate your overall blood health.",
    price: 300,
    reportTime: "24 hours",
    status: "published",

    seo: {
      title: "CBC Test - Full Form, Price & Normal Range | Book CBC Blood Test",
      description:
        "Book a CBC test (Complete Blood Count) with home sample collection. Check CBC test price, normal range, and reports within 24 hours.",
      keywords: [
        "cbc test",
        "cbc test full form",
        "cbc blood test",
        "complete blood count test",
        "cbc test price",
        "cbc test near me",
        "cbc test normal range",
        "cbc test results chart",
        "cbc test fasting",
        "cbc panel test",
      ],
    },

    hero: {
      badge: "Home Sample Collection Available",

      title: "CBC Blood Test - Complete Blood Count",

      description:
        "Book a CBC Test (Complete Blood Count) near you with reports within 24 hours, professional sample collection, and convenient home collection services. Check CBC test price and book online.",

      image: "/tests/cbc.webp",

      imageAlt: "CBC Blood Test - Complete Blood Count Test",

      reportTime: "24 hours",

      homeCollection: "Available",

      trustPoints: [
        "Professional Sample Collection",
        "Digital Reports",
        "Affordable CBC Test Price",
        "Quality-Controlled Testing",
      ],

      bookButton: "Book CBC Test",

      bookingUrl: "/prices/cbc-test-price-garhshankar",

      phone: "+918968038602",
    },

    quickFacts: {
      sample: "Blood Sample",

      reportTime: "24 hours",

      fasting: "Not Required",

      homeCollection: "Available",

      ageGroup: "Adults & Children",
    },

    whyChooseUs: {

      title: "Why Choose Our CBC Blood Test Service?",

      description:
        "Get a reliable CBC test near you with convenient booking, professional sample collection, and easy access to digital reports.",


      items: [

        {
          title: "Professional Sample Collection",

          description:
            "Samples are collected using proper procedures for a comfortable testing experience.",
        },


        {
          title: "Quality Testing Process",

          description:
            "Your CBC sample is handled carefully and processed for clear results.",
        },


        {
          title: "Reports Within 24 Hours",

          description:
            "Receive your CBC test report conveniently after completion of testing.",
        },


        {
          title: "Home Collection Available",

          description:
            "Book CBC test home sample collection from your home at a convenient time.",
        },

      ],

    },

    testDetails: {

      title: "About CBC Blood Test (Full Form: Complete Blood Count)",

      description: [

        "CBC test full form is Complete Blood Count — a common blood test used to check different components of blood, including red blood cells, white blood cells, hemoglobin, hematocrit, and platelets.",

        "This test helps healthcare professionals evaluate general health status, screen for anemia and infection, and identify conditions that may require further medical attention.",

      ],


      included: [

        "Hemoglobin Level",

        "Red Blood Cell (RBC) Count",

        "White Blood Cell (WBC) Count",

        "Platelet Count",

        "Hematocrit (PCV)",

        "MCV, MCH, MCHC Indices",

      ],

    },

    preparation: {

      title: "Preparation Before CBC Blood Test",

      description:
        "Follow these simple instructions before your CBC test to ensure a smooth sample collection experience.",


      items: [

        {
          title: "CBC Test Fasting Requirement",

          description:
            "Fasting is generally not required for a CBC Blood Test. Follow your healthcare provider's instructions if additional tests are included.",
        },


        {
          title: "Stay Hydrated",

          description:
            "Drinking enough water can make the sample collection process more comfortable.",
        },


        {
          title: "Inform About Medications",

          description:
            "Inform the healthcare professional about any medicines or supplements you are taking.",
        },


      ],

    },

    bookingProcess: {

      title: "How to Book Your CBC Blood Test",

      description:
        "Book your CBC test easily with a simple process and get your sample collected at your preferred time.",


      steps: [

        {
          title: "Book Test",

          description:
            "Choose your CBC test and submit your booking request online or contact our team.",
        },


        {
          title: "Sample Collection",

          description:
            "Our trained professional collects the sample safely from your location.",
        },


        {
          title: "Laboratory Testing",

          description:
            "Your sample is processed using standard laboratory procedures.",
        },


        {
          title: "Receive Report",

          description:
            "Get your digital CBC test report after the test is completed.",
        },

      ],

    },

    pricePreview: {

      title: "CBC Blood Test Price",

      description:
        "Check the latest CBC test price near you and book your test with convenient home sample collection.",


      price: 300,

      priceUrl:
        "/prices/cbc-test-price-garhshankar",

    },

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

    faq: {

      title: "Frequently Asked Questions",

      description:
        "Find answers to common questions about the CBC test, its price, results, and booking.",


      items: [

        {
          question:
            "What does a CBC test check for?",

          answer:
            "A CBC (Complete Blood Count) test checks red blood cells, white blood cells, platelets, and hemoglobin to evaluate anemia, infection, and overall blood health.",
        },


        {
          question:
            "What if CBC is high or low?",

          answer:
            "High or low CBC values can point to different conditions depending on the component affected — for example, low hemoglobin may indicate anemia, while high WBC often points to infection. Always review abnormal results with a doctor.",
        },


        {
          question:
            "Is fasting required for a CBC Blood Test?",

          answer:
            "CBC Blood Test usually does not require fasting. However, follow any instructions provided by your healthcare professional if multiple tests are booked together.",
        },


        {
          question:
            "How long does it take to receive the CBC test report?",

          answer:
            "CBC reports are usually available within 24 hours after sample collection and laboratory processing.",
        },


        {
          question:
            "Is home sample collection available for CBC test?",

          answer:
            "Yes, home sample collection is available for the CBC test. You can book an appointment and choose a convenient collection time.",
        },


        {
          question:
            "What is the CBC test price?",

          answer:
            "You can check the latest CBC test price on our pricing page and book online with home sample collection.",
        },


        {
          question:
            "How can I book a CBC test?",

          answer:
            "You can book the CBC test online through our booking page or contact our support team for assistance.",
        },

      ],

    },

    cta: {

      title:
        "Book Your CBC Blood Test Today",

      description:
        "Get convenient sample collection, reliable CBC testing, and easy access to your reports.",


      highlights: [

        "Home Sample Collection Available",

        "Reports Within 24 Hours",

        "Professional Collection Process",

      ],


      price:
        "300",


      priceText:
        "Check detailed CBC test pricing and booking options.",


      bookingUrl:
        "/prices/cbc-test-price-garhshankar",


      phone: "+918968038602",


      buttonText:
        "Book CBC Test",

    },
  },

{
  slug: "thyroid-profile",
  name: "Thyroid Profile (T3, T4, TSH)",
  shortName: "Thyroid Profile",
  category: "Endocrine Diagnostics",
  organ: "Thyroid",
  sampleType: "Blood",
  parameterCount: 3,
  fasting: false,
  homeCollection: true,
  popular: true,
  description:
    "Thyroid test (T3, T4, TSH) measures three key hormones from one blood sample to support screening for an underactive or overactive thyroid.",
  price: 300,
  originalPrice: 500,
  reportTime: "24 Hours",
  status: "published",

  seo: {
    title: "Thyroid Test (T3, T4, TSH) – Normal Range & Fasting",
    // 51 chars
    description:
      "Learn what the Thyroid Test (T3, T4, TSH) checks, typical adult TSH range, no-fasting rule, best timing, and reports within 24 hours.",
    // 133 chars
    keywords: [
      "thyroid test",
      "thyroid function test",
      "tsh test",
      "tsh normal range",
      "thyroid profile test",
      "t3 t4 tsh test",
      "t3 t4 tsh normal range",
      "tsh normal range for female",
      "thyroid test fasting required",
      "best time to take thyroid test",
    ],
  },

  hero: {
    badge: "Home Sample Collection Available",
    title: "Thyroid Test (T3, T4, TSH) – Normal Range & Guide",
    description:
      "Check your T3, T4 and TSH levels from one small blood sample with no fasting needed, free home collection in Garhshankar, and reports within 24 hours.",
    image: "/tests/thyroid.webp",
    imageAlt: "Thyroid Test - T3, T4 and TSH Hormone Blood Test",
    reportTime: "24 Hours",
    homeCollection: "Available",
    trustPoints: [
      "No Fasting Needed",
      "T3, T4 & TSH in One Sample",
      "Reports Within 24 Hours",
      "Doorstep Blood Collection",
    ],
    bookButton: "Book Thyroid Test",
    bookingUrl: "/prices/thyroid-test-price-garhshankar",
    phone: "+918968038602",
  },

  quickFacts: {
    sample: "Blood Sample",
    reportTime: "24 Hours",
    fasting: "Not Required",
    homeCollection: "Available",
    ageGroup: "Adults & Children",
  },

  whyChooseUs: {
    title: "Why Choose Our Thyroid Test Service?",
    description:
      "Clear T3, T4 and TSH reporting from partner laboratory processing with digital delivery you can share straight away with your doctor.",
    items: [
      {
        title: "Complete 3-Hormone Profile",
        description:
          "Measures TSH alongside T3 and T4 in one blood draw, giving your doctor fuller context than a single marker.",
      },
      {
        title: "No Fasting Required",
        description:
          "Fasting is not needed for a standalone thyroid test, so you can give your sample at a convenient hour.",
      },
      {
        title: "Digital Reports in 24 Hours",
        description:
          "Receive your digital PDF report on WhatsApp and email within 24 Hours for timely doctor review.",
      },
      {
        title: "Free Garhshankar Home Pickup",
        description:
          "Request free home sample collection anywhere in Garhshankar or walk in opposite Civil Hospital.",
      },
    ],
  },

  testDetails: {
    title: "About Thyroid Test (T3, T4, TSH)",
    description: [
      "The thyroid is a small butterfly-shaped gland at the base of your neck that helps regulate metabolism, heart rate, temperature, digestion and energy levels. A Thyroid Profile (T3, T4, TSH) measures three hormones from a single blood sample: Thyroid Stimulating Hormone (TSH) from the pituitary gland, plus Thyroxine (T4) and Triiodothyronine (T3) made by the thyroid.",
      "Doctors use T3, T4 and TSH together to evaluate symptoms such as unexplained tiredness, weight change, hair fall, mood shifts, irregular periods or heart palpitations, and to monitor ongoing thyroid treatment. In adults, a typical TSH reference range is about 0.4 to 4.0 mIU/L, though reference limits vary slightly by laboratory, and pregnancy and children have separate ranges interpreted by a doctor. For T3 and T4, always compare your numbers against the reference range printed on your report.",
    ],
    included: [
      "T3 (Triiodothyronine)",
      "T4 (Thyroxine)",
      "TSH (Thyroid Stimulating Hormone)",
    ],
  },

  preparation: {
    title: "Preparation Before Thyroid Test",
    description:
      "A standalone thyroid profile takes little preparation, though a few practical steps help your doctor interpret the report accurately.",
    items: [
      {
        title: "Fasting Is Not Required",
        description:
          "You do not need an empty stomach for a standalone Thyroid Profile (T3, T4, TSH). Only follow a 10-12 Hours fasting rule if your thyroid test is booked inside a broader health package that includes fasting glucose or lipids.",
      },
      {
        title: "Timing for Repeat Tests",
        description:
          "Because no fasting is needed, any comfortable time works for an initial check. For repeat monitoring, many doctors prefer taking the blood sample around a similar time of day, so follow your doctor's advice.",
      },
      {
        title: "Mention Thyroid Medicines & Biotin",
        description:
          "Your doctor decides the timing of any thyroid tablet before a blood test — follow their instructions rather than adjusting medicines yourself. Also tell the collection technician if you take thyroid tablets or biotin (hair and nail) supplements, as biotin can affect certain assay results.",
      },
    ],
  },

  bookingProcess: {
    title: "How to Book Your Thyroid Test",
    description:
      "Simple booking at Bhangal Clinical Laboratories & ECG Center with walk-in or home collection.",
    steps: [
      {
        title: "Book Thyroid Profile",
        description:
          "View pricing and request a slot online, call +91 89680-38602, or message us on WhatsApp.",
      },
      {
        title: "Sample Collection",
        description:
          "Visit our Garhshankar centre opposite Civil Hospital or book free home collection across Garhshankar.",
      },
      {
        title: "Partner Laboratory Processing",
        description:
          "Your blood sample is processed at a partner laboratory for T3, T4 and TSH.",
      },
      {
        title: "Digital Report Within 24 Hours",
        description:
          "Receive your report on WhatsApp and email within 24 Hours and review it with your doctor.",
      },
    ],
  },

  pricePreview: {
    title: "Thyroid Profile Price",
    description:
      "Check the transparent price for Thyroid Profile (T3, T4, TSH) in Garhshankar and packages that include it.",
    price: 300,
    originalPrice: 500,
    priceUrl: "/prices/thyroid-test-price-garhshankar",
    secondaryPriceUrl: "/blogs/thyroid-symptoms-causes-treatment-guide",
    secondaryPriceLabel: "Read Thyroid Symptoms & Guide",
  },

  relatedTests: [
    "cbc-test",
    "blood-sugar-test",
    "lipid-profile",
    "liver-function-test",
    "vitamin-d-test",
    "vitamin-b12-test",
  ],

  faq: {
    title: "Frequently Asked Questions",
    description:
      "Clear answers about the Thyroid Test (T3, T4, TSH), typical normal ranges, fasting, timing and report delivery.",
    items: [
      {
        question: "What is a thyroid test, and what do T3, T4 and TSH check?",
        answer:
          "A thyroid test is a blood test that checks how well your thyroid gland is working. Our Thyroid Profile (T3, T4, TSH) measures three markers: TSH (the pituitary signal telling the thyroid how active to be), T4, and T3. People sometimes ask about five thyroid tests — along with T3, T4 and TSH, doctors occasionally advise separate tests such as Free T3, Free T4 or antibodies like Anti-TPO depending on symptoms. If your doctor has advised another specific thyroid test, contact us on WhatsApp or phone (+91 89680-38602) before booking.",
      },
      {
        question: "What is the normal TSH range, and how are T3 and T4 read?",
        answer:
          "In non-pregnant adults, a typical TSH reference range is roughly 0.4 to 4.0 mIU/L, though exact cut-offs are lab-dependent and vary slightly by analyser and assay method. Because T3 and T4 units and reference limits also differ between laboratories, always compare all three values against the reference range printed on your report and confirm them with your doctor.",
      },
      {
        question: "Does TSH normal range differ for females, by age, or in pregnancy?",
        answer:
          "Adult reference ranges are generally similar for men and non-pregnant women. However, pregnancy trimesters, infants, children and older adults can have different target ranges, so your obstetrician or physician interprets those numbers alongside your clinical history.",
      },
      {
        question: "What does a high TSH result (such as 9.5) or low TSH mean?",
        answer:
          "A single TSH number does not diagnose a condition on its own. Generally, an elevated TSH alongside low or borderline thyroid hormone values suggests an underactive thyroid (hypothyroidism) pattern, while a very low TSH with elevated T3 or T4 suggests an overactive thyroid (hyperthyroidism) pattern. Temporary illness, stress or medicines can also shift TSH, so ask a doctor to evaluate your full T3, T4 and TSH report.",
      },
      {
        question: "Is fasting required for a thyroid test, or should it be on an empty stomach?",
        answer:
          "No, fasting is not required for a standalone Thyroid Profile (T3, T4, TSH). You may eat and drink normally before sample collection. Only fast for 10 to 12 hours if you are booking a multi-test health package that requires fasting for tests such as blood sugar or lipid profile.",
      },
      {
        question: "When is the best time to take a thyroid test, and can I take my thyroid tablet before it?",
        answer:
          "Because fasting is not needed, a first-time test can be taken at a convenient hour. For repeat monitoring, many doctors prefer taking the sample at a similar time of day, so follow your doctor's advice. Your doctor also decides whether you should take or hold your thyroid tablet before the blood draw — follow their exact instructions, and tell our technician about any thyroid medicines and biotin supplements you take.",
      },
      {
        question: "How long does the thyroid test report take?",
        answer:
          "Reports are ready within 24 Hours of sample collection and delivered digitally via WhatsApp and email.",
      },
    ],
  },

  cta: {
    title: "Book Your Thyroid Test Today",
    description:
      "Clear T3, T4 and TSH screening with no fasting required and digital reports you can review with your doctor.",
    highlights: [
      "T3, T4 & TSH Included",
      "No Fasting Required",
      "Reports Within 24 Hours",
    ],
    price: "300",
    originalPrice: "500",
    priceText: "Thyroid Profile (T3, T4, TSH) for ₹300 (regular price ₹500).",
    bookingUrl: "/prices/thyroid-test-price-garhshankar",
    phone: "+918968038602",
    buttonText: "View Price & Book",
  },
},
{
  slug: "vitamin-d-test",
  name: "Vitamin D3 Test",
  shortName: "Vitamin D3",
  category: "Vitamin Test",
  organ: "Bone",
  sampleType: "Blood",
  parameterCount: 1,
  fasting: false,
  homeCollection: true,
  popular: true,
  description:
    "Vitamin D3 test measures your blood vitamin D3 level to check for deficiency, low levels or excess, and to guide supplement treatment.",
  price: 1000,
  reportTime: "24 hours",
  status: "published",

  seo: {
    title: "Vitamin D Test (D3) - Normal Range, Price & Guide",
    // 49 chars
    description:
      "Book a vitamin D3 test with home sample collection. Know the normal range, what low levels mean, fasting rules and report time.",
    // 127 chars
    keywords: [
      "vitamin d test",
      "vitamin d3 test",
      "vitamin d level test",
      "vitamin d deficiency test",
      "what is vitamin d test",
      "vitamin d test full form",
      "vitamin d test normal range",
      "vitamin d test fasting required",
      "vitamin d test accuracy",
      "vitamin d3 test report time",
    ],
  },

  hero: {
    badge: "Home Sample Collection Available",
    title: "Vitamin D3 Test - Check Your Vitamin D Level",
    description:
      "Book a vitamin D3 test near you with professional sample collection, digital reports and home collection. One blood sample shows whether your level is low, borderline or normal.",
    image: "/tests/vitamin-d.webp",
    imageAlt: "Vitamin D3 Test - Blood Test for Vitamin D Level",
    reportTime: "24 hours",
    homeCollection: "Available",
    trustPoints: [
      "No Fasting Needed",
      "Professional Sample Collection",
      "Digital Reports",
      "Quality-Controlled Testing",
    ],
    bookButton: "Book Vitamin D3 Test",
    bookingUrl: "/prices/vitamin-d-test-price-garhshankar",
    phone: "tel:+918968038602",
  },

  quickFacts: {
    sample: "Blood Sample",
    reportTime: "24 hours",
    fasting: "Not Required",
    homeCollection: "Available",
    ageGroup: "Adults & Children",
  },

  whyChooseUs: {
    title: "Why Choose Our Vitamin D3 Test Service?",
    description:
      "Get a vitamin D3 test near you at a time that suits you, with reports delivered within 24 hours.",
    items: [
      {
        title: "No Fasting, Flexible Timing",
        description:
          "No fasting is needed, so you can book any slot during lab hours around work, school or your doctor's appointment.",
      },
      {
        title: "Clear Range-Based Report",
        description:
          "Your result is shown in ng/mL against a reference range, with low or borderline values flagged.",
      },
      {
        title: "Digital Reports",
        description:
          "Receive your report on WhatsApp and email so you can share it with your doctor straight away.",
      },
      {
        title: "Home Collection Available",
        description:
          "A trained technician can collect the sample at your home in Garhshankar and nearby villages.",
      },
    ],
  },

  testDetails: {
    title: "About Vitamin D3 Test",
    description: [
      "The vitamin D3 test is a blood test that shows how much vitamin D3 is in your blood, which tells your doctor whether your level is low, borderline or sufficient. Reports may print it as Vitamin D or Vitamin D3, and people often search for it simply as a vitamin D test. All of these refer to the same test.",
      "Vitamin D helps your body absorb calcium for strong bones and also supports muscles and immunity. Results are usually reported in ng/mL: below 20 is generally treated as deficient, 20 to 29 as insufficient, and 30 to 100 as sufficient. Exact cut-offs vary slightly between labs, so read your result against the range printed on your own report.",
    ],
    included: [
      "Vitamin D3 Level",
      "Result in ng/mL with Reference Range",
    ],
  },

  preparation: {
    title: "Preparation Before Vitamin D3 Test",
    description:
      "There is very little to prepare, but a few details help your doctor read the result correctly.",
    items: [
      {
        title: "No Fasting Needed",
        description:
          "You can eat and drink normally before the sample is collected, unless other fasting tests are booked with it.",
      },
      {
        title: "Tell Us About Supplements",
        description:
          "Mention any vitamin D tablets, sachets or multivitamins you take. Your doctor may want a starting level, or a recheck after a course.",
      },
      {
        title: "Bring Earlier Reports",
        description:
          "If you have a past vitamin D result, keep it handy so your doctor can compare the two.",
      },
    ],
  },

  bookingProcess: {
    title: "How to Book Your Vitamin D3 Test",
    description:
      "Book in a few minutes and choose between a lab visit and home collection.",
    steps: [
      {
        title: "Book Test",
        description:
          "Request your vitamin D3 test online or call our team, and mention any other tests your doctor has asked for.",
      },
      {
        title: "Sample Collection",
        description:
          "A trained technician collects a small blood sample at our lab or at your home.",
      },
      {
        title: "Laboratory Testing",
        description:
          "Your sample is tested for vitamin D3 using standard laboratory procedures.",
      },
      {
        title: "Receive Report",
        description:
          "Get your digital vitamin D3 report on WhatsApp and email, then share it with your doctor.",
      },
    ],
  },

  pricePreview: {
    title: "Vitamin D3 Test Price",
    description:
      "See the current vitamin D3 test price and the related bone-health tests before you book. No advance payment is required.",
    price: 1000,
    priceUrl: "/prices/vitamin-d-test-price-garhshankar",
  },

  relatedTests: [
    "serum-calcium",
    "alkaline-phosphatase-test",
    "cbc-test",
    "kidney-function-test",
    "uric-acid-test",
    "blood-sugar-test",
  ],

  faq: {
    title: "Frequently Asked Questions",
    description:
      "Quick answers about the vitamin D3 test, its normal range and how to prepare.",
    items: [
      {
        question: "What does a vitamin D3 test check for?",
        answer:
          "It measures the amount of vitamin D3 in your blood, which shows whether you are deficient, borderline or have enough vitamin D for healthy bones, muscles and immunity.",
      },
      {
        question: "What is the normal range for a vitamin D test?",
        answer:
          "Most labs treat 30 to 100 ng/mL as sufficient, 20 to 29 ng/mL as insufficient, and below 20 ng/mL as deficient. Ranges vary slightly by lab, so compare your result with the range on your report.",
      },
      {
        question: "Is the vitamin D normal range different for men and women?",
        answer:
          "Most labs use the same thresholds for men and women. Your doctor may set a different target depending on your age, pregnancy, bone health or other conditions.",
      },
      {
        question: "Are the vitamin D test and the vitamin D3 test the same?",
        answer:
          "Yes. Our vitamin D test is the Vitamin D3 test. People search for it as a vitamin D test or a D3 test, and both mean the same sample and the same report.",
      },
      {
        question: "Is fasting required for a vitamin D3 test?",
        answer:
          "No. You can eat and drink normally. Fast only if other tests booked with it, such as fasting sugar or lipid profile, need it.",
      },
      {
        question: "How accurate is the vitamin D test?",
        answer:
          "Laboratory testing is a reliable way to measure vitamin D status, though results can differ slightly between labs and methods. For a repeat test, it helps to use the same lab so the two numbers compare fairly.",
      },
      {
        question: "How long does it take to receive the vitamin D3 report?",
        answer:
          "Reports are usually ready within 24 hours of sample collection and are delivered digitally on WhatsApp and email.",
      },
      {
        question: "Is home sample collection available for the vitamin D3 test?",
        answer:
          "Yes. Home collection is available across Garhshankar and nearby villages.",
      },
      {
        question: "What is the vitamin D3 test price?",
        answer:
          "The vitamin D3 test is priced at ₹1000 against an MRP of ₹1200. Booking needs no advance payment.",
      },
    ],
  },

  cta: {
    title: "Book Your Vitamin D3 Test Today",
    description:
      "One blood sample, no fasting, and a digital report you can share with your doctor.",
    highlights: [
      "No Fasting Needed",
      "Home Sample Collection Available",
      "Reports Within 24 Hours",
    ],
    price: "1000",
    priceText: "Check detailed vitamin D3 test pricing and booking options.",
    bookingUrl: "/prices/vitamin-d-test-price-garhshankar",
    phone: "tel:+918968038602",
    buttonText: "Book Vitamin D3 Test",
  },
},
{
  slug: "vitamin-b12-test",
  name: "Vitamin B12 Test",
  shortName: "Vitamin B12",
  category: "Vitamin Test",
  organ: "Blood",
  sampleType: "Blood",
  parameterCount: 1,
  fasting: false,
  homeCollection: true,
  popular: true,
  description:
    "Vitamin B12 test measures the B12 level in your blood to find out whether tiredness, tingling, numbness or anaemia could be caused by a deficiency.",
  price: 800,
  reportTime: "24 hours",
  status: "published",

  seo: {
    title: "Vitamin B12 Test - Normal Range, Price & Guide",
    // 46 chars
    description:
      "Book a vitamin B12 test with home sample collection. Know the normal range in pg/mL, what low or high levels mean, and when fasting is needed.",
    // 142 chars
    keywords: [
      "vitamin b12 test",
      "b12 test",
      "serum vitamin b12 test",
      "vitamin b12 level test",
      "vitamin b12 blood test",
      "vitamin b12 normal range",
      "vitamin b12 normal level",
      "vitamin b12 test normal range",
      "what is vitamin b12 test",
      "vitamin b12 test report time",
      "vitamin b12 test fasting required",
    ],
  },

  hero: {
    badge: "Home Sample Collection Available",
    title: "Vitamin B12 Test - Check Your B12 Level",
    description:
      "Book a vitamin B12 test near you with professional sample collection, digital reports and home collection. One blood sample shows whether your B12 is low, borderline or normal.",
    image: "/tests/vitamin-b12.webp",
    imageAlt: "Vitamin B12 Test - Blood Test for B12 Level",
    reportTime: "24 hours",
    homeCollection: "Available",
    trustPoints: [
      "Simple Blood Sample",
      "Professional Sample Collection",
      "Digital Reports",
      "Quality-Controlled Testing",
    ],
    bookButton: "Book Vitamin B12 Test",
    bookingUrl: "/prices/vitamin-b12-test-price-garhshankar",
    phone: "tel:+918968038602",
  },

  quickFacts: {
    sample: "Blood Sample",
    reportTime: "24 hours",
    fasting: "Not Required",
    homeCollection: "Available",
    ageGroup: "Adults & Children",
  },

  whyChooseUs: {
    title: "Why Choose Our Vitamin B12 Test Service?",
    description:
      "Get a vitamin B12 test near you with a clear report that your doctor can act on, without a trip to a crowded hospital.",
    items: [
      {
        title: "Clear Range-Based Report",
        description:
          "Your result is shown in pg/mL against a reference range, with low or borderline values flagged.",
      },
      {
        title: "Digital Reports",
        description:
          "Receive your report on WhatsApp and email so you can share it with your doctor straight away.",
      },
      {
        title: "Home Collection Available",
        description:
          "A trained technician can collect the sample at your home in Garhshankar and nearby villages.",
      },
      {
        title: "Combo With Vitamin D3",
        description:
          "Low B12 and low vitamin D often come together. Book both as a combo for ₹1500 from a single sample.",
      },
    ],
  },

  testDetails: {
    title: "About Vitamin B12 Test",
    description: [
      "Vitamin B12 helps your body make healthy red blood cells and keeps your nerves working properly. The vitamin B12 test measures how much B12 is in your blood, which helps your doctor judge whether tiredness, tingling, numbness, memory trouble or anaemia could be caused by a shortage. Reports may print it as Vitamin B12 or Serum B12.",
      "Results are usually reported in pg/mL. Many labs print a reference range of about 200 to 900 pg/mL: below 200 is generally low, 200 to 300 is borderline, and above 300 is usually adequate. A high result is most often due to recent supplements or injections. Cut-offs vary slightly between labs, so read your result against the range printed on your own report.",
    ],
    included: [
      "Vitamin B12 Level",
      "Result in pg/mL with Reference Range",
    ],
  },

  preparation: {
    title: "Preparation Before Vitamin B12 Test",
    description:
      "There is little to prepare, but a few details help your doctor read the result correctly.",
    items: [
      {
        title: "Fasting Is Usually Not Needed",
        description:
          "A standalone vitamin B12 test does not need fasting. If it is booked with fasting tests such as blood sugar or lipid profile, fast as instructed for those.",
      },
      {
        title: "Tell Us About Medicines and Supplements",
        description:
          "B12 tablets or injections can raise your result and hide a deficiency, while some medicines, such as metformin and acid-reducing tablets, can lower B12. Mention them so the result is read correctly.",
      },
      {
        title: "Note Your Symptoms and Diet",
        description:
          "Tell your doctor about tiredness, tingling, numbness or memory changes, and whether your diet is vegetarian. It helps explain the number.",
      },
    ],
  },

  bookingProcess: {
    title: "How to Book Your Vitamin B12 Test",
    description:
      "Book in a few minutes and choose between a lab visit and home collection.",
    steps: [
      {
        title: "Book Test",
        description:
          "Request your vitamin B12 test online or call our team. Ask for the D3 + B12 combo if your doctor wants both.",
      },
      {
        title: "Sample Collection",
        description:
          "A trained technician collects a small blood sample at our lab or at your home.",
      },
      {
        title: "Laboratory Testing",
        description:
          "Your sample is tested for vitamin B12 using standard laboratory procedures.",
      },
      {
        title: "Receive Report",
        description:
          "Get your digital vitamin B12 report on WhatsApp and email, then share it with your doctor.",
      },
    ],
  },

  pricePreview: {
    title: "Vitamin B12 Test Price",
    description:
      "See the current vitamin B12 test price and the D3 + B12 combo before you book. No advance payment is required.",
    price: 800,
    priceUrl: "/prices/vitamin-b12-test-price-garhshankar",
  },

  relatedTests: [
    "vitamin-d-test",
    "cbc-test",
    "peripheral-blood-film",
    "blood-sugar-test",
    "liver-function-test",
  ],

  faq: {
    title: "Frequently Asked Questions",
    description:
      "Quick answers about the vitamin B12 test, its normal range and how to prepare.",
    items: [
      {
        question: "What does a vitamin B12 test check for?",
        answer:
          "It measures the amount of vitamin B12 in your blood. Doctors use it to check for a deficiency when someone has tiredness, tingling or numbness, memory problems or anaemia.",
      },
      {
        question: "What is the normal range for a vitamin B12 test?",
        answer:
          "Many labs print a reference range of about 200 to 900 pg/mL. Below 200 is generally low, 200 to 300 is borderline, and above 300 is usually adequate. Check the range on your own report, as it varies slightly by lab.",
      },
      {
        question: "Is a vitamin B12 level of 300 normal?",
        answer:
          "300 pg/mL is at the lower end of normal. Many labs call 200 to 300 borderline, so if you have symptoms your doctor may suggest further tests such as methylmalonic acid (MMA) or homocysteine.",
      },
      {
        question: "What does a high vitamin B12 level mean?",
        answer:
          "A high result is most often due to recent B12 tablets, injections or multivitamins. Less often it points to a liver, kidney or blood condition, so your doctor will review it with your history.",
      },
      {
        question: "Is fasting required for a vitamin B12 test?",
        answer:
          "Not for a standalone B12 test. Fast only if other tests booked with it, such as blood sugar or lipid profile, need it.",
      },
      {
        question: "Is the vitamin B12 test included in a CBC?",
        answer:
          "No. A CBC can hint at B12 deficiency, for example through large red blood cells or anaemia, but it cannot measure B12. A separate vitamin B12 test confirms it.",
      },
      {
        question: "How long does it take to receive the vitamin B12 report?",
        answer:
          "Reports are usually ready within 24 hours of sample collection and are delivered digitally on WhatsApp and email.",
      },
      {
        question: "Is home sample collection available for the vitamin B12 test?",
        answer:
          "Yes. Home collection is available across Garhshankar and nearby villages.",
      },
      {
        question: "What is the vitamin B12 test price?",
        answer:
          "The vitamin B12 test is priced at ₹800 against an MRP of ₹1000. A Vitamin D3 + B12 combo is ₹1500. Booking needs no advance payment.",
      },
    ],
  },

  cta: {
    title: "Book Your Vitamin B12 Test Today",
    description:
      "One blood sample, a clear pg/mL report, and the option to add vitamin D3 as a combo.",
    highlights: [
      "Home Sample Collection Available",
      "Reports Within 24 Hours",
      "D3 + B12 Combo at ₹1500",
    ],
    price: "800",
    priceText: "Check detailed vitamin B12 test pricing and booking options.",
    bookingUrl: "/prices/vitamin-b12-test-price-garhshankar",
    phone: "tel:+918968038602",
    buttonText: "Book Vitamin B12 Test",
  },
},
  {
    slug: "vitamin-d3-b12-combo",
    name: "Vitamin D3 + B12 Combo",
    shortName: "D3 + B12 Combo",
    category: "Vitamin Test",
    organ: "Bone",
    sampleType: "Blood",
    parameterCount: 2,
    fasting: false,
    homeCollection: true,
    popular: false,
    description:
      "Combined blood screening for Vitamin D3 (25-OH) and Vitamin B12 levels from a single blood sample.",
    price: 1500,
    reportTime: "24 Hours",
    status: "draft",
  },

  {
    slug: "peripheral-blood-film",
    name: "Peripheral Blood Film",
    shortName: "PBF",
    category: "Haematology",
    organ: "Blood",
    sampleType: "Blood",
    parameterCount: 1,
    fasting: false,
    homeCollection: true,
    popular: false,
    description:
      "Microscopic examination of blood cells for diagnosing anemia, leukemia and blood disorders.",
    price: 300,
    reportTime: "24 hours",
      status:"draft"
  },

  {
    slug: "bleeding-time-clotting-time",
    name: "Bleeding Time & Clotting Time",
    shortName: "BT / CT",
    category: "Haematology",
    organ: "Blood",
    sampleType: "Blood",
    parameterCount: 2,
    fasting: false,
    homeCollection: true,
    popular: false,
    description:
      "Evaluates blood clotting function and helps diagnose bleeding disorders.",
    price: 100,
    reportTime: "24 hours",
     status:"draft"
  },

  // =========================
  // BIOCHEMISTRY
  // =========================

  {
    slug: "glucose-tolerance-test",
    name: "Glucose Tolerance Test",
    shortName: "GTT",
    category: "Biochemistry",
    organ: "Pancreas",
    sampleType: "Blood",
    parameterCount: 4,
    fasting: true,
    homeCollection: true,
    popular: false,
    description:
      "Measures how the body processes glucose to diagnose diabetes and prediabetes.",
    price: 300,
    reportTime: "24 hours",
     status:"draft"
  },

  {
    slug: "glucose-challenge-test",
    name: "Glucose Challenge Test",
    shortName: "GCT",
    category: "Biochemistry",
    organ: "Pancreas",
    sampleType: "Blood",
    parameterCount: 2,
    fasting: false,
    homeCollection: true,
    popular: false,
    description:
      "Screening test for gestational diabetes during pregnancy.",
    price: 100,
    reportTime: "24 hours",
     status:"draft"
  },

{
  slug: "blood-sugar-test",
 
  name: "Blood Sugar Test",
 
  shortName: "FBS / PPBS / RBS",
 
  category: "Biochemistry",
 
  organ: "Pancreas",
 
  sampleType: "Blood",
 
  parameterCount: 1,
 
  fasting: false,
  // Set at test level as "not always required" since Random Blood
  // Sugar (the most commonly booked variant) needs no fasting.
  // Fasting/PP-specific rules are called out in `preparation` below.
 
  homeCollection: true,
 
  popular: true,
 
  description:
    "Blood Sugar test measures glucose levels in your blood — as Fasting, Post-Prandial, or Random Sugar — to screen for and monitor diabetes.",
 
  price: 30,
 
  reportTime: "24 hours",
 
  status: "published",
 
  seo: {
    title: "Blood Sugar Test - Price, Normal Range | Book Sugar Test",
    // 58 chars
 
    description:
      "Book a Blood Sugar test (Fasting/Random/PP) with home sample collection. Check blood sugar test price, normal range, and reports within 24 hours.",
    // 150 chars
 
    keywords: [
      "blood sugar test",
      "blood sugar test price",
      "fasting blood sugar test",
      "random blood sugar test",
      "post prandial blood sugar test",
      "blood sugar test near me",
      "blood sugar normal range",
      "blood sugar test at home",
      "sugar test price",
      "diabetes blood test",
    ],
  },
 
  hero: {
    badge: "Home Sample Collection Available",
 
    title: "Blood Sugar Test - Fasting, Random & PP",
 
    description:
      "Book a Blood Sugar Test near you with reports within 24 hours, professional sample collection, and convenient home collection services. Check blood sugar test price and book online.",
 
    image: "/tests/blood-sugar.webp",
 
    imageAlt: "Blood Sugar Test - Fasting, Random & Post-Prandial",
 
    reportTime: "24 hours",
 
    homeCollection: "Available",
 
    trustPoints: [
      "Professional Sample Collection",
      "Digital Reports",
      "Affordable Blood Sugar Test Price",
      "Quality-Controlled Testing",
    ],
 
    bookButton: "Book Blood Sugar Test",
 
    bookingUrl: "/prices/blood-sugar-hba1c-test-price-garhshankar",
 
    phone: "+918968038602",
  },
 
  quickFacts: {
    sample: "Blood Sample",
 
    reportTime: "24 hours",
 
    fasting: "Required for Fasting Sugar Only",
 
    homeCollection: "Available",
 
    ageGroup: "Adults & Children",
  },
 
  whyChooseUs: {
    title: "Why Choose Our Blood Sugar Test Service?",
 
    description:
      "Get a reliable blood sugar test near you with convenient booking, professional sample collection, and easy access to digital reports.",
 
    items: [
      {
        title: "Professional Sample Collection",
        description:
          "Samples are collected using proper procedures for a comfortable testing experience.",
      },
      {
        title: "Quality Testing Process",
        description:
          "Your blood sugar sample is handled carefully and processed for clear results.",
      },
      {
        title: "Reports Within 24 Hours",
        description:
          "Receive your blood sugar test report conveniently after completion of testing.",
      },
      {
        title: "Home Collection Available",
        description:
          "Book blood sugar test home sample collection from your home at a convenient time.",
      },
    ],
  },
 
  testDetails: {
    title: "About Blood Sugar Test (Fasting, Random & Post-Prandial)",
 
    description: [
      "A Blood Sugar test measures the amount of glucose circulating in your blood at the time of sample collection. It can be taken as Fasting Blood Sugar (FBS, after 8-12 hours without food), Random Blood Sugar (RBS, any time of day), or Post-Prandial Blood Sugar (PPBS, 2 hours after a meal).",
 
      "This test helps healthcare professionals screen for and monitor diabetes and prediabetes, and is often ordered alongside HbA1c for a complete picture of both current and long-term blood sugar control.",
    ],
 
    included: [
      "Fasting Blood Sugar (FBS)",
      "Random Blood Sugar (RBS)",
      "Post-Prandial Blood Sugar (PPBS)",
      "Glucose Level (mg/dL)",
    ],
  },
 
  preparation: {
    title: "Preparation Before Blood Sugar Test",
 
    description:
      "Preparation depends on which type of sugar test is ordered — follow these instructions for a smooth sample collection experience.",
 
    items: [
      {
        title: "Fasting Blood Sugar Requirement",
        description:
          "Fasting for 8-12 hours (water is fine) is required before a Fasting Blood Sugar test. No fasting is needed for Random Blood Sugar or HbA1c.",
      },
      {
        title: "Post-Prandial Timing",
        description:
          "For a Post-Prandial (PP) test, the sample is collected exactly 2 hours after starting a meal — note your meal start time when booking.",
      },
      {
        title: "Inform About Medications",
        description:
          "Inform the healthcare professional about any diabetes medication, insulin, or supplements you are taking, as timing can affect results.",
      },
    ],
  },
 
  bookingProcess: {
    title: "How to Book Your Blood Sugar Test",
 
    description:
      "Book your blood sugar test easily with a simple process and get your sample collected at your preferred time.",
 
    steps: [
      {
        title: "Book Test",
        description:
          "Choose Fasting, Random, or PP Blood Sugar and submit your booking request online or contact our team.",
      },
      {
        title: "Sample Collection",
        description:
          "Our trained professional collects the sample safely from your location, at the correct fasting or post-meal timing.",
      },
      {
        title: "Laboratory Testing",
        description:
          "Your sample is processed using standard laboratory procedures.",
      },
      {
        title: "Receive Report",
        description:
          "Get your digital blood sugar test report after the test is completed.",
      },
    ],
  },
 
  pricePreview: {
    title: "Blood Sugar Test Price",
 
    description:
      "Check the latest blood sugar test price near you and book your test with convenient home sample collection.",
 
    price: 30,
 
    priceUrl: "/prices/blood-sugar-hba1c-test-price-garhshankar",
  },
 
  relatedTests: [
    "hba1c-test",
    "lipid-profile",
    "kidney-function-test",
    "liver-function-test",
    "thyroid-profile",
    "urine-examination",
  ],
 
  faq: {
    title: "Frequently Asked Questions",
 
    description:
      "Find answers to common questions about the blood sugar test, its price, results, and booking.",
 
    items: [
      {
        question: "What is the normal blood sugar range?",
        answer:
          "Normal Fasting Blood Sugar is 70-100 mg/dL, and normal Random or Post-Prandial Blood Sugar is below 140 mg/dL. Values above these ranges may indicate prediabetes or diabetes.",
      },
      {
        question: "Do I need to fast before a blood sugar test?",
        answer:
          "Fasting for 8-12 hours is required only for a Fasting Blood Sugar test. Random Blood Sugar can be done any time without fasting, and Post-Prandial is timed 2 hours after a meal instead.",
      },
      {
        question: "What is the difference between FBS, RBS, and PPBS?",
        answer:
          "FBS (Fasting Blood Sugar) is measured after 8-12 hours without food, RBS (Random Blood Sugar) can be measured at any time, and PPBS (Post-Prandial Blood Sugar) is measured 2 hours after eating.",
      },
      {
        question: "Is a blood sugar level of 140 normal?",
        answer:
          "A reading of 140 mg/dL sits at the upper edge of normal for a random or post-meal test, but would be considered high if taken fasting. Share the test type and timing with your doctor for accurate interpretation.",
      },
      {
        question: "How long does it take to receive the blood sugar test report?",
        answer:
          "Blood sugar reports are available within 24 hours after sample collection and laboratory processing.",
      },
      {
        question: "Is home sample collection available for blood sugar test?",
        answer:
          "Yes, home sample collection is available for Fasting, Random, and Post-Prandial Blood Sugar tests. You can book an appointment and choose a convenient collection time.",
      },
      {
        question: "What is the blood sugar test price?",
        answer:
          "You can check the latest blood sugar test price on our pricing page and book online with home sample collection.",
      },
      {
        question: "Should I get HbA1c along with a blood sugar test?",
        answer:
          "Many doctors recommend HbA1c alongside a blood sugar test since HbA1c reflects your 3-month average, while blood sugar shows your level at that specific moment — together they give a fuller picture of diabetes control.",
      },
    ],
  },
 
  cta: {
    title: "Book Your Blood Sugar Test Today",
 
    description:
      "Get convenient sample collection, reliable blood sugar testing, and easy access to your reports.",
 
    highlights: [
      "Home Sample Collection Available",
      "Reports Within 24 Hours",
      "Professional Collection Process",
    ],
 
    price: "30",
 
    priceText: "Check detailed blood sugar test pricing and booking options.",
 
    bookingUrl: "/prices/blood-sugar-hba1c-test-price-garhshankar",
 
    phone: "+918968038602",
 
    buttonText: "Book Blood Sugar Test",
  },
},
  // =========================
// KIDNEY FUNCTION TEST (KFT)
// =========================

{
  slug: "kidney-function-test",
  name: "Kidney Function Test",
  shortName: "RFT/KFT",
  category: "Kidney Function",
  organ: "Kidney",
  sampleType: "Blood",
  parameterCount: 6,
  fasting: false,
  homeCollection: true,
  popular: true,
  description:
    "Comprehensive kidney profile to evaluate kidney function, electrolyte balance and overall renal health.",
  price: 500,
  reportTime: "24 hours",
   status:"draft"
},

{
  slug: "blood-urea",
  name: "Blood Urea",
  shortName: "Urea",
  category: "Kidney Function",
  organ: "Kidney",
  sampleType: "Blood",
  parameterCount: 1,
  fasting: false,
  homeCollection: true,
  popular: false,
  description:
    "Measures blood urea levels to assess kidney function and protein metabolism.",
  price: 100,
  reportTime: "24 hours",
   status:"draft"
},

{
  slug: "serum-creatinine",
  name: "Serum Creatinine",
  shortName: "Creatinine",
  category: "Kidney Function",
  organ: "Kidney",
  sampleType: "Blood",
  parameterCount: 1,
  fasting: false,
  homeCollection: true,
  popular: true,
  description:
    "Measures creatinine levels to evaluate kidney filtration and renal function.",
  price: 100,
  reportTime: "24 hours",
   status:"draft"
},

{
  slug: "uric-acid-test",
  name: "Uric Acid Test",
  shortName: "Uric Acid",
  category: "Kidney Function",
  organ: "Kidney",
  sampleType: "Blood",
  parameterCount: 1,
  fasting: false,
  homeCollection: true,
  popular: true,
  description:
    "Measures uric acid levels to diagnose gout and monitor kidney health.",
  price: 80,
  reportTime: "24 hours",
   status:"draft"
},

{
  slug: "total-protein-test",
  name: "Total Protein Test",
  shortName: "Protein",
  category: "Kidney Function",
  organ: "Kidney",
  sampleType: "Blood",
  parameterCount: 1,
  fasting: false,
  homeCollection: true,
  popular: false,
  description:
    "Measures total protein concentration to assess nutritional status and kidney function.",
  price: 100,
  reportTime: "24 hours",
   status:"draft"
},

{
  slug: "serum-albumin",
  name: "Serum Albumin",
  shortName: "Albumin",
  category: "Kidney Function",
  organ: "Kidney",
  sampleType: "Blood",
  parameterCount: 1,
  fasting: false,
  homeCollection: true,
  popular: false,
  description:
    "Measures albumin levels to evaluate liver and kidney function and nutritional health.",
  price: 100,
  reportTime: "24 hours",
   status:"draft"
},

{
  slug: "serum-globulin",
  name: "Serum Globulin",
  shortName: "Globulin",
  category: "Kidney Function",
  organ: "Kidney",
  sampleType: "Blood",
  parameterCount: 1,
  fasting: false,
  homeCollection: true,
  popular: false,
  description:
    "Measures globulin proteins to help diagnose immune, liver and kidney disorders.",
  price: 100,
  reportTime: "24 hours",
   status:"draft"
},

// =========================
// LIPID PROFILE
// =========================

{
  slug: "lipid-profile",
  name: "Lipid Profile",
  shortName: "Lipid Profile",
  category: "Cardiovascular Screening",
  organ: "Heart",
  sampleType: "Blood",
  parameterCount: 5,
  fasting: true,
  homeCollection: true,
  popular: true,
  description:
    "Lipid profile test measures total cholesterol, HDL, LDL, VLDL and triglycerides from one blood sample to assess cholesterol levels and heart disease risk.",
  price: 450,
  reportTime: "24 hours",
  status: "published",

  seo: {
    title: "Lipid Profile Test - Normal Range, Fasting & Full Form",
    // 54 chars
    description:
      "What is a lipid profile test? See what it checks, normal ranges for cholesterol and triglycerides, the fasting rule, and report timing within 24 hours.",
    // 151 chars
    keywords: [
      "lipid profile test",
      "what is lipid profile test",
      "lipid profile full form",
      "lipid profile test normal range",
      "lipid profile normal values chart",
      "lipid profile test fasting required",
      "lipid profile test parameters",
      "lipid profile test includes",
      "lipid profile report",
      "lipid profile test report time",
    ],
  },

  hero: {
    badge: "Home Sample Collection Available",
    title: "Lipid Profile Test (Cholesterol Panel) – Normal Range & Guide",
    description:
      "Check total cholesterol, HDL, LDL, VLDL and triglycerides from one blood sample, with free home collection in Garhshankar and reports within 24 hours.",
    image: "/tests/lipid-profile.webp",
    imageAlt: "Lipid Profile Test - Cholesterol and Heart Health Blood Test",
    reportTime: "24 hours",
    homeCollection: "Available",
    trustPoints: [
      "5 Lipid Parameters in One Sample",
      "10-12 Hours Fasting Advised",
      "Reports Within 24 Hours",
      "Free Home Collection in Garhshankar",
    ],
    bookButton: "Book Lipid Profile",
    bookingUrl: "/prices/lipid-profile-test-price-garhshankar",
    phone: "+918968038602",
  },

  quickFacts: {
    sample: "Blood Sample",
    reportTime: "24 hours",
    fasting: "Required (10-12 Hours Fasting)",
    homeCollection: "Available",
    ageGroup: "Adults & Seniors",
  },

  whyChooseUs: {
    title: "Why Choose Our Lipid Profile Test Service?",
    description:
      "Complete cholesterol and triglyceride reporting with free home collection across Garhshankar and digital reports you can share with your doctor.",
    items: [
      {
        title: "Complete Lipid Breakdown",
        description:
          "Total cholesterol, HDL, LDL, VLDL and triglycerides are reported together, with the TC/HDL ratio.",
      },
      {
        title: "Fasting-Friendly Collection",
        description:
          "Book an early centre visit or ask for a morning home collection across Garhshankar and nearby villages.",
      },
      {
        title: "Reports Within 24 Hours",
        description:
          "Digital reports are sent on WhatsApp and email so you can share them with your doctor straight away.",
      },
      {
        title: "Transparent Lab Pricing",
        description:
          "The full 5-parameter profile is priced at ₹450 with no hidden charges.",
      },
    ],
  },

  testDetails: {
    title: "About Lipid Profile Test (Cholesterol Panel)",
    description: [
      "A lipid profile, also called a lipid panel or cholesterol test, is a blood test that measures the fats circulating in your blood. 'Lipid' simply means fat, so the name has no abbreviation or full form. The panel reports total cholesterol, HDL (often called good cholesterol), LDL (bad cholesterol), VLDL and triglycerides.",
      "Doctors use it to estimate heart and blood-vessel risk and to monitor cholesterol treatment. As a general guide for adults, total cholesterol below 200 mg/dL, LDL below 100 mg/dL and triglycerides below 150 mg/dL are considered desirable, while HDL is better when higher (below 40 mg/dL in men and below 50 mg/dL in women is considered low). Targets can be stricter for people with diabetes or heart disease, and ranges vary slightly between labs, so read your result against the range printed on your own report.",
    ],
    included: [
      "Total Cholesterol",
      "High-Density Lipoprotein (HDL - Good Cholesterol)",
      "Low-Density Lipoprotein (LDL - Bad Cholesterol)",
      "Very Low-Density Lipoprotein (VLDL)",
      "Triglycerides",
      "TC/HDL Cholesterol Ratio",
    ],
  },

  preparation: {
    title: "Preparation for Lipid Profile Test",
    description:
      "Accurate triglyceride and cholesterol readings depend on proper fasting, so a little planning the evening before helps.",
    items: [
      {
        title: "10-12 Hours Overnight Fasting",
        description:
          "Avoid food and drinks except plain water for 10 to 12 hours before the sample. Plain water is allowed and makes blood collection easier.",
      },
      {
        title: "Avoid Alcohol & Heavy Fatty Meals",
        description:
          "Skip alcohol and a very heavy, fatty dinner for 24 hours before the test, as they can temporarily raise triglycerides.",
      },
      {
        title: "Tell Us About Your Medicines",
        description:
          "Do not stop or skip any regular medicine on your own. Follow your doctor's instructions, and tell the technician about any cholesterol, blood pressure or other medicines you take.",
      },
    ],
  },

  bookingProcess: {
    title: "How to Book Your Lipid Profile Test",
    description:
      "A simple four-step process for a centre visit or home collection in Garhshankar.",
    steps: [
      {
        title: "Request Appointment",
        description:
          "View pricing and request a slot online, call +91 89680-38602, or message us on WhatsApp.",
      },
      {
        title: "Fasting Sample Collection",
        description:
          "Visit our centre opposite Civil Hospital, or request free home collection and confirm a morning slot.",
      },
      {
        title: "Partner Laboratory Processing",
        description:
          "Your blood sample is processed at a partner laboratory for the full lipid panel.",
      },
      {
        title: "Receive Digital Report",
        description:
          "Get your report within 24 hours on WhatsApp and email and review it with your doctor.",
      },
    ],
  },

  pricePreview: {
    title: "Lipid Profile Test Price",
    description:
      "See the transparent price for the 5-parameter lipid profile in Garhshankar and the packages that include it.",
    price: 450,
    priceUrl: "/prices/lipid-profile-test-price-garhshankar",
    secondaryPriceUrl: "/blogs/normal-cholesterol-level-symptoms-diet-guide",
    secondaryPriceLabel: "Read Cholesterol Levels Guide",
  },

  relatedTests: [
    "blood-sugar-test",
    "thyroid-profile",
    "liver-function-test",
    "kidney-function-test",
    "cbc-test",
    "vitamin-d-test",
  ],

  faq: {
    title: "Frequently Asked Questions",
    description:
      "Clear answers about the lipid profile test, its normal range, fasting rules and report timing.",
    items: [
      {
        question: "What is a lipid profile test, and what does it include?",
        answer:
          "A lipid profile (also called a lipid panel or cholesterol test) is a blood test that measures the fats in your blood. 'Lipid' means fat, so the name has no abbreviation. Our lipid profile reports total cholesterol, HDL, LDL, VLDL and triglycerides along with the TC/HDL ratio. Many labs calculate VLDL as triglycerides divided by 5 and calculate LDL from the other values, which is why very high triglycerides can affect the LDL figure. If your doctor has advised only one of these values, contact us on WhatsApp or phone (+91 89680-38602) before booking.",
      },
      {
        question: "What is the normal range of a lipid profile?",
        answer:
          "For adults, commonly used targets are total cholesterol below 200 mg/dL, LDL below 100 mg/dL, triglycerides below 150 mg/dL, and HDL of at least 40 mg/dL in men and 50 mg/dL in women (60 mg/dL or more is protective). Doctors may set a stricter LDL target if you have diabetes, heart disease or other risk factors. Ranges differ slightly by lab and age, so compare against the reference range on your report. Our cholesterol guide has the full chart.",
      },
      {
        question: "Why is fasting needed for a lipid profile, how long, and can I drink water?",
        answer:
          "Triglycerides, and the LDL and VLDL values calculated from them, rise after a meal, so fasting gives the most reliable baseline. At our lab we advise 10 to 12 hours of fasting, which most people manage overnight. Plain water is allowed. Avoid tea or coffee with milk or sugar, juice, snacks and alcohol during the fast. If your doctor has said a non-fasting lipid profile is acceptable for you, follow their advice and tell us when booking.",
      },
      {
        question: "What happens if I do a lipid profile without fasting?",
        answer:
          "A non-fasting sample usually shows higher triglycerides, and calculated LDL and VLDL can shift with it, so the results may look worse than your true baseline. Total cholesterol and HDL change very little after a meal. Some doctors accept non-fasting tests for screening, so ask your doctor, and tell the technician if you could not fast so the report is read correctly.",
      },
      {
        question: "How do I read my lipid profile report, and which is bad, HDL or LDL?",
        answer:
          "Your report lists each value with a reference range and a flag. LDL is called bad cholesterol because high levels build up in artery walls. HDL is called good cholesterol because it helps clear cholesterol, so a higher HDL is better. High triglycerides with low HDL also raise risk. Look at all values together and discuss them with your doctor, who will also consider your age, blood pressure, diabetes and family history.",
      },
      {
        question: "Can a lipid profile detect heart blockage or fatty liver?",
        answer:
          "A lipid profile shows how likely fat is to build up in your arteries, but it cannot show an existing blockage. ECG, TMT or other heart tests are used for that, and your doctor decides which. It also does not diagnose fatty liver, although high triglycerides often go with it. Liver tests and an ultrasound are used for that.",
      },
      {
        question: "Is a lipid profile part of LFT, and is HbA1c a lipid test?",
        answer:
          "No to both. A lipid profile is a separate panel from the liver function test (LFT), and HbA1c measures your average blood sugar over about 3 months, not fats. Doctors often order lipid profile, HbA1c and thyroid tests together in a routine or diabetic checkup.",
      },
      {
        question: "How long does the lipid profile report take?",
        answer:
          "Reports are ready within 24 hours of sample collection and are delivered digitally on WhatsApp and email.",
      },
      {
        question: "Is home sample collection available, and what does the test cost?",
        answer:
          "Yes. Free home sample collection is available across Garhshankar and nearby villages, so please call to confirm a morning slot for your fasting sample. The lipid profile is ₹450 and the price page lists the packages that include it.",
      },
    ],
  },

  cta: {
    title: "Book Your Lipid Profile Test Today",
    description:
      "Protect your heart with a complete 5-parameter cholesterol screening, free home collection in Garhshankar and reports within 24 hours.",
    highlights: [
      "5-Parameter Lipid Panel",
      "Free Home Collection",
      "Reports Within 24 Hours",
    ],
    price: "450",
    priceText: "Comprehensive lipid profile for only ₹450.",
    bookingUrl: "/prices/lipid-profile-test-price-garhshankar",
    phone: "+918968038602",
    buttonText: "View Price & Book",
  },
},

{
  slug: "total-cholesterol",
  name: "Total Cholesterol",
  shortName: "Cholesterol",
  category: "Cholesterol Test",
  organ: "Heart",
  sampleType: "Blood",
  parameterCount: 1,
  fasting: true,
  homeCollection: true,
  popular: false,
  description:
    "Measures total cholesterol levels to evaluate heart health.",
  price: 90,
  reportTime: "24 hours",
   status:"draft"
},

{
  slug: "triglycerides-test",
  name: "Triglycerides Test",
  shortName: "Triglycerides",
  category: "Cholesterol Test",
  organ: "Heart",
  sampleType: "Blood",
  parameterCount: 1,
  fasting: true,
  homeCollection: true,
  popular: false,
  description:
    "Measures triglyceride levels to assess cardiovascular risk.",
  price: 150,
  reportTime: "24 hours",
   status:"draft"
},

{
  slug: "hdl-cholesterol",
  name: "HDL Cholesterol",
  shortName: "HDL",
  category: "Cholesterol Test",
  organ: "Heart",
  sampleType: "Blood",
  parameterCount: 1,
  fasting: true,
  homeCollection: true,
  popular: false,
  description:
    "Measures good cholesterol that helps protect against heart disease.",
  price: 100,
  reportTime: "24 hours",
   status:"draft"
},

{
  slug: "ldl-cholesterol",
  name: "LDL Cholesterol",
  shortName: "LDL",
  category: "Cholesterol Test",
  organ: "Heart",
  sampleType: "Blood",
  parameterCount: 1,
  fasting: true,
  homeCollection: true,
  popular: false,
  description:
    "Measures bad cholesterol responsible for plaque formation in arteries.",
  price: 60,
  reportTime: "24 hours",
   status:"draft"
},

{
  slug: "vldl-cholesterol",
  name: "VLDL Cholesterol",
  shortName: "VLDL",
  category: "Cholesterol Test",
  organ: "Heart",
  sampleType: "Blood",
  parameterCount: 1,
  fasting: true,
  homeCollection: true,
  popular: false,
  description:
    "Measures very low-density lipoprotein cholesterol associated with triglyceride transport.",
  price: 60,
  reportTime: "24 hours",
   status:"draft"
},

// =========================
// LIVER FUNCTION TEST (LFT)
// =========================
{
  slug: "liver-function-test",
  name: "Liver Function Test",
  shortName: "LFT",
  category: "Liver Function",
  organ: "Liver",
  sampleType: "Blood",
  parameterCount: 6,
  fasting: true,
  homeCollection: true,
  popular: true,
  description:
    "Liver function test (LFT) measures bilirubin (total, direct, indirect), SGOT, SGPT and ALP from one blood sample to check liver health, jaundice and liver enzyme levels.",
  price: 500,
  reportTime: "24 hours",
  status: "published",

  seo: {
    title: "Liver Function Test (LFT) - Normal Range & Full Form",
    // 52 chars
    description:
      "What is a liver function test (LFT)? See what it checks, SGOT, SGPT, bilirubin and ALP normal ranges, the fasting advice, and reports within 24 hours.",
    // 150 chars
    keywords: [
      "liver function test",
      "lft test",
      "what is lft test",
      "lft full form",
      "liver function test normal range",
      "lft test normal range",
      "liver function test normal values chart",
      "lft test parameters",
      "lft test report",
      "lft test fasting required",
    ],
  },

  hero: {
    badge: "Home Sample Collection Available",
    title: "Liver Function Test (LFT) – Normal Range, Fasting & Guide",
    description:
      "Check bilirubin, SGOT, SGPT and ALP from one blood sample, with free home collection in Garhshankar and reports within 24 hours.",
    image: "/tests/liver-function-test.webp",
    imageAlt: "Liver Function Test LFT - Liver Enzymes and Bilirubin Blood Test",
    reportTime: "24 hours",
    homeCollection: "Available",
    trustPoints: [
      "6 Liver Markers in One Sample",
      "8-10 Hours Fasting Advised",
      "Reports Within 24 Hours",
      "Free Home Collection in Garhshankar",
    ],
    bookButton: "Book LFT Test",
    bookingUrl: "/prices/lft-test-price-garhshankar",
    phone: "+918968038602",
  },

  quickFacts: {
    sample: "Blood Sample",
    reportTime: "24 hours",
    fasting: "Advised (8-10 Hours Fasting)",
    homeCollection: "Available",
    ageGroup: "Adults & Children",
  },

  whyChooseUs: {
    title: "Why Choose Our Liver Function Test?",
    description:
      "Clear liver enzyme and bilirubin reporting with free home collection across Garhshankar and digital reports you can share with your doctor.",
    items: [
      {
        title: "Complete Liver Panel",
        description:
          "SGOT (AST), SGPT (ALT) and alkaline phosphatase (ALP) are reported together with bilirubin.",
      },
      {
        title: "Bilirubin Breakdown",
        description:
          "Total, direct and indirect bilirubin are reported separately to help your doctor look into the cause of jaundice.",
      },
      {
        title: "Fasting-Friendly Collection",
        description:
          "Book an early centre visit or ask for a morning home collection across Garhshankar and nearby villages.",
      },
      {
        title: "Transparent Lab Pricing",
        description:
          "The complete 6-marker panel is priced at ₹500 with reports within 24 hours and no hidden charges.",
      },
    ],
  },

  testDetails: {
    title: "About Liver Function Test (LFT)",
    description: [
      "A liver function test (LFT), also called a liver panel, is a group of blood tests that shows how well your liver is working. The liver filters your blood, makes bile for digestion and stores energy. Our LFT measures bilirubin (total, direct and indirect), SGOT (AST), SGPT (ALT) and alkaline phosphatase (ALP).",
      "Doctors order it for jaundice, upper abdominal discomfort, nausea, unexplained tiredness, long-term medicines, alcohol use, hepatitis exposure or known fatty liver. As a general guide for adults, SGOT is about 8 to 48 U/L, SGPT about 7 to 56 U/L, ALP about 44 to 147 U/L and total bilirubin 0.1 to 1.2 mg/dL, but ranges vary by lab, age and sex, so read your result against the range on your report. An LFT shows irritation or a blockage but does not name the cause, so your doctor reads it with your history and sometimes an ultrasound.",
    ],
    included: [
      "Serum Bilirubin Total",
      "Serum Bilirubin Direct (Conjugated)",
      "Serum Bilirubin Indirect (Unconjugated)",
      "SGOT / AST (Aspartate Aminotransferase)",
      "SGPT / ALT (Alanine Aminotransferase)",
      "Alkaline Phosphatase (ALP)",
    ],
  },

  preparation: {
    title: "Preparation for LFT Test",
    description:
      "A few simple steps help your liver numbers reflect your normal baseline.",
    items: [
      {
        title: "8-10 Hours Fasting Advised",
        description:
          "Our lab advises an overnight fast of 8 to 10 hours, with plain water allowed. Some doctors do not require fasting for an LFT, so if yours has said a non-fasting test is fine, follow their advice and tell the technician. If your LFT is booked with sugar or lipid tests, follow the fasting rule for those too.",
      },
      {
        title: "Avoid Alcohol for 48 Hours",
        description:
          "Do not drink alcohol for at least 48 hours before the test, as it can temporarily raise liver enzymes.",
      },
      {
        title: "Tell Us About Medicines & Supplements",
        description:
          "Many medicines, painkillers, antibiotics and herbal supplements affect the liver. Do not stop any medicine on your own, and tell the technician and your doctor what you take.",
      },
    ],
  },

  bookingProcess: {
    title: "How to Book Your LFT Test",
    description:
      "A simple four-step process for a centre visit or home collection in Garhshankar.",
    steps: [
      {
        title: "Request Appointment",
        description:
          "View pricing and request a slot online, call +91 89680-38602, or message us on WhatsApp.",
      },
      {
        title: "Blood Sample Collection",
        description:
          "Visit our centre opposite Civil Hospital, or request free home collection and confirm a morning slot.",
      },
      {
        title: "Partner Laboratory Processing",
        description:
          "Your blood sample is processed at a partner laboratory for bilirubin and liver enzymes.",
      },
      {
        title: "Receive Digital Report",
        description:
          "Get your report within 24 hours on WhatsApp and email and review it with your doctor.",
      },
    ],
  },

  pricePreview: {
    title: "Liver Function Test Price",
    description:
      "See the transparent price for the complete LFT panel in Garhshankar and the packages that include it.",
    price: 500,
    priceUrl: "/prices/lft-test-price-garhshankar",
    secondaryPriceUrl: "/blogs/liver-damage-fatty-liver-symptoms-lft-guide",
    secondaryPriceLabel: "Read Liver Symptoms & LFT Guide",
  },

  relatedTests: [
    "lipid-profile",
    "blood-sugar-test",
    "kidney-function-test",
    "cbc-test",
    "thyroid-profile",
    "vitamin-b12-test",
  ],

  faq: {
    title: "Frequently Asked Questions",
    description:
      "Clear answers about the liver function test, its normal range, fasting and what your report means.",
    items: [
      {
        question: "What is an LFT test, and what does it include?",
        answer:
          "LFT stands for liver function test. It is a blood panel that shows how well your liver is working. Our LFT reports bilirubin (total, direct and indirect), SGOT, SGPT and ALP. Panels differ between labs, and a common list of seven markers also includes albumin and total protein, with GGT sometimes added. If your doctor has advised albumin, protein, GGT or only a single value such as SGPT, contact us on WhatsApp or phone (+91 89680-38602) before booking.",
      },
      {
        question: "What is the normal range of a liver function test?",
        answer:
          "For adults, typical values are SGOT about 8 to 48 U/L, SGPT about 7 to 56 U/L, ALP about 44 to 147 U/L, total bilirubin 0.1 to 1.2 mg/dL and direct bilirubin up to about 0.3 mg/dL. Enzymes are reported in U/L and bilirubin in mg/dL. Many labs print a lower upper limit, nearer 40 U/L for SGOT and SGPT, and some give separate ranges for men and women, so compare your result with the reference range on your own report.",
      },
      {
        question: "Is fasting required for an LFT, and can I eat or drink before it?",
        answer:
          "Our lab advises 8 to 10 hours of fasting, usually overnight, because a recent meal can slightly change a few values, such as ALP after a fatty meal. Plain water is allowed. Some doctors accept a non-fasting LFT, so follow your doctor's advice and tell us if you could not fast. If you are also booking a fasting sugar or lipid profile, follow the 8 to 12 hour rule for those tests.",
      },
      {
        question: "What should I avoid before a liver blood test?",
        answer:
          "Avoid alcohol for 48 hours and very fatty meals the night before. Do not stop prescribed medicines on your own, but tell the technician about every medicine, painkiller and herbal supplement, since many of them affect liver values.",
      },
      {
        question: "What happens if my LFT is high?",
        answer:
          "A high LFT means one or more liver markers are above range, which can happen with fatty liver, viral hepatitis, alcohol, some medicines or a bile duct problem. A report alone does not give the cause, so your doctor will look at the pattern, your symptoms and often an ultrasound. Our liver guide explains common patterns, and yellow eyes, dark urine, severe abdominal pain or repeated vomiting need urgent care.",
      },
      {
        question: "Can an LFT detect fatty liver?",
        answer:
          "An LFT can hint at it, because SGPT is often raised, but it cannot confirm it and can even be normal in fatty liver. Doctors confirm fatty liver with an ultrasound or other scans, so LFT and ultrasound are often used together.",
      },
      {
        question: "Is an LFT a kidney test?",
        answer:
          "No. LFT checks the liver. Kidney health is checked with a kidney function test (KFT or RFT), which is a separate panel. Doctors often order liver, kidney and lipid tests together in a routine checkup.",
      },
      {
        question: "Why do doctors order an LFT?",
        answer:
          "Common reasons are jaundice, tiredness, nausea, upper abdominal pain, checking the effect of long-term medicines, alcohol use, hepatitis exposure, known fatty liver, and routine health checkups or pre-surgery evaluation.",
      },
      {
        question: "How is the LFT done, how long does the report take, and is home collection available?",
        answer:
          "A trained technician draws a small blood sample, which takes only a few minutes. Reports are ready within 24 hours on WhatsApp and email. Free home sample collection is available across Garhshankar and nearby villages, so please call to confirm a morning slot. The LFT is priced at ₹500, and the price page lists packages that include it.",
      },
    ],
  },

  cta: {
    title: "Book Your Liver Function Test Today",
    description:
      "Get accurate liver enzyme and bilirubin results with free home collection in Garhshankar and reports within 24 hours.",
    highlights: [
      "Complete 6-Marker LFT Panel",
      "Free Home Collection",
      "Reports Within 24 Hours",
    ],
    price: "500",
    priceText: "Comprehensive LFT panel for only ₹500.",
    bookingUrl: "/prices/lft-test-price-garhshankar",
    phone: "+918968038602",
    buttonText: "View Price & Book",
  },
},

{
  slug: "bilirubin-total",
  name: "Serum Bilirubin Total",
  shortName: "Total Bilirubin",
  category: "Liver Function",
  organ: "Liver",
  sampleType: "Blood",
  parameterCount: 1,
  fasting: false,
  homeCollection: true,
  popular: false,
  description:
    "Measures total bilirubin to assess liver function and jaundice.",
  price: 100,
  reportTime: "24 hours",
   status:"draft"
},

{
  slug: "bilirubin-direct",
  name: "Serum Bilirubin Direct",
  shortName: "Direct Bilirubin",
  category: "Liver Function",
  organ: "Liver",
  sampleType: "Blood",
  parameterCount: 1,
  fasting: false,
  homeCollection: true,
  popular: false,
  description:
    "Measures direct bilirubin to diagnose liver and bile duct disorders.",
  price: 100,
  reportTime: "24 hours",
   status:"draft"
},

{
  slug: "bilirubin-indirect",
  name: "Serum Bilirubin Indirect",
  shortName: "Indirect Bilirubin",
  category: "Liver Function",
  organ: "Liver",
  sampleType: "Blood",
  parameterCount: 1,
  fasting: false,
  homeCollection: true,
  popular: false,
  description:
    "Measures indirect bilirubin to evaluate hemolysis and liver disease.",
  price: 100,
  reportTime: "24 hours",
   status:"draft"
},

{
  slug: "sgot-test",
  name: "SGOT (AST)",
  shortName: "SGOT",
  category: "Liver Function",
  organ: "Liver",
  sampleType: "Blood",
  parameterCount: 1,
  fasting: false,
  homeCollection: true,
  popular: true,
  description:
    "Measures AST enzyme to detect liver and muscle injury.",
  price: 120,
  reportTime: "24 hours",
   status:"draft"
},

{
  slug: "sgpt-test",
  name: "SGPT (ALT)",
  shortName: "SGPT",
  category: "Liver Function",
  organ: "Liver",
  sampleType: "Blood",
  parameterCount: 1,
  fasting: false,
  homeCollection: true,
  popular: true,
  description:
    "Measures ALT enzyme to evaluate liver inflammation and damage.",
  price: 120,
  reportTime: "24 hours",
   status:"draft"
},

{
  slug: "alkaline-phosphatase-test",
  name: "Alkaline Phosphatase",
  shortName: "ALP",
  category: "Liver Function",
  organ: "Liver",
  sampleType: "Blood",
  parameterCount: 1,
  fasting: false,
  homeCollection: true,
  popular: false,
  description:
    "Measures ALP enzyme to assess liver, bile duct and bone disorders.",
  price: 100,
  reportTime: "24 hours",
   status:"draft"
},
// =========================
// SEROLOGY
// =========================

{
  slug: "widal-test",
  name: "Widal Test",
  shortName: "Widal",
  category: "Serology",
  organ: "Immune System",
  sampleType: "Blood",
  parameterCount: 1,
  fasting: false,
  homeCollection: true,
  popular: true,
  description:
    "Widal test detects antibodies against Salmonella Typhi bacteria in your blood to help diagnose typhoid fever.",
  price: 50,
  reportTime: "24 hours",
  status: "published",

seo: {
  title: "Widal Test: Normal Range, Positive Meaning & Price",
  description:
    "Widal test normal range, 1:80 and 1:160 meaning, typhoid positive result explained. Free home collection across Garhshankar, no fasting. Book at Bhangal Lab.",
  keywords: [
    "widal test",
    "widal test normal range",
    "widal test positive means",
    "widal test 1:80 meaning",
    "widal test 1:160 meaning",
    "widal test report time",
    "typhidot vs widal test",
    "s typhi o s typhi h",
    "typhoid test",
  ],
},

  hero: {
    badge: "Home Sample Collection Available",
    title: "Widal Test: Normal Range, Positive Meaning & Typhoid Screening",
description:
  "Understand your Widal test result: normal range, what 1:80 and 1:160 mean, and what a positive result indicates. Book a Widal test in Garhshankar for ₹50 with home sample collection, no fasting and digital reports on WhatsApp.",
  image: "/tests/widal.webp",
    imageAlt: "Widal Test - Typhoid Fever Antibody Test",
    reportTime: "24 hours",
    homeCollection: "Available",
    trustPoints: [
      "Professional Sample Collection",
      "Digital Reports",
      "Affordable Widal Test Price",
      "Quality-Controlled Testing",
    ],
    bookButton: "Book Widal Test",
    bookingUrl: "/prices/widal-test-price-garhshankar",
    phone: "+918968038602",
  },
  resultGuide: {
  title: "Widal Test Normal Range & Result Meaning",
  description:
    "Widal results are reported as titres (such as 1:80 or 1:160) for the O and H antigens. This is how they are commonly interpreted. Reference ranges vary by lab and region, so always read your result with your doctor.",
  rows: [
    { titre: "Below 1:80", meaning: "Usually considered normal or not significant" },
    { titre: "1:80", meaning: "Borderline; interpreted with symptoms and how long the fever has lasted" },
    { titre: "1:160 or higher", meaning: "Suggestive of typhoid, especially when the O titre is raised" },
    { titre: "Rising on a repeat test (after 7–10 days)", meaning: "The most reliable sign of active infection" },
  ],
  note:
    "Past infection, typhoid vaccination and earlier antibiotics can all affect titres. Widal alone does not confirm typhoid, so your doctor may also advise a Typhidot test, blood culture or CBC.",
},

  quickFacts: {
    sample: "Blood Sample",
    reportTime: "24 hours",
    fasting: "Not Required",
    homeCollection: "Available",
    ageGroup: "Adults & Children",
  },

  whyChooseUs: {
    title: "Why Choose Our Widal Test Service?",
    description:
      "Get a reliable Widal test near you with convenient booking, professional sample collection, and easy access to digital reports.",
    items: [
      {
        title: "Professional Sample Collection",
        description:
          "Samples are collected using proper procedures for a comfortable testing experience.",
      },
      {
        title: "Quality Testing Process",
        description:
          "Your Widal test sample is handled carefully and processed for clear results.",
      },
      {
        title: "Reports Within 24 Hours",
        description:
          "Receive your Widal test report conveniently after completion of testing.",
      },
      {
        title: "Home Collection Available",
        description:
          "Book Widal test home sample collection from your home at a convenient time.",
      },
    ],
  },

  testDetails: {
    title: "About Widal Test (Typhoid Fever Screening)",
    description: [
      "The Widal test detects antibodies (agglutinins) produced by the body against Salmonella Typhi and Salmonella Paratyphi bacteria, which cause typhoid fever. It measures two main antigens — 'O' (somatic) and 'H' (flagellar) — and reports results as a titre, such as 1:80 or 1:160.",
      "This test helps healthcare professionals identify a probable typhoid infection, especially in areas where typhoid is common, and is often ordered alongside CBC when a patient has persistent fever.",
    ],
    included: [
      "S. Typhi O Antibody Titre",
      "S. Typhi H Antibody Titre",
      "S. Paratyphi AH Titre",
      "S. Paratyphi BH Titre",
    ],
  },

  preparation: {
    title: "Preparation Before Widal Test",
    description:
      "Follow these simple instructions before your Widal test to ensure a smooth sample collection experience.",
    items: [
      {
        title: "Widal Test Fasting Requirement",
        description:
          "Fasting is not required for a Widal Test. Follow your healthcare provider's instructions if additional tests are included.",
      },
      {
        title: "Best Timing",
        description:
          "The test is usually most reliable after the first week of fever onset, when antibody levels rise. Your doctor may recommend a repeat test to confirm a rising titre.",
      },
      {
        title: "Inform About Medications",
        description:
          "Inform the healthcare professional about any antibiotics or medicines you are taking, as prior antibiotic use can affect results.",
      },
    ],
  },

  bookingProcess: {
    title: "How to Book Your Widal Test",
    description:
      "Book your Widal test easily with a simple process and get your sample collected at your preferred time.",
    steps: [
      {
        title: "Book Test",
        description:
          "Choose your Widal test and submit your booking request online or contact our team.",
      },
      {
        title: "Sample Collection",
        description:
          "Our trained professional collects the sample safely from your location.",
      },
      {
        title: "Laboratory Testing",
        description:
          "Your sample is processed using standard laboratory procedures.",
      },
      {
        title: "Receive Report",
        description:
          "Get your digital Widal test report after the test is completed.",
      },
    ],
  },

  pricePreview: {
    title: "Widal Test Price",
    description:
      "Check the latest Widal test price near you and book your test with convenient home sample collection.",
    price: 50,
    priceUrl: "/prices/widal-test-price-garhshankar",
    secondaryPriceUrl: "/prices/typhoid-test-price-garhshankar",
    secondaryPriceLabel: "Typhoid test price",
  },

  relatedTests: [
    "typhidot-test",
    "cbc-test",
    "esr-test",
    "crp-quantitative-test",
    "vdrl-test",
    "blood-group-test",
  ],

  faq: {
    title: "Frequently Asked Questions",
    description:
      "Find answers to common questions about the Widal test, its price, results, and booking.",
    items: [
      {
        question: "What does a Widal test check for?",
        answer:
          "A Widal test checks for antibodies against Salmonella Typhi and Paratyphi bacteria in the blood, helping diagnose typhoid fever.",
      },
      {
        question: "What does Widal test positive mean?",
        answer:
          "A positive Widal test means antibodies against typhoid-causing bacteria were detected above the normal threshold. A single positive result should be interpreted alongside symptoms, titre level, and sometimes a repeat test, since past infection or vaccination can also raise titres.",
      },
      {
        question: "What is the normal range for a Widal test?",
        answer:
          "A titre below 1:80 is generally considered normal or negative in most regions. A titre of 1:160 or higher, especially when rising on a repeat test, is more suggestive of active typhoid infection. Reference ranges can vary by region and lab.",
      },
      {
        question: "What is the difference between Widal and Typhidot test?",
        answer:
          "Widal detects antibody titres and is more affordable but can give false positives from past exposure. Typhidot detects specific IgM and IgG antibodies and is generally faster and more specific for a current infection.",
      },
      {
        question: "Is fasting required for a Widal test?",
        answer:
          "No, fasting is not required for a Widal test. You can eat and drink normally before your sample is collected.",
      },
      {
        question: "How long does it take to receive the Widal test report?",
        answer:
          "Widal test reports are usually available within 24 hours after sample collection and laboratory processing.",
      },
      {
        question: "Is home sample collection available for Widal test?",
        answer:
          "Yes, home sample collection is available for the Widal test. You can book an appointment and choose a convenient collection time.",
      },
      {
        question: "What is the Widal test price?",
        answer:
         "Widal test price starts from ₹50 at Bhangal Lab, Garhshankar, with free home sample collection."
      },
    ],
  },

  cta: {
    title: "Book Your Widal Test Today",
    description:
      "Get convenient sample collection, reliable typhoid screening, and easy access to your reports.",
    highlights: [
      "Home Sample Collection Available",
      "Reports Within 24 Hours",
      "Professional Collection Process",
    ],
    price: "50",
    priceText: "Check detailed Widal test pricing and booking options.",
    bookingUrl: "/prices/widal-test-price-garhshankar",
    phone: "+918968038602",
    buttonText: "Book Widal Test",
  },
},

{
  slug: "typhidot-test",
  name: "Typhidot Test",
  shortName: "Typhidot",
  category: "Serology",
  organ: "Immune System",
  sampleType: "Blood",
  parameterCount: 1,
  fasting: false,
  homeCollection: true,
  popular: true,
  description:
    "Typhidot test detects IgM and IgG antibodies against Salmonella Typhi in your blood for accurate, rapid typhoid diagnosis.",
  price: 400,
  reportTime: "24 hours",
  status: "published",

  seo: {
    title: "Typhidot Test - Price, IgM IgG Meaning | Book Now",
    // 55 chars
    description:
      "Book a Typhidot test for accurate typhoid diagnosis with home sample collection. Check Typhidot test price and reports within 24 hours.",
    // 139 chars
    keywords: [
      "typhidot test",
      "typhidot test price",
      "typhidot test near me",
      "typhidot igm positive means",
      "typhidot igg positive means",
      "what is typhidot test",
      "widal vs typhidot test",
      "typhidot test accuracy",
      "typhoid igm igg test",
      "typhidot test cost",
    ],
  },

  hero: {
    badge: "Home Sample Collection Available",
    title: "Typhidot Test - Rapid Typhoid Diagnosis",
    description:
      "Book a Typhidot Test near you with reports within 24 hours, professional sample collection, and convenient home collection services. Check Typhidot test price and book online.",
    image: "/tests/typhidot.webp",
    imageAlt: "Typhidot Test - IgM IgG Typhoid Antibody Test",
    reportTime: "24 hours",
    homeCollection: "Available",
    trustPoints: [
      "Professional Sample Collection",
      "Digital Reports",
      "IgM & IgG Antibody Screening",
      "Quality-Controlled Testing",
    ],
    bookButton: "Book Typhidot Test",
    bookingUrl: "/prices/typhoid-test-price-garhshankar",
    phone: "+918968038602",
  },

  quickFacts: {
    sample: "Blood Sample",
    reportTime: "24 hours",
    fasting: "Not Required",
    homeCollection: "Available",
    ageGroup: "Adults & Children",
  },

  whyChooseUs: {
    title: "Why Choose Our Typhidot Test Service?",
    description:
      "Get a reliable Typhidot test near you with convenient booking, professional sample collection, and easy access to digital reports.",
    items: [
      {
        title: "Professional Sample Collection",
        description:
          "Samples are collected using proper procedures for a comfortable testing experience.",
      },
      {
        title: "Quality Testing Process",
        description:
          "Your Typhidot test sample is handled carefully and processed for clear results.",
      },
      {
        title: "Reports Within 24 Hours",
        description:
          "Receive your Typhidot test report conveniently after completion of testing.",
      },
      {
        title: "Home Collection Available",
        description:
          "Book Typhidot test home sample collection from your home at a convenient time.",
      },
    ],
  },

  testDetails: {
    title: "About Typhidot Test (IgM & IgG Typhoid Antibody Test)",
    description: [
      "The Typhidot test is a rapid, dot-based immunoassay that detects specific IgM and IgG antibodies produced against the Salmonella Typhi outer membrane protein. IgM antibodies indicate a current, recent infection, while IgG antibodies can indicate either a current infection or past exposure.",
      "This test helps healthcare professionals confirm typhoid fever with greater specificity than Widal, and is often preferred when a doctor needs a faster, more accurate result for a patient with persistent fever.",
    ],
    included: [
      "S. Typhi IgM Antibody Detection",
      "S. Typhi IgG Antibody Detection",
    ],
  },

  preparation: {
    title: "Preparation Before Typhidot Test",
    description:
      "Follow these simple instructions before your Typhidot test to ensure a smooth sample collection experience.",
    items: [
      {
        title: "Typhidot Test Fasting Requirement",
        description:
          "Fasting is not required for a Typhidot Test. Follow your healthcare provider's instructions if additional tests are included.",
      },
      {
        title: "Best Timing",
        description:
          "The test is typically most accurate after the first few days of fever onset, once IgM antibodies have developed.",
      },
      {
        title: "Inform About Medications",
        description:
          "Inform the healthcare professional about any antibiotics or medicines you are taking, as prior treatment can affect antibody detection.",
      },
    ],
  },

  bookingProcess: {
    title: "How to Book Your Typhidot Test",
    description:
      "Book your Typhidot test easily with a simple process and get your sample collected at your preferred time.",
    steps: [
      {
        title: "Book Test",
        description:
          "Choose your Typhidot test and submit your booking request online or contact our team.",
      },
      {
        title: "Sample Collection",
        description:
          "Our trained professional collects the sample safely from your location.",
      },
      {
        title: "Laboratory Testing",
        description:
          "Your sample is processed using standard rapid immunoassay procedures.",
      },
      {
        title: "Receive Report",
        description:
          "Get your digital Typhidot test report after the test is completed.",
      },
    ],
  },

  pricePreview: {
    title: "Typhidot Test Price",
    description:
      "Check the latest Typhidot test price near you and book your test with convenient home sample collection.",
    price: 400,
    priceUrl: "/prices/typhoid-test-price-garhshankar",
    secondaryPriceUrl: "/prices/widal-test-price-garhshankar",
    secondaryPriceLabel: "Widal test price",
  },

  relatedTests: [
    "widal-test",
    "cbc-test",
    "esr-test",
    "crp-quantitative-test",
    "vdrl-test",
    "blood-group-test",
  ],

  faq: {
    title: "Frequently Asked Questions",
    description:
      "Find answers to common questions about the Typhidot test, its price, results, and booking.",
    items: [
      {
        question: "What does a Typhidot test check for?",
        answer:
          "A Typhidot test checks for specific IgM and IgG antibodies against Salmonella Typhi, helping confirm typhoid fever with higher accuracy than titre-based tests.",
      },
      {
        question: "What does Typhidot IgM positive mean?",
        answer:
          "A positive Typhidot IgM result indicates a current or recent typhoid infection, since IgM antibodies typically appear early in the illness and decline as it resolves.",
      },
      {
        question: "What does Typhidot IgG positive mean?",
        answer:
          "A positive Typhidot IgG result can indicate either an ongoing infection or a past exposure to typhoid, since IgG antibodies persist longer. Doctors usually interpret it alongside the IgM result and symptoms.",
      },
      {
        question: "What is the difference between Widal and Typhidot test?",
        answer:
          "Widal measures antibody titres and is more affordable but can give false positives from past exposure. Typhidot detects specific IgM and IgG antibodies, offering faster and more specific results for a current infection, at a higher cost.",
      },
      {
        question: "Is fasting required for a Typhidot test?",
        answer:
          "No, fasting is not required for a Typhidot test. You can eat and drink normally before your sample is collected.",
      },
      {
        question: "How long does it take to receive the Typhidot test report?",
        answer:
          "Typhidot test reports are usually available within 24 hours after sample collection and laboratory processing.",
      },
      {
        question: "Is home sample collection available for Typhidot test?",
        answer:
          "Yes, home sample collection is available for the Typhidot test. You can book an appointment and choose a convenient collection time.",
      },
      {
        question: "What is the Typhidot test price?",
        answer:
          "You can check the latest Typhidot test price on our pricing page and book online with home sample collection.",
      },
    ],
  },

  cta: {
    title: "Book Your Typhidot Test Today",
    description:
      "Get convenient sample collection, accurate typhoid confirmation, and easy access to your reports.",
    highlights: [
      "Home Sample Collection Available",
      "Reports Within 24 Hours",
      "IgM & IgG Antibody Screening",
    ],
    price: "400",
    priceText: "Check detailed Typhidot test pricing and booking options.",
    bookingUrl: "/prices/typhoid-test-price-garhshankar",
    phone: "+918968038602",
    buttonText: "Book Typhidot Test",
  },
},

// {
//   slug: "crp-test",
//   name: "C-Reactive Protein",
//   shortName: "CRP",
//   category: "Serology",
//   organ: "Immune System",
//   sampleType: "Blood",
//   parameterCount: 1,
//   fasting: false,
//   homeCollection: true,
//   popular: true,
//   description:
//     "Measures inflammation in the body caused by infections, autoimmune disorders or tissue injury.",
//   price: 200,
//   reportTime: "24 Hours",
// },

{
  slug: "crp-quantitative-test",
  name: "C-Reactive Protein Quantitative",
  shortName: "CRP Quantitative",
  category: "Serology",
  organ: "Immune System",
  sampleType: "Blood",
  parameterCount: 1,
  fasting: false,
  homeCollection: true,
  popular: false,
  description:
    "Provides an exact CRP value to evaluate inflammation severity and monitor treatment.",
  price: 400,
  reportTime: "24 hours",
   status:"draft"
},

// {
//   slug: "aso-test",
//   name: "Anti Streptolysin O",
//   shortName: "ASO",
//   category: "Serology",
//   organ: "Immune System",
//   sampleType: "Blood",
//   parameterCount: 1,
//   fasting: false,
//   homeCollection: true,
//   popular: false,
//   description:
//     "Detects antibodies produced after Streptococcus infection to help diagnose rheumatic fever.",
//   price: 200,
//   reportTime: "24 Hours",
// },

{
  slug: "aso-quantitative-test",
  name: "Anti Streptolysin O Quantitative",
  shortName: "ASO Quantitative",
  category: "Serology",
  organ: "Immune System",
  sampleType: "Blood",
  parameterCount: 1,
  fasting: false,
  homeCollection: true,
  popular: false,
  description:
    "Measures ASO antibody concentration to evaluate recent streptococcal infection.",
  price: 400,
  reportTime: "24 hours",
   status:"draft"
},

{
  slug: "vdrl-test",
  name: "VDRL Test",
  shortName: "VDRL",
  category: "Serology",
  organ: "Immune System",
  sampleType: "Blood",
  parameterCount: 1,
  fasting: false,
  homeCollection: true,
  popular: true,
  description:
    "Screening test used for the detection of syphilis infection.",
  price: 150,
  reportTime: "24 hours",
   status:"draft"
},

{
  slug: "hiv-1-2-test",
  name: "HIV I & II Test",
  shortName: "HIV I & II",
  category: "Serology",
  organ: "Immune System",
  sampleType: "Blood",
  parameterCount: 1,
  fasting: false,
  homeCollection: true,
  popular: true,
  description:
    "Detects antibodies against HIV Type 1 and Type 2 viruses.",
  price: 300,
  reportTime: "24 hours",
   status:"draft"
},

{
  slug: "hbsag-test",
  name: "HBsAg Test",
  shortName: "HBsAg",
  category: "Serology",
  organ: "Liver",
  sampleType: "Blood",
  parameterCount: 1,
  fasting: false,
  homeCollection: true,
  popular: true,
  description:
    "Detects Hepatitis B surface antigen for early diagnosis of Hepatitis B infection.",
  price: 200,
  reportTime: "24 hours",
   status:"draft"
},

{
  slug: "hcv-test",
  name: "Hepatitis C Virus Test",
  shortName: "HCV",
  category: "Serology",
  organ: "Liver",
  sampleType: "Blood",
  parameterCount: 1,
  fasting: false,
  homeCollection: true,
  popular: true,
  description:
    "Detects antibodies against Hepatitis C virus to diagnose HCV infection.",
  price: 350,
  reportTime: "24 hours",
   status:"draft"
},

{
  slug: "blood-group-test",
  name: "Blood Group Test",
  shortName: "Blood Group",
  category: "Blood Test",
  organ: "Blood",
  sampleType: "Blood",
  parameterCount: 1,
  fasting: false,
  homeCollection: true,
  popular: true,
  description:
    "Determines ABO and Rh blood group for transfusion and medical purposes.",
  price: 50,
  reportTime: "24 hours",
   status:"draft"
},

{
  slug: "mantoux-test",
  name: "Mantoux Test",
  shortName: "Mantoux",
  category: "Serology",
  organ: "Immune System",
  sampleType: "Skin Test",
  parameterCount: 1,
  fasting: false,
  homeCollection: false,
  popular: false,
  description:
    "Screening test used to detect tuberculosis (TB) infection.",
  price: 200,
  reportTime: "24 hours",
   status:"draft"
},

// {
//   slug: "ra-factor-test",
//   name: "RA Factor Test",
//   shortName: "RA Factor",
//   category: "Serology",
//   organ: "Immune System",
//   sampleType: "Blood",
//   parameterCount: 1,
//   fasting: false,
//   homeCollection: true,
//   popular: true,
//   description:
//     "Detects rheumatoid factor antibodies used in the diagnosis of rheumatoid arthritis.",
//   price: 200,
//   reportTime: "24 Hours",
// },

{
  slug: "ra-factor-quantitative-test",
  name: "RA Factor Quantitative",
  shortName: "RA Quantitative",
  category: "Serology",
  organ: "Immune System",
  sampleType: "Blood",
  parameterCount: 1,
  fasting: false,
  homeCollection: true,
  popular: false,
  description:
    "Measures rheumatoid factor concentration for diagnosis and monitoring of autoimmune disorders.",
  price: 400,
  reportTime: "24 hours",
   status:"draft"
},

// =========================
// ELECTROLYTES
// =========================

{
  slug: "electrolyte-profile",
  name: "Electrolyte Profile",
  shortName: "Electrolytes",
  category: "Electrolytes",
  organ: "Electrolytes",
  sampleType: "Blood",
  parameterCount: 4,
  fasting: false,
  homeCollection: true,
  popular: true,
  description:
    "Measures essential electrolytes to assess hydration, kidney function and acid-base balance.",
  price: 600,
  reportTime: "24 hours",
   status:"draft"
},

{
  slug: "serum-sodium",
  name: "Serum Sodium",
  shortName: "Sodium",
  category: "Electrolytes",
  organ: "Electrolytes",
  sampleType: "Blood",
  parameterCount: 1,
  fasting: false,
  homeCollection: true,
  popular: false,
  description:
    "Measures sodium levels to evaluate hydration and electrolyte balance.",
  price: 150,
  reportTime: "24 hours",
   status:"draft"
},

{
  slug: "serum-potassium",
  name: "Serum Potassium",
  shortName: "Potassium",
  category: "Electrolytes",
  organ: "Electrolytes",
  sampleType: "Blood",
  parameterCount: 1,
  fasting: false,
  homeCollection: true,
  popular: false,
  description:
    "Measures potassium levels to assess muscle, nerve and heart function.",
  price: 150,
  reportTime: "24 hours",
   status:"draft"
},

{
  slug: "serum-chloride",
  name: "Serum Chloride",
  shortName: "Chloride",
  category: "Electrolytes",
  organ: "Electrolytes",
  sampleType: "Blood",
  parameterCount: 1,
  fasting: false,
  homeCollection: true,
  popular: false,
  description:
    "Measures chloride levels to monitor fluid and acid-base balance.",
  price: 150,
  reportTime: "24 hours",
   status:"draft"
},

{
  slug: "serum-calcium",
  name: "Serum Calcium",
  shortName: "Calcium",
  category: "Electrolytes",
  organ: "Bone",
  sampleType: "Blood",
  parameterCount: 1,
  fasting: false,
  homeCollection: true,
  popular: true,
  description:
    "Measures calcium levels to evaluate bone, muscle and nerve health.",
  price: 150,
  reportTime: "24 hours",
   status:"draft"
},

// =========================
// ENZYMES
// =========================

{
  slug: "serum-amylase",
  name: "Serum Amylase",
  shortName: "Amylase",
  category: "Enzyme Test",
  organ: "Pancreas",
  sampleType: "Blood",
  parameterCount: 1,
  fasting: false,
  homeCollection: true,
  popular: false,
  description:
    "Measures amylase enzyme levels to diagnose pancreatic disorders.",
  price: 500,
  reportTime: "24 hours",
   status:"draft"
},

{
  slug: "cpk-mb-test",
  name: "CPK-MB Test",
  shortName: "CPK-MB",
  category: "Cardiac Marker",
  organ: "Heart",
  sampleType: "Blood",
  parameterCount: 1,
  fasting: false,
  homeCollection: true,
  popular: true,
  description:
    "Measures cardiac muscle enzyme to help diagnose heart muscle injury.",
  price: 600,
  reportTime: "24 hours",
   status:"draft"
},

{
  slug: "troponin-t-test",
  name: "Troponin-T Test",
  shortName: "Trop-T",
  category: "Cardiac Marker",
  organ: "Heart",
  sampleType: "Blood",
  parameterCount: 1,
  fasting: false,
  homeCollection: true,
  popular: true,
  description:
    "Highly sensitive cardiac marker used for diagnosing heart attack.",
  price: 1200,
  reportTime: "24 hours",
   status:"draft"
},

{
  slug: "dengue-test",
  name: "Dengue Test",
  shortName: "Dengue",
  category: "Infectious Disease",
  organ: "Immune System",
  sampleType: "Blood",
  parameterCount: 3,
  fasting: false,
  homeCollection: true,
  popular: true,
  description:
    "Dengue test checks NS1 antigen and IgM/IgG antibodies in your blood to confirm dengue infection at the right stage of fever.",
  price: 600,
  reportTime: "24 hours",
  status: "published",

  seo: {
    title: "Dengue Test - NS1, IgG IgM Price & Report Guide",
    // 47 chars
    description:
      "Book a dengue test (NS1 antigen, IgM, IgG) with home sample collection. Know which test suits your fever day, price, and report time.",
    // 133 chars
    keywords: [
      "dengue test",
      "dengue ns1 antigen test",
      "dengue igm test",
      "dengue igg igm test",
      "dengue rapid test",
      "dengue test accuracy",
      "what is dengue test",
      "dengue test full form",
      "dengue fever test",
      "dengue blood test",
    ],
  },

  hero: {
    badge: "Home Sample Collection Available",
    title: "Dengue Test - NS1 Antigen, IgM & IgG",
    description:
      "Book a dengue test near you with professional sample collection, digital reports, and home collection. One blood sample checks for both early virus markers and antibodies.",
    image: "/tests/dengue.webp",
    imageAlt: "Dengue Test - NS1 Antigen, IgM and IgG Blood Test",
    reportTime: "24 hours",
    homeCollection: "Available",
    trustPoints: [
      "NS1 + IgM + IgG Covered",
      "Professional Sample Collection",
      "Digital Reports",
      "Quality-Controlled Testing",
    ],
    bookButton: "Book Dengue Test",
    bookingUrl: "/prices/dengue-test-price-garhshankar",
    phone: "+918968038602",
  },

  quickFacts: {
    sample: "Blood Sample",
    reportTime: "24 hours",
    fasting: "Not Required",
    homeCollection: "Available",
    ageGroup: "Adults & Children",
  },

  whyChooseUs: {
    title: "Why Choose Our Dengue Test Service?",
    description:
      "Get a dengue test near you without waiting in a crowded hospital queue, with trained staff and reports delivered digitally.",
    items: [
      {
        title: "Early and Late Markers Together",
        description:
          "Testing NS1 and antibodies together means a useful result whether you are on day 2 or day 7 of fever.",
      },
      {
        title: "Gentle Sample Collection",
        description:
          "Trained staff collect the sample carefully, which matters when you are already weak from fever.",
      },
      {
        title: "Digital Reports",
        description:
          "Receive your dengue report on WhatsApp and email within 24 hours so you can share it with your doctor.",
      },
      {
        title: "Home Collection Available",
        description:
          "Stay at home and rest while a technician collects your sample at a time that suits you.",
      },
    ],
  },

  testDetails: {
    title: "About Dengue Test (NS1 Antigen, IgM & IgG)",
    description: [
      "Dengue is a viral infection spread by Aedes mosquitoes. The dengue test looks for two kinds of evidence in one blood sample: the NS1 antigen, a viral protein that appears in blood from the first day of fever, and IgM and IgG antibodies, which your immune system produces as it fights the virus.",
      "Timing matters. NS1 is most useful in roughly the first five days of fever, IgM usually becomes detectable after about day five, and IgG rises later (or earlier in a repeat infection). Checking all three together lowers the chance of a missed result, whichever day you walk in.",
    ],
    included: [
      "Dengue NS1 Antigen",
      "Dengue IgM Antibody",
      "Dengue IgG Antibody",
    ],
  },

  preparation: {
    title: "Preparation Before Dengue Test",
    description:
      "No special preparation is needed, but a few details help your doctor read the report correctly.",
    items: [
      {
        title: "No Fasting Needed",
        description:
          "You can eat and drink normally. Staying hydrated is encouraged, especially if you have a fever.",
      },
      {
        title: "Note Your Fever Day",
        description:
          "Tell the technician how many days ago the fever started. The day of illness decides which marker is most reliable.",
      },
      {
        title: "Keep Earlier Reports Handy",
        description:
          "If you already have a CBC or platelet count from the last few days, keep it ready so the trend can be compared.",
      },
    ],
  },

  bookingProcess: {
    title: "How to Book Your Dengue Test",
    description:
      "Book in a few minutes and get your sample collected without leaving home if you prefer.",
    steps: [
      {
        title: "Book Test",
        description:
          "Request your dengue test online or call our team and mention how many days you have had fever.",
      },
      {
        title: "Sample Collection",
        description:
          "A trained technician collects a small blood sample at our lab or at your home.",
      },
      {
        title: "Laboratory Testing",
        description:
          "The sample is tested for NS1 antigen and IgM and IgG antibodies.",
      },
      {
        title: "Receive Report",
        description:
          "Get your digital dengue report on WhatsApp and email, then share it with your doctor.",
      },
    ],
  },

  pricePreview: {
    title: "Dengue Test Price",
    description:
      "See the current dengue test price and what is covered before you book, with no advance payment required.",
    price: 600,
    priceUrl: "/prices/dengue-test-price-garhshankar",
    secondaryPriceUrl: "/prices/typhoid-test-price-garhshankar",
    secondaryPriceLabel: "Typhoid test price",
  },

  relatedTests: [
    "platelet-count",
    "cbc-test",
    "esr-test",
    "mp-antigen-test",
    "widal-test",
    "typhidot-test",
    "chikungunya-igm-test",
  ],

  faq: {
    title: "Frequently Asked Questions",
    description:
      "Quick answers about the dengue test, how to read it, and when to get it done.",
    items: [
      {
        question: "What does a dengue test check for?",
        answer:
          "It checks for the dengue virus NS1 antigen and for IgM and IgG antibodies in your blood. Together they show whether you have a current or recent dengue infection.",
      },
      {
        question: "What is the difference between NS1, IgM and IgG?",
        answer:
          "NS1 is a viral protein that appears in the first few days of fever. IgM antibodies appear a few days later and point to a recent infection. IgG antibodies appear later still and can also reflect past exposure.",
      },
      {
        question: "After how many days of fever should I get a dengue test?",
        answer:
          "You can test from day one. NS1 works best in roughly the first five days, and antibody tests become more useful after about day five. If symptoms continue, your doctor may repeat the test.",
      },
      {
        question: "What does NS1 positive with IgM and IgG negative mean?",
        answer:
          "It usually means an early, active dengue infection, because the virus protein is present before antibodies have developed. Your doctor will guide next steps and may ask for a repeat CBC.",
      },
      {
        question: "Do I need a platelet count along with the dengue test?",
        answer:
          "A dengue test confirms infection, while a platelet count or CBC tracks how the illness is affecting your blood. Doctors often order both, and platelets may be rechecked every day or two.",
      },
      {
        question: "Is fasting required for a dengue test?",
        answer:
          "No. You can eat and drink normally before the sample is collected.",
      },
      {
        question: "How long does it take to receive the dengue test report?",
        answer:
          "Reports are usually ready within 24 hours of sample collection, and delivered digitally on WhatsApp and email.",
      },
      {
        question: "Is home sample collection available for the dengue test?",
        answer:
          "Yes. Home collection is available across Garhshankar and nearby villages, which is helpful when the patient is too unwell to travel.",
      },
      {
        question: "What is the dengue test price?",
        answer:
          "Check the current dengue test price on our pricing page. Booking needs no advance payment.",
      },
    ],
  },

  cta: {
    title: "Book Your Dengue Test Today",
    description:
      "One sample, three markers, and a digital report delivered within 24 hours to share with your doctor.",
    highlights: [
      "NS1 + IgM + IgG Covered",
      "Home Sample Collection Available",
      "Reports Within 24 Hours",
    ],
    price: "600",
    priceText: "Check detailed dengue test pricing and booking options.",
    bookingUrl: "/prices/dengue-test-price-garhshankar",
    phone: "+918968038602",
    buttonText: "Book Dengue Test",
  },
},

{
  slug: "chikungunya-igm-test",
  name: "Chikungunya IgM Test",
  shortName: "Chikungunya IgM",
  category: "Infectious Disease",
  organ: "Immune System",
  sampleType: "Blood",
  parameterCount: 1,
  fasting: false,
  homeCollection: true,
  popular: false,
  description:
    "Detects IgM antibodies against Chikungunya virus indicating recent infection.",
  price: 1400,
  reportTime: "24 hours",
   status:"draft"
},
// =========================
// URINE / STOOL / SPUTUM
// =========================

{
  slug: "urine-examination",
  name: "Urine Examination",
  shortName: "Urine Routine",
  category: "Urine Test",
  organ: "Kidney",
  sampleType: "Urine",
  parameterCount: 18,
  fasting: false,
  homeCollection: true,
  popular: true,
  description:
    "Routine urine examination used to detect urinary tract infections, kidney disorders, diabetes and other metabolic conditions.",
  price: 50,
  reportTime: "24 hours",
   status:"draft"
},

{
  slug: "semen-examination",
  name: "Semen Examination",
  shortName: "Semen Analysis",
  category: "Fertility Test",
  organ: "Reproductive System",
  sampleType: "Semen",
  parameterCount: 12,
  fasting: false,
  homeCollection: false,
  popular: false,
  description:
    "Comprehensive semen analysis to evaluate sperm count, motility, morphology and male fertility.",
  price: 250,
  reportTime: "24 hours",
   status:"draft"
},

{
  slug: "stool-examination",
  name: "Stool Examination",
  shortName: "Stool Routine",
  category: "Stool Test",
  organ: "Digestive System",
  sampleType: "Stool",
  parameterCount: 12,
  fasting: false,
  homeCollection: true,
  popular: true,
  description:
    "Microscopic and physical examination of stool to diagnose infections, parasites, digestive disorders and gastrointestinal diseases.",
  price: 350,
  reportTime: "24 hours",
   status:"draft"
},

{
  slug: "sputum-afb-test",
  name: "Sputum for AFB",
  shortName: "AFB Test",
  category: "Microbiology",
  organ: "Lungs",
  sampleType: "Sputum",
  parameterCount: 1,
  fasting: false,
  homeCollection: false,
  popular: true,
  description:
    "Detects Acid Fast Bacilli (AFB) in sputum for the diagnosis of tuberculosis (TB).",
  price: 300,
  reportTime: "24 hours",
   status:"draft"
},

{
  slug: "gram-stain-test",
  name: "Gram Stain",
  shortName: "Gram Stain",
  category: "Microbiology",
  organ: "General",
  sampleType: "Urine / Sputum / Pus / Body Fluid",
  parameterCount: 1,
  fasting: false,
  homeCollection: false,
  popular: false,
  description:
    "Microscopic staining test used to identify bacteria and guide the diagnosis of bacterial infections.",
  price: 300,
  reportTime: "24 hours",
   status:"draft"
},

];





export const testTheme = {
  Blood: {
    icon: FaDroplet,
    color: "red",
    iconBg: "bg-red-100",
    iconText: "text-red-600",
    badgeBg: "bg-red-50",
    badgeText: "text-red-700",
    cardBg: "bg-gradient-to-br from-red-50 via-white to-red-100",
    border: "hover:border-red-200",
    glow: "hover:shadow-red-100",
  },

  Heart: {
    icon: FaHeartPulse,
    color: "rose",
    iconBg: "bg-rose-100",
    iconText: "text-rose-600",
    badgeBg: "bg-rose-50",
    badgeText: "text-rose-700",
    cardBg: "bg-gradient-to-br from-rose-50 via-white to-rose-100",
    border: "hover:border-rose-200",
    glow: "hover:shadow-rose-100",
  },

  Kidney: {
    icon: GiKidneys,
    color: "cyan",
    iconBg: "bg-cyan-100",
    iconText: "text-cyan-600",
    badgeBg: "bg-cyan-50",
    badgeText: "text-cyan-700",
    cardBg: "bg-gradient-to-br from-cyan-50 via-white to-cyan-100",
    border: "hover:border-cyan-200",
    glow: "hover:shadow-cyan-100",
  },

  Liver: {
    icon: FaBottleDroplet,
    color: "emerald",
    iconBg: "bg-emerald-100",
    iconText: "text-emerald-600",
    badgeBg: "bg-emerald-50",
    badgeText: "text-emerald-700",
    cardBg: "bg-gradient-to-br from-emerald-50 via-white to-emerald-100",
    border: "hover:border-emerald-200",
    glow: "hover:shadow-emerald-100",
  },

  Thyroid: {
    icon: FaDna,
    color: "indigo",
    iconBg: "bg-indigo-100",
    iconText: "text-indigo-600",
    badgeBg: "bg-indigo-50",
    badgeText: "text-indigo-700",
    cardBg: "bg-gradient-to-br from-indigo-50 via-white to-indigo-100",
    border: "hover:border-indigo-200",
    glow: "hover:shadow-indigo-100",
  },

  Immune: {
    icon: FaShieldVirus,
    color: "orange",
    iconBg: "bg-orange-100",
    iconText: "text-orange-600",
    badgeBg: "bg-orange-50",
    badgeText: "text-orange-700",
    cardBg: "bg-gradient-to-br from-orange-50 via-white to-orange-100",
    border: "hover:border-orange-200",
    glow: "hover:shadow-orange-100",
  },

  "Immune System": {
    icon: FaShieldVirus,
    color: "orange",
    iconBg: "bg-orange-100",
    iconText: "text-orange-600",
    badgeBg: "bg-orange-50",
    badgeText: "text-orange-700",
    cardBg: "bg-gradient-to-br from-orange-50 via-white to-orange-100",
    border: "hover:border-orange-200",
    glow: "hover:shadow-orange-100",
  },

  Infection: {
    icon: FaVirus,
    color: "amber",
    iconBg: "bg-amber-100",
    iconText: "text-amber-600",
    badgeBg: "bg-amber-50",
    badgeText: "text-amber-700",
    cardBg: "bg-gradient-to-br from-amber-50 via-white to-amber-100",
    border: "hover:border-amber-200",
    glow: "hover:shadow-amber-100",
  },

  Nutrition: {
    icon: FaCapsules,
    color: "yellow",
    iconBg: "bg-yellow-100",
    iconText: "text-yellow-700",
    badgeBg: "bg-yellow-50",
    badgeText: "text-yellow-700",
    cardBg: "bg-gradient-to-br from-yellow-50 via-white to-yellow-100",
    border: "hover:border-yellow-200",
    glow: "hover:shadow-yellow-100",
  },

  Brain: {
    icon: FaBrain,
    color: "violet",
    iconBg: "bg-violet-100",
    iconText: "text-violet-600",
    badgeBg: "bg-violet-50",
    badgeText: "text-violet-700",
    cardBg: "bg-gradient-to-br from-violet-50 via-white to-violet-100",
    border: "hover:border-violet-200",
    glow: "hover:shadow-violet-100",
  },

  Bone: {
    icon: FaBone,
    color: "stone",
    iconBg: "bg-stone-100",
    iconText: "text-stone-600",
    badgeBg: "bg-stone-50",
    badgeText: "text-stone-700",
    cardBg: "bg-gradient-to-br from-stone-50 via-white to-stone-100",
    border: "hover:border-stone-200",
    glow: "hover:shadow-stone-100",
  },

  Pancreas: {
    icon: FaSyringe,
    color: "pink",
    iconBg: "bg-pink-100",
    iconText: "text-pink-600",
    badgeBg: "bg-pink-50",
    badgeText: "text-pink-700",
    cardBg: "bg-gradient-to-br from-pink-50 via-white to-pink-100",
    border: "hover:border-pink-200",
    glow: "hover:shadow-pink-100",
  },

  Lungs: {
    icon: GiLungs,
    color: "sky",
    iconBg: "bg-sky-100",
    iconText: "text-sky-600",
    badgeBg: "bg-sky-50",
    badgeText: "text-sky-700",
    cardBg: "bg-gradient-to-br from-sky-50 via-white to-sky-100",
    border: "hover:border-sky-200",
    glow: "hover:shadow-sky-100",
  },

  "Digestive System": {
    icon: GiStomach,
    color: "lime",
    iconBg: "bg-lime-100",
    iconText: "text-lime-700",
    badgeBg: "bg-lime-50",
    badgeText: "text-lime-700",
    cardBg: "bg-gradient-to-br from-lime-50 via-white to-lime-100",
    border: "hover:border-lime-200",
    glow: "hover:shadow-lime-100",
  },

  "Reproductive System": {
    icon: FaVenusMars,
    color: "fuchsia",
    iconBg: "bg-fuchsia-100",
    iconText: "text-fuchsia-600",
    badgeBg: "bg-fuchsia-50",
    badgeText: "text-fuchsia-700",
    cardBg: "bg-gradient-to-br from-fuchsia-50 via-white to-fuchsia-100",
    border: "hover:border-fuchsia-200",
    glow: "hover:shadow-fuchsia-100",
  },

  "General Health": {
    icon: FaNotesMedical,
    color: "blue",
    iconBg: "bg-blue-100",
    iconText: "text-blue-600",
    badgeBg: "bg-blue-50",
    badgeText: "text-blue-700",
    cardBg: "bg-gradient-to-br from-blue-50 via-white to-blue-100",
    border: "hover:border-blue-200",
    glow: "hover:shadow-blue-100",
  },

  General: {
    icon: FaStethoscope,
    color: "blue",
    iconBg: "bg-blue-100",
    iconText: "text-blue-600",
    badgeBg: "bg-blue-50",
    badgeText: "text-blue-700",
    cardBg: "bg-gradient-to-br from-blue-50 via-white to-blue-100",
    border: "hover:border-blue-200",
    glow: "hover:shadow-blue-100",
  },
  Electrolytes: {
  icon: FaBolt,
  color: "teal",
  iconBg: "bg-teal-100",
  iconText: "text-teal-600",
  badgeBg: "bg-teal-50",
  badgeText: "text-teal-700",
  cardBg: "bg-gradient-to-br from-teal-50 via-white to-teal-100",
  border: "hover:border-teal-200",
  glow: "hover:shadow-teal-100",
},
};

export const defaultTheme = {
  icon: FaVials,
  color: "slate",
  iconBg: "bg-slate-100",
  iconText: "text-slate-600",
  badgeBg: "bg-slate-100",
  badgeText: "text-slate-700",
  cardBg: "bg-gradient-to-br from-slate-50 via-white to-slate-100",
  border: "hover:border-slate-200",
  glow: "hover:shadow-slate-100",
};

export const ECG_PRICE = 199;

export const getTestPrice = (slug) => {
  const test = tests.find((t) => t.slug === slug);
  return test ? test.price : null;
};