// Every editable text on the landing page. The dashboard form is built from this list.
export const pageFields = [
  { section: "Services section", fields: [
    ["servicesEyebrow", "Small heading", "Services"],
    ["servicesTitle", "Heading", "We move, we build, we clear"],
    ["servicesText", "Text", "Choose a service to see what is included."],
    ["helpTitle", "Orange box heading", "Not sure which service you need?"],
    ["helpText", "Orange box text", "Describe the job and we will suggest the right team, vehicles and schedule."],
  ] },
  { section: "Why STGC section", fields: [
    ["whyEyebrow", "Small heading", "Company overview"],
    ["whyTitle", "Heading", "Transport and contracting across the UAE"],
    ["whyText1", "First paragraph", "Syed Wahab Shah Transport & General Contracting LLC moves people, equipment and materials, clears sites and renovates homes and commercial spaces across the UAE."],
    ["leadershipTitle", "Black box heading", "Project leadership"],
    ["whyText2", "Black box text", "The founder supervises site work, plans schedules and coordinates transport. His experience includes projects for ALDAR, Siemens, Emaar and government entities."],
  ] },
  { section: "Vision and values section", fields: [
    ["visionEyebrow", "Small heading", "Vision & mission"],
    ["visionTitle", "Vision heading", "Our vision"],
    ["visionText", "Vision text", "We aim to earn long-term trust across the UAE by delivering safe, timely work at a cost that fits each project."],
    ["valuesTitle", "Values heading", "Our values"],
    ["valuesText", "Values, separated by commas", "Safety, Quality, Reliability, Accountability"],
    ["featuresTitle", "Orange list heading", "On site"],
  ] },
  { section: "Contract options section", fields: [
    ["modelsEyebrow", "Small heading", "Contract options"],
    ["modelsTitle", "Heading", "Book for a day, a year or a project"],
    ["supportTitle", "Support heading", "24/7 technical support"],
    ["supportText", "Support text", "Our technical team handles maintenance, repairs and emergencies around the clock, supporting vehicles from one-tonne trucks to heavy trailers."],
  ] },
  { section: "Process section", fields: [
    ["processEyebrow", "Small heading", "How We Work"],
    ["processTitle", "Heading", "Our Proven Process"],
    ["processText", "Text", "A streamlined approach that ensures every project is completed efficiently, safely, and to the highest standards."],
  ] },
  { section: "Projects section", fields: [
    ["projectsEyebrow", "Small heading", "Projects"],
    ["projectsTitle", "Heading", "Selected projects"],
    ["projectsText", "Text", "Office, demolition, restaurant and residential work in Abu Dhabi and Dubai. Select a project to see its details."],
    ["durationsTitle", "Durations heading", "Selected project durations"],
    ["durationsText", "Durations text", "Completion time in days"],
  ] },
  { section: "Testimonials and FAQ headings", fields: [
    ["testimonialsEyebrow", "Testimonials small heading", "Testimonials"],
    ["testimonialsTitle", "Testimonials heading", "What Our Clients Say"],
    ["testimonialsText", "Testimonials text", "Trusted by leading companies across the UAE for our commitment to excellence."],
    ["faqEyebrow", "FAQ small heading", "FAQ"],
    ["faqTitle", "FAQ heading", "Common Questions"],
  ] },
  { section: "Call to action box", fields: [
    ["ctaEyebrow", "Small heading", "From foundation to finish"],
    ["ctaTitle", "Heading (first part)", "Discuss your"],
    ["ctaHighlight", "Heading (highlighted part)", "project"],
    ["ctaText", "Text", "Share your location, scope of work and target dates. For transport, include the load and route."],
  ] },
  { section: "Contact and footer", fields: [
    ["contactEyebrow", "Contact small heading", "Contact Us"],
    ["contactTitle", "Contact heading", "Get in Touch"],
    ["contactText", "Contact text", "Ready to discuss your project? Fill out the form below or reach out directly. We respond to all inquiries within 24 hours."],
    ["footerText", "Footer text", "Syed Wahab Shah Transport & General Contracting LLC. We move, we build, we clear. From foundation to finish."],
  ] },
] as const

export type TextKey = (typeof pageFields)[number]["fields"][number][0]
type Item = { title: string; description: string }
type Model = Item & { headline?: string }
export type PageText = Record<TextKey, string> & { whyImage: string; facts: { value: string; label: string }[]; features: Item[]; models: Model[]; steps: Item[] }

export const defaultPage: PageText = {
  ...(Object.fromEntries(pageFields.flatMap((s) => s.fields.map(([key, , value]) => [key, value]))) as Record<TextKey, string>),
  whyImage: "/brand/engineer.webp",
  facts: [
    { label: "Founder & Managing Director", value: "Syed Wahab Shah" },
    { label: "UAE experience since", value: "2020" },
    { label: "Abu Dhabi office", value: "M39" },
    { label: "Dubai office", value: "Warsan" },
  ],
  features: [
    { title: "Deliveries", description: "Plan deliveries around site access and working hours." },
    { title: "Workmanship", description: "Check workmanship throughout each project." },
    { title: "Access", description: "Keep access routes open and control noise and debris." },
    { title: "Standards", description: "Follow health, safety and environmental standards." },
  ],
  models: [
    { title: "Short-term rental", headline: "Per trip or day", description: "Book transport or equipment for individual deliveries, urgent work or emergency site requirements." },
    { title: "Long-term contracts", headline: "Monthly or annual", description: "Arrange ongoing logistics and contracting support for building and infrastructure projects." },
    { title: "Additional services", headline: "Per project", description: "Add skilled operators, site supervision, maintenance and insurance cover to suit the project." },
  ],
  steps: [
    { title: "Consultation & Site Visit", description: "We begin with a thorough consultation to understand your needs, followed by an on-site assessment to evaluate requirements." },
    { title: "Planning & Approval", description: "Our team develops a comprehensive plan, handles all necessary permits, and ensures full regulatory compliance." },
    { title: "Execution", description: "With everything in place, we execute the project with precision, maintaining safety and quality at every step." },
    { title: "Delivery", description: "We complete the project on time and to specification, with full documentation and post-project support." },
  ],
}
