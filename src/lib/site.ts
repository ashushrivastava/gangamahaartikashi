/**
 * Central configuration — update contact details, links and videos here only.
 */
export const SITE = {
  /** Brand identity of the website. */
  name: "Ganga Maha Aarti Kashi",
  nameHindi: "गंगा महा आरती काशी",
  shortName: "Ganga Maha Aarti",
  /** The person represented on the website — kept distinct from the brand. */
  guide: "Acharya Prashant Jha",
  guideHindi: "आचार्य प्रशांत झा",
  /**
   * Canonical origin for canonical URLs, sitemap, robots and Open Graph.
   * Set NEXT_PUBLIC_SITE_URL in the host's environment; it is the ONE place to change
   * after the custom domain is connected. The fallback is the current Netlify deployment,
   * so a missing variable can never emit localhost URLs in production.
   */
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://gangamahaaartikashi.netlify.app").replace(/\/$/, ""),
  locality: "Varanasi",
  region: "Uttar Pradesh",

  // Direct phone calls ("Call Now" buttons) — never used for WhatsApp.
  phoneDisplay: "+91 85442 12571",
  phoneHref: "tel:+918544212571",
  phoneE164: "+918544212571",

  // WhatsApp enquiries and chat — never used for calls.
  whatsappDisplay: "77068 22571",
  whatsapp: "https://wa.me/917706822571",

  instagram: "https://www.instagram.com/ganga.mahaarti.archak/",
  instagramHandle: "@ganga.mahaarti.archak",
  maps: "https://maps.app.goo.gl/XD2bB1dtyJhV1fQ79",
  /**
   * Solo portrait of the acharya used in the About section.
   * CONFIRM WITH THE CLIENT: picked as the best solo photograph in images/gallery/,
   * but the person in it has not been verified. Swap this one path to change it.
   */
  acharyaPortrait: "/images/gallery/photo-06.jpg",
  /** Transparent brand mark — used in the navbar, footer and structured data. */
  logo: "/images/brand/logo-mark-256.webp",
  logoLarge: "/images/brand/logo-mark-512.webp",
  logoSmall: "/images/brand/logo-mark-128.webp",
} as const;

/** Royal Kashi Navy palette — keep in step with the tokens in globals.css. */
export const BRAND_COLORS = {
  ivory: "#F5F0E6",
  navy: "#10243C",
  gold: "#B89552",
  saffron: "#D97732",
  charcoal: "#292820",
} as const;

export const CREDITS = {
  ashuLinkedIn: "https://www.linkedin.com/in/ashukumar159?utm_source=share_via&utm_content=profile&utm_medium=member_android",
  piyushLinkedIn: "https://www.linkedin.com/in/piyush-prakhar169?utm_source=share_via&utm_content=profile&utm_medium=member_android",
  piyushPhoneHref: "tel:+918252962568",
} as const;

export const NAV_LINKS = [
  { href: "/", key: "home" },
  { href: "/about", key: "about" },
  { href: "/services", key: "services" },
  { href: "/gallery", key: "gallery" },
  { href: "/videos", key: "videos" },
  { href: "/contact", key: "contact" },
] as const;

/** Items under the Services dropdown. */
export const SERVICE_CATEGORIES = [
  {
    slug: "karmakand",
    href: "/services/karmakand",
    key: "karmakand",
    hindi: "कर्मकांड",
    title: "Karmakand",
    description:
      "Ganga Aarti bookings, Kashi Darshan, Rudrabhishek, Navratri, Ganesh Chaturthi, Chhath, Satyanarayan Puja and other religious events — performed with traditional Vedic vidhi.",
    icon: "/decorations/icons/diya.png",
    /** Add a photo path here (e.g. "/images/karmakand.webp") to replace the IMAGE COMING SOON placeholder. */
    image: "/images/services/ganga-aarti.webp",
  },
  {
    slug: "astrology",
    href: "/services/astrology",
    key: "astrology",
    hindi: "ज्योतिष",
    title: "Astrology",
    description:
      "Kundli analysis, Kundli matching, dosha analysis, career guidance and muhurat consultation — thoughtful Vedic Astrology guidance.",
    icon: "/decorations/icons/om.png",
    image: "",
  },
] as const;

/** Karmakand services. Add a photo path in `image` to replace the IMAGE COMING SOON placeholder. */
export const KARMAKAND_SERVICES = [
  { name: "Ganga Aarti Booking", text: "The sacred evening offering of light to Maa Ganga, arranged for your family or occasion.", image: "/images/services/ganga-aarti.webp", featured: true },
  { name: "Private Ganga Aarti", text: "An exclusive Ganga Aarti for your family and guests, planned to your date and wishes.", image: "/images/services/private-ganga-aarti.webp", featured: true },
  { name: "Wedding Ganga Aarti", text: "A graceful Ganga Aarti to bless your wedding celebrations with devotion.", image: "/images/services/wedding-ganga-aarti.webp", featured: true },
  { name: "Kashi Darshan", text: "Guided darshan and temple visits in sacred Kashi, arranged with devotion and ease.", image: "/images/services/kashi-darshan.webp" },
  { name: "Rudrabhishek Puja", text: "Abhishek of Lord Shiva with Vedic mantras for peace, health and prosperity.", image: "/images/services/rudrabhishek.webp" },
  { name: "Navratri Puja & Events", text: "Kalash Sthapana, Durga Saptashati path, havan and Kanya Pujan across the nine nights.", image: "/images/services/navratri.webp" },
  { name: "Ganesh Chaturthi Puja", text: "Pran Pratishtha, Shodashopachar Puja, Aarti and a respectful Visarjan.", image: "/images/services/ganesh-chaturthi.webp" },
  { name: "Chhath Puja Arrangements", text: "Guidance and arrangements for Sandhya and Usha Arghya to Surya Dev.", image: "/images/services/chhath-puja.webp" },
  { name: "Satyanarayan Puja", text: "The traditional Katha and puja for gratitude, harmony and household blessings.", image: "/images/services/satyanarayan-puja.webp" },
  { name: "Other Religious Events", text: "Havan, Yagya, festival pujas and special sankalp ceremonies on request.", image: "/images/services/other-religious-events.webp" },
] as const;

