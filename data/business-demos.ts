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
    liveUrl: "https://smilecare-360.vercel.app/",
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
    liveUrl: "https://gym-lead-demo.vercel.app/",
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
  {
    slug: "lumina-beauty-studio",
    title: "Lumina Beauty Studio",
    shortTitle: "Salon / Beauty",
    industry: "Beauty & Wellness",
    industryId: "salon",
    industryLabel: "Salon & Beauty",
    status: "Demo Build",
    category: "Business Website Demo",
    tone: "neutral",
    icon: "sparkles",
    summary:
      "An editorial salon website with treatment discovery, bridal services, specialist profiles and a guided appointment-request interface.",
    businessGoal:
      "Help visitors find a treatment and prepare an appointment request.",
    problem:
      "A gallery can show the finish without explaining the service, its duration or how to request a visit. This demo connects those decisions in one journey.",
    audience: [
      "Visitors comparing salon services",
      "Brides exploring makeup packages",
      "People choosing a treatment and preferred specialist",
    ],
    designedAround: [
      "Treatment discovery",
      "Service menus",
      "Bridal packages",
      "Specialist selection",
      "Appointment requests",
    ],
    features: [
      { label: "Service menus & categories", icon: "website" },
      { label: "Bridal packages", icon: "sparkles" },
      { label: "Demo specialist profiles", icon: "person" },
      { label: "Gallery filters", icon: "dashboard" },
      { label: "Appointment form validation", icon: "form" },
      { label: "Service preselection", icon: "calendar" },
    ],
    technologies: [
      "React",
      "TypeScript",
      "TanStack Start",
      "Tailwind CSS",
      "React Hook Form",
      "Zod",
    ],
    liveUrl: "https://lumina-beauty-studio-six.vercel.app/",
    desktopImage: "/demos/lumina-beauty-studio-desktop.jpg",
    mobileImage: "/demos/lumina-beauty-studio-mobile.jpg",
    screens: [
      {
        image: "/demos/lumina-beauty-studio-desktop.jpg",
        title: "Beauty with an editorial identity",
        description:
          "A photographic opening connects the salon identity to service discovery and appointment requests.",
      },
      {
        image: "/demos/lumina-beauty-studio-sections.jpg",
        title: "Treatment discovery",
        description:
          "Grouped services present illustrative durations and starting prices before a visitor chooses a treatment.",
      },
    ],
    previewNote:
      "Captured from the supplied Lumina live demo, which displays the fictional Aavira Salon & Atelier brand. Imagery, people, prices and reviews are demo content, not client evidence.",
    uxStrategy:
      "Move from a photographic introduction to treatments, packages and the request form. Service actions preselect a treatment so visitors keep their context.",
    structure: [
      "Hero",
      "Featured treatments",
      "About",
      "Service menu",
      "Bridal experience",
      "Specialist profiles",
      "Gallery & packages",
      "Appointment request",
      "FAQ & contact",
    ],
    design:
      "Warm ivory, burgundy accents, large serif headings and spacious photography give the fictional salon a quiet editorial identity.",
    development:
      "The supplied archive uses React, TypeScript and TanStack Start. React Hook Form and Zod validate appointment preferences; gallery and service controls use client state.",
    responsive:
      "Desktop and phone screenshots were captured from the linked website. The navigation and service layouts adapt to the viewport. These captures do not establish complete accessibility or device coverage for the separate demo.",
    implementationNote:
      "The appointment form simulates submission in the browser. Its success message does not mean a request was delivered. No connected calendar, payment processing or salon backend is demonstrated; business contact details are illustrative.",
    journeyTitle: "From inspiration to a treatment request",
    journeySummary:
      "Discover → Explore services → Choose preferences → Preview request",
    journey: [
      { label: "Visitor", icon: "person" },
      { label: "Treatment menu", icon: "sparkles" },
      { label: "Service selection", icon: "website" },
      { label: "Preferred visit", icon: "calendar" },
      { label: "Form validation", icon: "form" },
      { label: "Simulated response", icon: "dashboard" },
    ],
    traditionalFlow: [
      "Visitor",
      "Browses social photos",
      "Asks for service details",
    ],
    digitalFlow: [
      "Visitor",
      "Explores treatments",
      "Chooses preferences",
      "Previews appointment request",
    ],
  },
  {
    slug: "premium-plate-design",
    title: "Premium Plate Design",
    shortTitle: "Restaurant",
    industry: "Food & Hospitality",
    industryId: "restaurant",
    industryLabel: "Restaurant & Dining",
    status: "Demo Build",
    category: "Business Website Demo",
    tone: "neutral",
    icon: "utensils",
    summary:
      "A restaurant website built around food photography, a searchable menu, dining information and a table-request interface.",
    businessGoal:
      "Connect menu discovery with a clear path to requesting a table.",
    problem:
      "Restaurant visitors need to understand the menu, atmosphere and visit details before deciding to enquire. This demo brings those details together.",
    audience: [
      "Diners exploring the menu",
      "Guests considering a table or private dining",
      "Visitors looking for location and ordering options",
    ],
    designedAround: [
      "Menu discovery",
      "Food photography",
      "Dining experience",
      "Table requests",
      "Visit information",
    ],
    features: [
      { label: "Searchable menu", icon: "utensils" },
      { label: "Menu category filters", icon: "dashboard" },
      { label: "Food & venue gallery", icon: "website" },
      { label: "Table-request form", icon: "calendar" },
      { label: "Form validation", icon: "form" },
      { label: "Visit information & FAQ", icon: "notification" },
    ],
    technologies: [
      "React",
      "TypeScript",
      "TanStack Start",
      "Tailwind CSS",
      "React Hook Form",
      "Zod",
    ],
    liveUrl: "https://premium-plate-design.vercel.app/",
    desktopImage: "/demos/premium-plate-design-desktop.jpg",
    mobileImage: "/demos/premium-plate-design-mobile.jpg",
    screens: [
      {
        image: "/demos/premium-plate-design-desktop.jpg",
        title: "The dining introduction",
        description:
          "Large food photography sits alongside direct menu and table-request actions.",
      },
      {
        image: "/demos/premium-plate-design-sections.jpg",
        title: "Explore the menu",
        description:
          "Search and category controls help visitors browse the illustrative dishes and prices.",
      },
    ],
    previewNote:
      "Captured from the supplied Premium Plate live demo, which displays the fictional Aaranya Dining House brand. Dishes, prices, team details and reviews are illustrative.",
    uxStrategy:
      "Introduce the food and atmosphere, make the menu easy to browse, then offer a table request with visit preferences. Dining and location information provide context along the way.",
    structure: [
      "Hero & visit details",
      "Restaurant story",
      "Signature dishes",
      "Searchable menu",
      "Dining experience",
      "Gallery",
      "Table request",
      "Ordering options",
      "FAQ & location",
    ],
    design:
      "Dark food photography, cream surfaces, forest-green actions and serif headings create a warm restaurant identity with a clear visual hierarchy.",
    development:
      "The supplied React and TypeScript source uses TanStack Start, Tailwind CSS, client-side menu search and filters, and a reservation form validated with React Hook Form and Zod.",
    responsive:
      "Desktop and phone captures show the linked restaurant interface at both sizes. Its menu and table-request layouts adapt to smaller screens; no full production QA of the separate site is claimed.",
    implementationNote:
      "The reservation form uses a timed, simulated response. It does not reserve a table or deliver a request. Ordering links and business details are demo configuration; no payment, delivery or restaurant-management integration is demonstrated.",
    journeyTitle: "From menu discovery to a table request",
    journeySummary: "Discover → Browse dishes → Plan a visit → Preview request",
    journey: [
      { label: "Visitor", icon: "person" },
      { label: "Dining experience", icon: "website" },
      { label: "Menu", icon: "utensils" },
      { label: "Visit preferences", icon: "calendar" },
      { label: "Request form", icon: "form" },
      { label: "Simulated response", icon: "dashboard" },
    ],
    traditionalFlow: ["Visitor", "Finds menu photos", "Calls for details"],
    digitalFlow: [
      "Visitor",
      "Searches the menu",
      "Reviews visit details",
      "Previews a table request",
    ],
  },
  {
    slug: "ironpulse-prime",
    title: "Ironpulse Prime Fitness",
    shortTitle: "Ironpulse Prime",
    industry: "Fitness & Strength Training",
    industryId: "fitness",
    industryLabel: "Fitness & Gym",
    status: "Demo Build",
    category: "Business Website Demo",
    tone: "energetic",
    icon: "dumbbell",
    summary:
      "A fitness website with training programs, a class schedule, demonstration trainer profiles, membership options and a trial-enquiry interface.",
    businessGoal:
      "Help prospective members compare training options and choose a trial.",
    problem:
      "A strong gym identity still needs useful program, schedule and membership information. This demo brings those choices into a guided enquiry journey.",
    audience: [
      "People comparing gym memberships",
      "Visitors choosing a training program",
      "Prospective members checking class times",
    ],
    designedAround: [
      "Training programs",
      "Class schedules",
      "Membership comparison",
      "Trainer discovery",
      "Trial enquiries",
    ],
    features: [
      { label: "Training programs", icon: "dumbbell" },
      { label: "Class schedule", icon: "calendar" },
      { label: "Demo trainer profiles", icon: "person" },
      { label: "Membership comparison", icon: "membership" },
      { label: "Trial & enquiry forms", icon: "form" },
      { label: "Facility gallery", icon: "website" },
    ],
    technologies: [
      "React",
      "TypeScript",
      "TanStack Start",
      "Tailwind CSS",
      "Motion",
    ],
    liveUrl: "https://ironpulse-prime-demo.vercel.app/",
    desktopImage: "/demos/ironpulse-prime-desktop.jpg",
    mobileImage: "/demos/ironpulse-prime-mobile.jpg",
    screens: [
      {
        image: "/demos/ironpulse-prime-desktop.jpg",
        title: "A direct invitation to train",
        description:
          "Bold type, strength-training photography and a trial action define the opening screen.",
      },
      {
        image: "/demos/ironpulse-prime-sections.jpg",
        title: "Find a training program",
        description:
          "Program panels present different training interests before the trial-enquiry step.",
      },
    ],
    previewNote:
      "Captured from the supplied Ironpulse live demo. Trainer identities, ratings, member stories, imagery and offers are illustrative demo content, not verified client results.",
    uxStrategy:
      "Bring programs, trainers, class times and membership options into the same journey. Trial calls to action help visitors move from comparison to an enquiry.",
    structure: [
      "Hero & trial CTA",
      "About & programs",
      "Facilities",
      "Class schedule",
      "Demo trainers",
      "Membership options",
      "Trial form",
      "Gallery",
      "FAQ & contact",
    ],
    design:
      "Near-black surfaces, electric lime accents, condensed display typography and full-width training photography give this gym demo its own identity.",
    development:
      "The supplied archive uses React, TypeScript, TanStack Start, Tailwind CSS and Motion. Client state drives program and schedule controls, membership presentation and form feedback.",
    responsive:
      "Desktop and phone previews were captured from the linked site. The mobile layout stacks the large hero and training information with prominent enquiry actions. This is preview evidence, not a complete audit of the external demo.",
    implementationNote:
      "The supplied forms show local demo feedback. They do not demonstrate delivery to a gym, a confirmed trial booking, a CRM connection or membership payment. Trainer credentials, ratings and transformation stories remain fictional demo content.",
    journeyTitle: "From training options to a trial enquiry",
    journeySummary: "Explore → Compare → Pick a program → Preview enquiry",
    journey: [
      { label: "Visitor", icon: "person" },
      { label: "Programs", icon: "dumbbell" },
      { label: "Schedule", icon: "calendar" },
      { label: "Membership", icon: "membership" },
      { label: "Trial enquiry", icon: "form" },
      { label: "Demo feedback", icon: "dashboard" },
    ],
    traditionalFlow: [
      "Visitor",
      "Finds a gym profile",
      "Messages for class details",
    ],
    digitalFlow: [
      "Visitor",
      "Compares programs",
      "Checks schedule & membership",
      "Previews a trial enquiry",
    ],
  },
];

export const getBusinessDemo = (slug: string) =>
  businessDemos.find((demo) => demo.slug === slug);
// Multiple builds can belong to the same industry (for example, both gyms).
export const businessIndustries = businessDemos.filter(
  (demo, index) =>
    businessDemos.findIndex((item) => item.industryId === demo.industryId) ===
    index,
);
export const websiteDemosHref = "/work?category=business-websites";
export const plannedIndustries = [
  { id: "restaurant", label: "Restaurant" },
  { id: "real-estate", label: "Real Estate" },
  { id: "salon", label: "Salon" },
  { id: "education", label: "Education" },
  { id: "professional-services", label: "Professional Services" },
  { id: "local-businesses", label: "Local Businesses" },
];
