export type Skill = {
  id: number
  title: string
  category: "Web Design & Development" | "Graphic Design" | "Caricature & Digital Art"
  description: string
  image?: string
  focusAreas?: string[]
}

export const skills: Skill[] = [
  {
    id: 1,
    title: "UI/UX & Modern Web Design",
    category: "Web Design & Development",
    description:
      "Crafting intuitive, conversion-focused interfaces through research-driven wireframing, design systems, and responsive prototyping.",
    image: "/ui-ux-design.png",
    focusAreas: [
      "Modern Website Design",
      "Responsive Web Design",
      "UI/UX Design",
      "Landing Page Design",
      "Website Redesign",
      "Design Systems & Figma",
    ],
  },
  {
    id: 2,
    title: "Frontend Engineering",
    category: "Web Design & Development",
    description:
      "Building fast, accessible, cross-browser web interfaces with React, Next.js, TypeScript, and Tailwind CSS.",
    image: "/web-development.png",
    focusAreas: [
      "React.js & Next.js",
      "TypeScript & HTML5/CSS3",
      "Tailwind CSS & shadcn/ui",
      "Core Web Vitals & SEO",
      "Interactive Motion",
      "Cross-Browser QA",
    ],
  },
  {
    id: 3,
    title: "Brand Identity & Logo Design",
    category: "Graphic Design",
    description:
      "Creating memorable visual identities, custom marks, typography hierarchies, and stationery systems built to endure.",
    image: "/graphic-design.png",
    focusAreas: [
      "Logo Design & Brand Identity",
      "Business Card Design",
      "Custom Sticker Design",
      "Color & Type Guidelines",
      "Brand Stationery",
      "Vector Illustration",
    ],
  },
  {
    id: 4,
    title: "Print & Campaign Graphics",
    category: "Graphic Design",
    description:
      "Designing crisp print collateral and scroll-stopping promotional visuals for events, launches, and social feeds.",
    image: "/images/graphic-print-marketing.jpg",
    focusAreas: [
      "Brochure Design",
      "Banner Design",
      "Marketing & Promotional Graphics",
      "Social Media Graphics",
      "Print-Ready CMYK",
      "Pitch & Event Collateral",
    ],
  },
  {
    id: 5,
    title: "Digital & 3D Caricatures",
    category: "Caricature & Digital Art",
    description:
      "Bringing likeness and humor to life through sculpted 3D caricatures, expressive digital portraits, and custom characters.",
    image: "/images/caricature-3d-portrait.jpg",
    focusAreas: [
      "3D Caricatures",
      "Digital Caricatures",
      "Custom Character Illustrations",
      "Brand Mascots",
      "Expression Sheets",
      "High-Res Print Files",
    ],
  },
  {
    id: 6,
    title: "Watercolor & Flat Portraits",
    category: "Caricature & Digital Art",
    description:
      "Hand-crafted watercolor portrait washes and crisp flat vector illustrations tailored for gifts, teams, and editorial stories.",
    image: "/images/caricature-watercolor-art.jpg",
    focusAreas: [
      "Watercolor Caricatures",
      "Flat Portrait Illustrations",
      "Personalized Portrait Artwork",
      "Couple & Group Portraits",
      "Avatar & Merch Packs",
      "Editorial Art",
    ],
  },
]
