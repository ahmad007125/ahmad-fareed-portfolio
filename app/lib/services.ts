export type ServiceCategoryId = "web" | "graphic" | "caricature"

export type ServiceSubItem = {
  title: string
  description: string
  deliverable: string
}

export type ServiceCategory = {
  id: ServiceCategoryId
  index: string
  name: string
  shortName: string
  tagline: string
  description: string
  primaryImage: string
  secondaryImage?: string
  highlights: string[]
  items: ServiceSubItem[]
}

export const serviceCategories: ServiceCategory[] = [
  {
    id: "web",
    index: "01",
    name: "Web Design & Development",
    shortName: "Web Design",
    tagline: "High-converting digital interfaces engineered for clarity & speed",
    description:
      "From user research and conversion-focused UI/UX design to production-ready React and Next.js development, I craft responsive websites that feel effortless across every screen.",
    primaryImage: "/images/service-web-showcase.jpg",
    secondaryImage: "/landsy-homepage.jpg",
    highlights: ["Figma Systems", "Next.js & React", "Tailwind CSS", "WCAG Accessible"],
    items: [
      {
        title: "Modern Website Design",
        description:
          "Tailored visual hierarchies and clean editorial layouts built around your brand story and business goals.",
        deliverable: "Full Figma design system & responsive layouts",
      },
      {
        title: "Responsive Web Design",
        description:
          "Fluid grid systems and adaptive typography that perform seamlessly across desktop, tablet, and mobile viewports.",
        deliverable: "Multi-breakpoint prototypes & fluid specs",
      },
      {
        title: "UI/UX Design",
        description:
          "Research-informed user journeys, wireframes, and interactive prototypes that eliminate friction and lift engagement.",
        deliverable: "Wireframes, flows & clickable prototypes",
      },
      {
        title: "Landing Page Design",
        description:
          "Focused campaign and product launch pages engineered to communicate value within seconds and drive signups.",
        deliverable: "Conversion-optimized hero-to-CTA page",
      },
      {
        title: "Website Redesign",
        description:
          "Auditing legacy interfaces to modernize visual language, streamline navigation, and boost Core Web Vitals.",
        deliverable: "UX audit + modernized responsive build",
      },
      {
        title: "Frontend Development",
        description:
          "Clean, accessible, production-grade code using React, Next.js, TypeScript, and Tailwind CSS.",
        deliverable: "Production-ready responsive web app",
      },
    ],
  },
  {
    id: "graphic",
    index: "02",
    name: "Graphic Design",
    shortName: "Graphic Design",
    tagline: "Distinctive brand identities, print collateral & campaign visuals",
    description:
      "Cohesive brand storytelling across print and digital touchpoints—combining bespoke typography, vector craft, and layout precision so your brand stands out everywhere.",
    primaryImage: "/images/graphic-brand-identity.jpg",
    secondaryImage: "/images/graphic-print-marketing.jpg",
    highlights: ["Brand Guidelines", "Print-Ready CMYK", "Vector Precision", "Social Kits"],
    items: [
      {
        title: "Logo Design & Brand Identity",
        description:
          "Memorable wordmarks, brand marks, color systems, and typography guidelines crafted for lasting recognition.",
        deliverable: "Vector logo suite & brand style guide",
      },
      {
        title: "Brochure Design",
        description:
          "Structured bi-fold, tri-fold, and multi-page editorial brochures designed for crisp print and digital distribution.",
        deliverable: "Print-ready CMYK PDFs & digital spreads",
      },
      {
        title: "Banner Design",
        description:
          "High-impact roll-up displays, trade-show backdrops, and web hero banners with clear scannable messaging.",
        deliverable: "Large-format print & digital banner assets",
      },
      {
        title: "Business Card Design",
        description:
          "Tactile, well-proportioned stationery layouts prepared with bleed, trim, and foil/emboss finish specifications.",
        deliverable: "Double-sided press-ready print files",
      },
      {
        title: "Custom Sticker Design",
        description:
          "Playful die-cut brand stickers, packaging seals, and merchandise decals with clean vector kiss-cut paths.",
        deliverable: "Die-cut vector sheets & sticker packs",
      },
      {
        title: "Marketing & Promotional Graphics",
        description:
          "Flyers, pitch visuals, event posters, and campaign collateral tailored to attract attention and convert leads.",
        deliverable: "Campaign collateral toolkit",
      },
      {
        title: "Social Media Graphics",
        description:
          "Cohesive post templates, carousel stories, and ad creatives sized for Instagram, LinkedIn, and X.",
        deliverable: "Editable template pack & export set",
      },
    ],
  },
  {
    id: "caricature",
    index: "03",
    name: "Custom Caricature & Digital Art",
    shortName: "Caricature Art",
    tagline: "Expressive portraits, 3D caricatures & personalized digital illustration",
    description:
      "Hand-crafted character art and personalized caricatures full of personality, warmth, and detail—from clean flat vectors and luminous watercolor washes to sculpted 3D portraits.",
    primaryImage: "/images/caricature-3d-portrait.jpg",
    secondaryImage: "/images/caricature-watercolor-art.jpg",
    highlights: ["3D Stylized", "Watercolor Wash", "Flat Vector", "Print & Merch Ready"],
    items: [
      {
        title: "Flat Portrait Illustrations",
        description:
          "Crisp geometric vector portraits with balanced color palettes ideal for team pages, avatars, and editorial use.",
        deliverable: "Scalable SVG/AI & high-res PNG portraits",
      },
      {
        title: "3D Caricatures",
        description:
          "Sculpted stylized 3D character portraits featuring expressive proportions, warm lighting, and rich surface detail.",
        deliverable: "High-resolution 3D rendered artwork",
      },
      {
        title: "Digital Caricatures",
        description:
          "Custom hand-drawn digital caricatures capturing genuine likeness, humor, and storytelling props.",
        deliverable: "Layered artwork in print-ready 300 DPI",
      },
      {
        title: "Watercolor Caricatures",
        description:
          "Expressive ink linework paired with organic watercolor washes and textured paper feel for timeless gifts and prints.",
        deliverable: "Framed-ready digital & print artwork",
      },
      {
        title: "Custom Character Illustrations",
        description:
          "Original brand mascots, multi-pose character sheets, and storytelling illustrations tailored to your audience.",
        deliverable: "Character turnaround & expression sheet",
      },
      {
        title: "Personalized Portrait Artwork",
        description:
          "Bespoke solo, couple, family, and corporate team portraits crafted for celebrations, branding, and keepsakes.",
        deliverable: "Custom sized poster & digital editions",
      },
    ],
  },
]
