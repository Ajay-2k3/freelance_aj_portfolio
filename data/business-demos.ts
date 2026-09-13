import type { BusinessDemo } from "@/types/business-demo";

// Only source-supported features belong here. A live URL is optional, never inferred.
export const businessDemos: BusinessDemo[] = [
  {
    slug: "dental-clinic",
    title: "Dental Clinic Growth Website",
    shortTitle: "Dental Clinic",
    industry: "Healthcare / Dental",
    industryId: "dental",
    industryLabel: "Dental & Healthcare",
    status: "Demo Build",
    category: "Business Website Demo",
    tone: "clinical",
    icon: "tooth",
    summary:
      "A conversion-focused clinic website designed to help dental practices present treatments, establish patient trust and generate appointment enquiries.",
    businessGoal: "Turn website visitors into appointment leads.",
    problem:
      "Treatment information and contact details alone can leave a visitor unsure what to do next. The clinic also needs a clear record of each enquiry.",
    audience: [
      "People exploring dental services",
      "Patients comparing treatment information and the clinical team",
      "Visitors ready to request a preferred appointment",
    ],
    designedAround: [
      "Patient trust",
      "Treatment discovery",
      "Appointment enquiries",
      "WhatsApp communication",
      "Clinic lead management",
    ],
    features: [
      { label: "Appointment requests", icon: "calendar" },
      { label: "WhatsApp & click-to-call", icon: "notification" },
      { label: "Dental services", icon: "tooth" },
      { label: "Demo doctor profile", icon: "person" },
      { label: "FAQ & location", icon: "website" },
      { label: "Mobile contact bar", icon: "form" },
      { label: "Lead management", icon: "dashboard" },
      { label: "Lead timeline", icon: "calendar" },
      { label: "Notification integration", icon: "notification" },
      { label: "Rule-based routing", icon: "database" },
      { label: "Analytics console", icon: "dashboard" },
    ],
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Supabase",
      "Framer Motion",
    ],
    githubUrl: "https://github.com/Ajay-2k3/smilecare-360",
    desktopImage: "/demos/dental-clinic-desktop.jpg",
    mobileImage: "/demos/dental-clinic-mobile.jpg",
    screens: [
      {
        image: "/demos/dental-clinic-desktop.jpg",
        title: "Discovery & contact",
        description:
          "Treatment context and an appointment request CTA share the opening screen.",
      },
      {
        image: "/demos/dental-clinic-sections.jpg",
        title: "Treatment discovery",
        description:
          "Dedicated service information helps visitors understand their options before contacting the clinic.",
      },
    ],
    previewNote:
      "Captured from the local SmileCare demo. Clinic identity, imagery, and contact details are demonstration content, not a real client.",
    uxStrategy:
      "Start with clear service information, introduce the demonstration clinical team, answer common questions, and keep appointment, phone, and WhatsApp routes easy to find. Requests require staff confirmation.",
    structure: [
      "Home",
      "Treatments",
      "Treatment detail",
      "About",
      "Dentists",
      "FAQ & location",
      "Appointment request",
      "Clinic console",
    ],
    design:
      "A calm teal and navy palette, serif display typography, generous spacing, and softly framed imagery support a clear healthcare experience. The clinic styling stays inside the preview; the portfolio retains its own theme.",
    development:
      "The Next.js and React interface uses TypeScript, Tailwind CSS, and Framer Motion. Source code includes validated appointment APIs, Supabase persistence, a clinic lead console, event timelines, notification integration, deterministic administrative routing, and analytics views.",
    responsive:
      "The public site adapts from a paired desktop hero to a single-column mobile journey. Mobile visitors have prominent contact actions. The portfolio previews were captured from the local build at desktop and phone widths.",
    implementationNote:
      "Features were checked in the local source. Live database delivery, notification delivery, and production analytics were not exercised for this portfolio. Phone and WhatsApp destinations are demo placeholders. No verified Google Reviews integration is claimed.",
    journeyTitle: "Built around the patient journey",
    journeySummary: "Discovery → Trust → Appointment → Lead management",
    journey: [
      { label: "Visitor", icon: "person" },
      { label: "Landing page", icon: "website" },
      { label: "Services / doctor", icon: "tooth" },
      { label: "Appointment form", icon: "calendar" },
      { label: "Database", icon: "database" },
      { label: "Clinic dashboard", icon: "dashboard" },
      { label: "Follow-up", icon: "notification" },
    ],
    architecture: [
      { label: "Appointment form", icon: "form" },
      { label: "Validated API", icon: "website" },
      { label: "Supabase", icon: "database" },
      { label: "Clinic console", icon: "dashboard" },
      { label: "Routing / notification", icon: "notification" },
    ],
    traditionalFlow: ["Visitor", "Finds a phone number", "Calls manually"],
    digitalFlow: [
      "Visitor",
      "Reviews services",
      "Builds trust",
      "Requests appointment",
      "Structured clinic lead",
    ],
  },
  {
    slug: "gym-fitness",
    title: "Fitness & Gym Website",
    shortTitle: "Gym / Fitness",
    industry: "Fitness",
    industryId: "fitness",
    industryLabel: "Fitness & Gym",
    status: "Demo Build",
    category: "Business Website Demo",
    tone: "energetic",
    icon: "dumbbell",
    summary:
      "A high-energy fitness website designed to showcase training programs, personal training and memberships, and drive membership enquiries.",
    businessGoal:
      "Convert visitors into trial-session or membership enquiries.",
    problem:
      "A social profile can spark interest without explaining training options or giving prospective members a structured way to enquire.",
    audience: [
      "People exploring a gym membership",
      "Visitors comparing training programs",
      "Beginners considering a trial session",
    ],
    designedAround: [
      "Membership discovery",
      "Training programs",
      "Personal training",
      "Free-trial enquiries",
      "WhatsApp follow-up",
    ],
    features: [
      { label: "Training programs", icon: "dumbbell" },
      { label: "Personal training", icon: "person" },
      { label: "Membership presentation", icon: "membership" },
      { label: "Trial enquiry form", icon: "form" },
      { label: "WhatsApp CTA", icon: "notification" },
      { label: "Local enquiry capture", icon: "database" },
      { label: "Location link", icon: "website" },
      { label: "Mobile sticky CTA", icon: "calendar" },
    ],
    technologies: [
      "React",
      "TypeScript",
      "Vinext / Vite",
      "CSS",
      "Browser storage",
    ],
    desktopImage: "/demos/gym-fitness-desktop.jpg",
    mobileImage: "/demos/gym-fitness-mobile.jpg",
    screens: [
      {
        image: "/demos/gym-fitness-desktop.jpg",
        title: "A direct starting point",
        description:
          "Bold typography and a WhatsApp action establish the training offer and next step.",
      },
      {
        image: "/demos/gym-fitness-sections.jpg",
        title: "Programs & training",
        description:
          "Distinct program panels help visitors find an option that matches their interests.",
      },
    ],
    previewNote:
      "Captured from the local Forge Fitness demo. Placeholder ratings, member counts, and testimonials are omitted. Branding and offers are illustrative, not client evidence.",
    uxStrategy:
      "Introduce the training offer, let visitors compare programs and personal training, then bring them to a trial enquiry or WhatsApp conversation. The form asks for a goal and preferred time to make the enquiry more useful.",
    structure: [
      "Hero & trial CTA",
      "Training programs",
      "Personal training",
      "Membership presentation",
      "Trial enquiry",
      "WhatsApp & location",
    ],
    design:
      "High-contrast black and warm-white surfaces, lime accents, oversized type, and geometric strength-training artwork create an energetic identity. The surrounding portfolio stays in its original graphite and blue palette.",
    development:
      "This implementation uses React and TypeScript with the Vinext/Vite runtime and custom CSS. The form saves enquiries in browser storage and prepares a WhatsApp follow-up. An optional endpoint hook exists, but no connected CRM, server database, or booking engine is claimed.",
    responsive:
      "The layout moves from a split desktop hero to stacked content and a sticky phone CTA. The captured local build has a narrow-screen heading overflow and an outlined-text rendering issue; these source-demo limitations are not presented as completed polish.",
    implementationNote:
      "A locally saved enquiry is not delivered to a gym. Live WhatsApp contact and any optional endpoint require valid business configuration. Dedicated trainer profiles, class timetables, confirmed bookings, and genuine testimonials are not claimed.",
    journeyTitle: "From training interest to enquiry",
    journeySummary: "Explore → Compare → Choose a trial → Start a conversation",
    journey: [
      { label: "Visitor", icon: "person" },
      { label: "Program", icon: "dumbbell" },
      { label: "Personal training", icon: "person" },
      { label: "Membership", icon: "membership" },
      { label: "Trial form", icon: "calendar" },
      { label: "Local enquiry", icon: "form" },
    ],
    traditionalFlow: ["Visitor", "Searches social media", "Messages manually"],
    digitalFlow: [
      "Visitor",
      "Explores programs",
      "Reviews membership",
      "Requests a trial",
      "Local enquiry / WhatsApp draft",
    ],
  },
];

export const getBusinessDemo = (slug: string) =>
  businessDemos.find((demo) => demo.slug === slug);
export const websiteDemosHref = "/work?category=business-websites";
export const plannedIndustries = [
  { id: "restaurant", label: "Restaurant" },
  { id: "real-estate", label: "Real Estate" },
  { id: "salon", label: "Salon" },
  { id: "education", label: "Education" },
  { id: "professional-services", label: "Professional Services" },
  { id: "local-businesses", label: "Local Businesses" },
];
