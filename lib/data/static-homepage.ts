import type { AdventureCategory, RegionItem } from "@/types/homepage";

export const NAV_LINKS = [
  { label: "Regions", href: "/regions" },
  { label: "Adventures", href: "/adventures" },
  { label: "Destinations", href: "/destinations" },
  { label: "Tour Packages", href: "/packages" },
  { label: "Stories", href: "/stories" },
] as const;

export const HIMALAYAN_REGIONS: RegionItem[] = [
  {
    slug: "himachal-pradesh",
    name: "Himachal Pradesh",
    tagline: "Deodar valleys, high passes & pine-lined trails",
    imageUrl: "/images/regions/himachal-pradesh.jpg",
    altitudeRange: "1,500m – 4,800m",
  },
  {
    slug: "ladakh",
    name: "Ladakh",
    tagline: "Trans-Himalayan deserts, turquoise lakes & monasteries",
    imageUrl: "/images/regions/ladakh.jpg",
    altitudeRange: "3,000m – 5,600m",
  },
  {
    slug: "jammu-and-kashmir",
    name: "Jammu & Kashmir",
    tagline: "Alpine meadows, glacier-fed lakes & cedar forests",
    imageUrl: "/images/regions/jammu-kashmir.jpg",
    altitudeRange: "1,600m – 4,500m",
  },
  {
    slug: "uttarakhand",
    name: "Uttarakhand",
    tagline: "Garhwal & Kumaon peaks, bugyals & sacred river valleys",
    imageUrl: "/images/regions/uttarakhand.jpg",
    altitudeRange: "1,400m – 5,000m",
  },
];

export const ADVENTURE_CATEGORIES: AdventureCategory[] = [
  { slug: "trekking", name: "Trekking", imageUrl: "/images/adventures/trekking.jpg" },
  { slug: "mountaineering", name: "Mountaineering", imageUrl: "/images/adventures/mountaineering.jpg" },
  { slug: "camping", name: "Camping", imageUrl: "/images/adventures/camping.jpg" },
  { slug: "road-trips", name: "Road Trips", imageUrl: "/images/adventures/road-trips.jpg" },
  { slug: "motorcycle-expeditions", name: "Motorcycle Expeditions", imageUrl: "/images/adventures/motorcycling.jpg" },
  { slug: "river-rafting", name: "River Rafting", imageUrl: "/images/adventures/rafting.jpg" },
  { slug: "paragliding", name: "Paragliding", imageUrl: "/images/adventures/paragliding.jpg" },
  { slug: "skiing-snowboarding", name: "Skiing & Snowboarding", imageUrl: "/images/adventures/skiing.jpg" },
  { slug: "mountain-biking", name: "Mountain Biking", imageUrl: "/images/adventures/mtb.jpg" },
  { slug: "wildlife-nature", name: "Wildlife & Nature", imageUrl: "/images/adventures/wildlife.jpg" },
  { slug: "spiritual-journeys", name: "Spiritual Journeys", imageUrl: "/images/adventures/spiritual.jpg" },
  { slug: "cultural-village-stays", name: "Cultural & Village Stays", imageUrl: "/images/adventures/village-stays.jpg" },
];

export const FOOTER_COLUMNS = {
  explore: [
    { label: "Himachal Pradesh", href: "/regions/himachal-pradesh" },
    { label: "Ladakh", href: "/regions/ladakh" },
    { label: "Jammu & Kashmir", href: "/regions/jammu-and-kashmir" },
    { label: "Uttarakhand", href: "/regions/uttarakhand" },
  ],
  platform: [
    { label: "Destinations", href: "/destinations" },
    { label: "Adventures", href: "/adventures" },
    { label: "Tour Packages", href: "/packages" },
    { label: "Traveller Stories", href: "/stories" },
  ],
  company: [
    { label: "About Bharat Bound", href: "/about" },
    { label: "Contact Us", href: "/contact" },
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms of Service", href: "/terms" },
  ],
} as const;

export const SOCIAL_LINKS = [
  { label: "Instagram", href: "https://instagram.com/bharatbound" },
  { label: "YouTube", href: "https://youtube.com/@bharatbound" },
  { label: "X (Twitter)", href: "https://x.com/bharatbound" },
  { label: "Facebook", href: "https://facebook.com/bharatbound" },
] as const;