export const ASTROLOGY_SERVICES = [
  { name: "Kundli Analysis", text: "A careful reading of your birth chart — planets, houses and the strengths within it." },
  { name: "Janam Kundli Preparation", text: "Your birth chart prepared accurately from the exact date, time and place of birth." },
  { name: "Horoscope Reading", text: "Insight into the phases of life ahead, guided by your planetary periods." },
  { name: "Marriage Compatibility / Kundli Matching", text: "Guna Milan and a thoughtful assessment of harmony between two charts." },
  { name: "Career & Business Guidance", text: "Direction on career choices, timing and business decisions from your chart." },
  { name: "Kundli Dosha Analysis", text: "Understanding the doshas in a chart and the traditional ways to approach them." },
  { name: "Vedic Astrology Consultation", text: "A one-to-one consultation on the questions that matter most to you." },
  { name: "Muhurat Consultation", text: "Auspicious timings for weddings, griha pravesh, new ventures and ceremonies." },
] as const;

/** All 7 Google Drive videos. Titles are generic — rename here when real titles are available. */
export const VIDEOS = [
  { id: "1wbdinxE1DRE6HGED_a8O1JWhc_popelI", title: "Ganga Aarti Ceremony" },
  { id: "13xhufsXG4TP6Y67o1NcCuF-PUYsdWE7E", title: "Sacred Aarti Moments" },
  { id: "13Q3rLZ2xIVjZgAiYLz4yQcwL-2a7wukt", title: "Aarti Highlights" },
  { id: "1q2VyISHWdcmS4JpfPSq1ZtmWuUpKp5GO", title: "Devotional Rituals" },
  { id: "1LuxrI_Y_kid1PdYMCt_DV-VUKAifOyKT", title: "Ceremony Glimpses" },
  { id: "1YELU19rCsFEX2QmjKEQmeHk028IBP3Wc", title: "Spiritual Ceremony" },
  { id: "1-RMxpLfEU00svUg2mI6u5ETu729IP9op", title: "The Aarti Experience" },
  { id: "116WfYFSxObWBeMgnKEfk9Ozqq51nIIzh", title: "Ganga Aarti Glimpses" },
] as const;

export const driveEmbedUrl = (id: string) => `https://drive.google.com/file/d/${id}/preview`;
export const driveViewUrl = (id: string) => `https://drive.google.com/file/d/${id}/view`;
export const driveThumbUrl = (id: string) => `https://drive.google.com/thumbnail?id=${id}&sz=w640`;

/** Options for the general contact form. */
export const ENQUIRY_SERVICES = [...KARMAKAND_SERVICES.map((s) => s.name), "Astrology Consultation"] as const;

export function isEnquiryService(value: unknown): value is (typeof ENQUIRY_SERVICES)[number] {
  return ENQUIRY_SERVICES.some((s) => s === value);
}

/** Official WhatsApp number in E.164 form, without the "+", for wa.me deep links. */
export const WHATSAPP_E164 = "917706822571";

/** Builds a wa.me deep link with a pre-filled (never auto-sent) message. */
export const whatsappLink = (message: string) =>
  `https://wa.me/${WHATSAPP_E164}?text=${encodeURIComponent(message)}`;

/** The three options in the LEFT floating booking menu. */
export const BOOKING_OPTIONS = [
  {
    key: "wedding",
    icon: "rings",
    label: "Wedding Theme Package",
    message:
      "Namaste, I am interested in the Wedding Theme Package offered by Ganga Maha Aarti Kashi. I would like to know about the available packages, arrangements, facilities and pricing. Please share the details and guide me further.",
  },
  {
    key: "seat",
    icon: "diya",
    label: "Ganga Aarti Seat Booking",
    message:
      "Namaste, I am interested in booking seats for Ganga Aarti through Ganga Maha Aarti Kashi. Please share the available seating options, timings, booking process and charges. I would like to know more.",
  },
  {
    key: "darshan",
    icon: "temple",
    label: "Kashi Darshan",
    message:
      "Namaste, I am interested in Kashi Darshan through Ganga Maha Aarti Kashi. Please share the available darshan arrangements, itinerary, timings, charges and other details. I would like to discuss the arrangements.",
  },
] as const;

/** Pre-filled message for the RIGHT floating "Chat on WhatsApp" option. */
export const GENERAL_WHATSAPP_MESSAGE =
  "Namaste, I visited your Ganga Maha Aarti Kashi website and would like to know more about your services. Please share the details.";
