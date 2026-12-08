// app/config/siteConfig.js

const PLACE_ID = "ChIJS4Ashzq_GjkRi0MEg4mJeDw";
const MAPS_QUERY = encodeURIComponent(
  "Bhangal Clinical Laboratories & ECG Center, Opposite Civil Hospital, Sri Anandpur Sahib Road, Garhshankar, Punjab 144527"
);

const businessHours = {
  monday: "07:30-20:00",
  tuesday: "07:30-20:00",
  wednesday: "07:30-20:00",
  thursday: "07:30-20:00",
  friday: "07:30-20:00",
  saturday: "08:30-17:30",
  sunday: "09:00-16:00",
};

const elderlyHours = {
  monday: "09:00-17:00",
  tuesday: "09:00-17:00",
  wednesday: "09:00-17:00",
  thursday: "09:00-17:00",
  friday: "09:00-17:00",
  saturday: "09:00-17:00",
  sunday: "09:00-17:00",
};

const formatTime24to12 = (timeStr) => {
  const [hStr, mStr] = timeStr.split(":");
  let h = Number(hStr);
  const suffix = h >= 12 ? "PM" : "AM";
  if (h === 0) h = 12;
  else if (h > 12) h -= 12;
  return `${h}:${mStr} ${suffix}`;
};

const formatRange = (rangeStr) => {
  const [opens, closes] = rangeStr.split("-");
  return `${formatTime24to12(opens)} – ${formatTime24to12(closes)}`;
};

const monFriDisplay = formatRange(businessHours.monday);
const satDisplay = formatRange(businessHours.saturday);
const sunDisplay = formatRange(businessHours.sunday);
const elderlyDisplay = formatRange(elderlyHours.monday);

