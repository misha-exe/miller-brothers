// Site-wide configuration
export interface SiteConfig {
  language: string;
  siteName: string;
  siteDescription: string;
}

export const siteConfig: SiteConfig = {
  language: "en",
  siteName: "Miller Brothers Farms",
  siteDescription: "Miller Brothers Farms - Premium ranching, cash crops, food crops, and livestock production. Family-owned sustainable agriculture since 1952.",
};

// Hero Section
export interface HeroConfig {
  backgroundImage: string;
  backgroundAlt: string;
  title: string;
  subtitle: string;
}

export const heroConfig: HeroConfig = {
  backgroundImage: "/hero-bg.jpg",
  backgroundAlt: "Golden wheat fields at sunrise across Miller Brothers Farms",
  title: "Miller Brothers Farms",
  subtitle: "Sustainable Agriculture • Premium Livestock • Quality Crops",
};

// Narrative Text Section
export interface NarrativeTextConfig {
  line1: string;
  line2: string;
  line3: string;
}

export const narrativeTextConfig: NarrativeTextConfig = {
  line1: "Nurturing the land,",
  line2: "raising exceptional livestock,",
  line3: "and delivering nature's finest harvest from our family to yours since 1952.",
};

// ZigZag Grid Section
export interface ZigZagGridItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  imageAlt: string;
  reverse: boolean;
}

export interface ZigZagGridConfig {
  sectionLabel: string;
  sectionTitle: string;
  items: ZigZagGridItem[];
}

export const zigZagGridConfig: ZigZagGridConfig = {
  sectionLabel: "Our Operations",
  sectionTitle: "From Field to Table",
  items: [
    {
      id: "crops",
      title: "Premium Crop Production",
      subtitle: "Cash & Food Crops",
      description: "We cultivate thousands of acres of high-quality wheat, corn, soybeans, and specialty food crops. Our sustainable farming practices ensure bountiful harvests while preserving the land for future generations. From commodity grains to organic vegetables, we deliver excellence in every bushel.",
      image: "/grid-1.jpg",
      imageAlt: "Modern grain silos and processing facilities at Miller Brothers Farms",
      reverse: false,
    },
    {
      id: "livestock",
      title: "Heritage Ranching",
      subtitle: "Premium Livestock",
      description: "Our ranching operation raises premium Angus and Hereford cattle on open pastures. We practice rotational grazing and humane animal husbandry, producing beef of exceptional quality. Our livestock program represents three generations of breeding expertise and care.",
      image: "/grid-2.jpg",
      imageAlt: "Premium cattle grazing on Miller Brothers ranchland",
      reverse: true,
    },
    {
      id: "harvest",
      title: "Farm-Fresh Produce",
      subtitle: "Seasonal Bounty",
      description: "From vine-ripened tomatoes to crisp sweet corn, our food crop division supplies local markets and distributors with the freshest seasonal produce. We combine traditional growing wisdom with modern agricultural techniques to bring nature's best to your table.",
      image: "/grid-3.jpg",
      imageAlt: "Fresh organic vegetables and produce from Miller Brothers Farms",
      reverse: false,
    },
    {
      id: "heritage",
      title: "Family Tradition",
      subtitle: "Three Generations",
      description: "What began as a small family homestead in 1952 has grown into a diversified agricultural enterprise. Yet our values remain unchanged: hard work, integrity, and respect for the land. Today, the third generation of Millers continues the legacy of excellence in American farming.",
      image: "/grid-4.jpg",
      imageAlt: "Family farmers working together across generations",
      reverse: true,
    },
  ],
};

// Breath Section
export interface BreathSectionConfig {
  backgroundImage: string;
  backgroundAlt: string;
  title: string;
  subtitle: string;
  description: string;
}

export const breathSectionConfig: BreathSectionConfig = {
  backgroundImage: "/breath-bg.jpg",
  backgroundAlt: "Aerial view of Miller Brothers Farms vast agricultural lands",
  title: "Rooted in Excellence",
  subtitle: "Sustainable Farming Practices",
  description: "Across over 5,000 acres of prime farmland, Miller Brothers Farms combines time-honored agricultural traditions with innovative sustainable practices. We are stewards of the land, committed to producing exceptional crops and livestock while preserving our natural resources for generations to come.",
};

// Card Stack Section
export interface CardStackItem {
  id: number;
  image: string;
  title: string;
  description: string;
  rotation: number;
}

export interface CardStackConfig {
  sectionTitle: string;
  sectionSubtitle: string;
  cards: CardStackItem[];
}

export const cardStackConfig: CardStackConfig = {
  sectionTitle: "Our Commitment to Quality",
  sectionSubtitle: "What We Offer",
  cards: [
    {
      id: 1,
      image: "/card-1.jpg",
      title: "Premium Grain Crops",
      description: "High-quality wheat, corn, and soybeans grown with sustainable practices and delivered to markets nationwide.",
      rotation: -2,
    },
    {
      id: 2,
      image: "/card-2.jpg",
      title: "Grass-Fed Livestock",
      description: "Premium cattle raised on open pastures with humane practices, producing exceptional beef for discerning buyers.",
      rotation: 1,
    },
    {
      id: 3,
      image: "/card-3.jpg",
      title: "Fresh Farm Produce",
      description: "Organic vegetables and seasonal crops harvested at peak ripeness for maximum flavor and nutrition.",
      rotation: -1,
    },
  ],
};

// Footer Section
export interface FooterContactItem {
  type: "email" | "phone";
  label: string;
  value: string;
  href: string;
}

export interface FooterSocialItem {
  platform: string;
  href: string;
}

export interface FooterConfig {
  heading: string;
  description: string;
  ctaText: string;
  contact: FooterContactItem[];
  locationLabel: string;
  address: string[];
  socialLabel: string;
  socials: FooterSocialItem[];
  logoText: string;
  copyright: string;
  links: { label: string; href: string }[];
}

export const footerConfig: FooterConfig = {
  heading: "Partner With Us",
  description: "Whether you're seeking premium grain, quality livestock, or fresh produce, Miller Brothers Farms is your trusted agricultural partner. Contact us to discuss how we can meet your needs.",
  ctaText: "Get In Touch",
  contact: [
    {
      type: "email",
      label: "info@millerbrothersfarms.com",
      value: "info@millerbrothersfarms.com",
      href: "mailto:info@millerbrothersfarms.com",
    },
    {
      type: "phone",
      label: "(555) 234-5678",
      value: "+15552345678",
      href: "tel:+15552345678",
    },
  ],
  locationLabel: "Farm Location",
  address: [
    "1847 County Road 42",
    "Heartland, Iowa 50273",
    "United States",
  ],
  socialLabel: "Follow Our Farm",
  socials: [
    {
      platform: "instagram",
      href: "https://instagram.com/millerbrothersfarms",
    },
    {
      platform: "facebook",
      href: "https://facebook.com/millerbrothersfarms",
    },
  ],
  logoText: "Miller Brothers Farms",
  copyright: "© 2025 Miller Brothers Farms. All rights reserved.",
  links: [
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
  ],
};