export const SITE_CONFIG = {
  /* -------------------------------------------------------------------------- */
  /*                                Basic Details                               */
  /* -------------------------------------------------------------------------- */

  name: "Bhangal Clinical Laboratories & ECG Center",
  shortName: "Bhangal Lab",
  legalName: "Bhangal Clinical Laboratories & ECG Center",

  tagline: "Accurate Diagnostics. Trusted Care.",
  description:
    "Book blood tests, full body checkups, ECG, and free home sample collection in Garhshankar with Bhangal Clinical Laboratories & ECG Center. Walk-in testing at our Garhshankar centre and online reports.",

  keywords: [
    "Bhangal Clinical Laboratories",
    "ECG Center Garhshankar",
    "Blood Test Garhshankar",
    "Pathology Lab Garhshankar",
    "Diagnostic Centre Garhshankar",
    "Home Sample Collection",
    "CBC Test",
    "Thyroid Test",
    "Vitamin D Test",
    "HbA1c Test",
    "Full Body Checkup",
    "Health Packages",
    "ECG Test",
    "Blood Collection",
    "Diagnostic Lab Punjab",
  ],

  /* -------------------------------------------------------------------------- */
  /*                                  Website                                   */
  /* -------------------------------------------------------------------------- */

   url: "https://www.dkbhangallab.com", 
  domain: "dkbhangallab.com",

  language: "en-IN",
  locale: "en_IN",
  country: "India",

  /* -------------------------------------------------------------------------- */
  /*                                   Images                                   */
  /* -------------------------------------------------------------------------- */

  logo: "/logo.png",
  favicon: "/favicon.ico",

  ogImage: "/og-image.png",

  /* -------------------------------------------------------------------------- */
  /*                                  Contact                                   */
  /* -------------------------------------------------------------------------- */

  phone: "+918968038602",
  phoneFormatted: "+91 89680-38602",
  phoneDisplay: "+91 89680 38602",
  whatsapp: "918968038602",
  landLine: "01884-431040",
  landLineDial: "+911884431040",
  email: "dkbhangallab@gmail.com",

  bookingPhone: "+918968038602",

  /* -------------------------------------------------------------------------- */
  /*                                  Address                                   */
  /* -------------------------------------------------------------------------- */

  address: {
    line1: "Opposite Civil Hospital",
    street: "Sri Anandpur Sahib Road",
    city: "Garhshankar",
    district: "Hoshiarpur",
    state: "Punjab",
    postalCode: "144527",
    country: "India",
    formatted: "Opposite Civil Hospital, Sri Anandpur Sahib Road, Garhshankar, Distt. Hoshiarpur, Punjab – 144527",
    shortFormatted: "Opposite Civil Hospital, Garhshankar, Punjab 144527",
  },

  googleMaps: {
    direction: `https://www.google.com/maps/dir/?api=1&destination=${MAPS_QUERY}&destination_place_id=${PLACE_ID}`,
    mapsUrl: `https://www.google.com/maps/search/?api=1&query=${MAPS_QUERY}&query_place_id=${PLACE_ID}`,
    iframe: "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3412.2673743929913!2d76.1484061!3d31.213321!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391abf3a872c804b%3A0x3c7889898304438b!2sBhangal%20Clinical%20Laboratories%20%26%20ECG%20Garhshankar!5e0!3m2!1sen!2sin!4v1783939998979!5m2!1sen!2sin",
    review: `https://search.google.com/local/writereview?placeid=${PLACE_ID}`,
    place: "https://www.google.com/maps/place/?cid=4357383863182574475",
    placeId: PLACE_ID,
    cid: "4357383863182574475",
  },
  latitude: "31.213029370127114",
  longitude: "76.15008221349308",
  coordinates: {
    latitude: 31.213029370127114,
    longitude: 76.15008221349308,
  },
  geo: {
    latitude: 31.213029370127114,
    longitude: 76.15008221349308,
  },

  /* -------------------------------------------------------------------------- */
  /*                              Business Details                              */
  /* -------------------------------------------------------------------------- */

  businessType: "Medical Laboratory",

  priceRange: "₹₹",

  businessHours,

  elderlyHours,

  hoursDisplay: {
    monFri: monFriDisplay,
    saturday: satDisplay,
    sunday: sunDisplay,
    elderly: elderlyDisplay,
    inline: `Mon – Fri: ${monFriDisplay} | Saturday: ${satDisplay} | Sunday: ${sunDisplay}`,
    compact: `Mon–Fri: ${monFriDisplay}\nSat: ${satDisplay}\nSun: ${sunDisplay}`,
    elderlyLine: `Monday – Sunday: ${elderlyDisplay}`,
  },

  /* -------------------------------------------------------------------------- */
  /*                                 Services                                   */
  /* -------------------------------------------------------------------------- */

  services: [
    "Blood Tests",
    "Health Packages",
    "Full Body Checkup",
    "Home Sample Collection",
    "ECG",
    "Diabetes Tests",
    "CBC Test",
    "Thyroid Profile",
    "Vitamin Tests",
    "Liver Function Test",
    "Kidney Function Test",
    "Lipid Profile",
  ],

  /* -------------------------------------------------------------------------- */
  /*                                Social Media                                */
  /* -------------------------------------------------------------------------- */

  social: {
    facebook: "https://www.facebook.com/Bhangallaboratorygsr?mibextid=wwXIfr&mibextid=wwXIfr",
    instagram: "",
    linkedin: "",
    youtube: "",
  },

  /* -------------------------------------------------------------------------- */
  /*                              Verification IDs                              */
  /* -------------------------------------------------------------------------- */

  verification: {
    google: "XY78A3-6Nt32QpjxWCEDrJ7tGAGC9j1WWQyPSuQBVDU",
    bing: "",
  },

  /* -------------------------------------------------------------------------- */
  /*                               Analytics IDs                                */
  /* -------------------------------------------------------------------------- */

  analytics: {
    googleAnalytics: "",
    googleTagManager: "",
  },

  /* -------------------------------------------------------------------------- */
  /*                                 Developer                                  */
  /* -------------------------------------------------------------------------- */

  developer: {
    name: "Rohit DevStack",
    website: "https://rohitdevstack.com",
  },
};

export default SITE_CONFIG;