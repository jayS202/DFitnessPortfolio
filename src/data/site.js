/**
 * Every piece of business content on the site lives here.
 *
 * A value of `null` renders as a dashed "To add: …" placeholder on the page.
 * Fill it in and the placeholder becomes the real thing — phone numbers turn
 * into tap-to-call links, emails into mailto links, and so on. Never put in a
 * detail that isn't true for D-Fitness.
 */

const unsplash = (id, w) => `https://images.unsplash.com/${id}?w=${w}&q=70&auto=format&fit=crop`;

export const SITE = {
  name: "D-Fitness",
  city: "Hassan",
  region: "Karnataka, India",

  contact: {
    /** e.g. "12, MG Road" */
    street: null,
    /** e.g. "Mon–Sat 5:00 AM – 10:00 PM" */
    hours: null,
    /** e.g. "+91 98765 43210" */
    phone: null,
    /** Digits only with country code, e.g. "919876543210" */
    whatsapp: null,
    /** e.g. "hello@dfitness.in" */
    email: null,
    /** Replace with the gym's exact Google Maps listing link once you have it. */
    mapUrl: "https://www.google.com/maps/search/?api=1&query=D-Fitness%20Hassan%20Karnataka",
    mapIsSearch: true,
  },

  /** Fill `url` to turn a placeholder into a link. */
  socials: [
    { label: "Instagram", url: null },
    { label: "Facebook", url: null },
  ],

  /**
   * Confirm each program. Set `confirmed: true` to drop the
   * "Availability to confirm" badge, or delete programs not offered.
   */
  programs: [
    {
      title: "Strength training",
      copy: "Build strength with free weights and barbell work, progressing at a pace that suits you.",
      image: unsplash("photo-1517836357463-d25dfeac3438", 900),
      alt: "Person gripping a loaded barbell before a lift (stock photograph)",
      confirmed: false,
    },
    {
      title: "Personal training",
      copy: "One-to-one sessions planned around your goals, schedule and experience.",
      image: unsplash("photo-1594737625785-a6cbdabd333c", 900),
      alt: "Person doing push-ups on dumbbells (stock photograph)",
      confirmed: false,
    },
    {
      title: "Group classes",
      copy: "Train alongside others in structured, coached sessions.",
      image: unsplash("photo-1599058917212-d750089bc07e", 900),
      alt: "Battle ropes laid out on a gym floor (stock photograph)",
      confirmed: false,
    },
    {
      title: "Open gym",
      copy: "Use the floor on your own terms and follow your own programme.",
      image: unsplash("photo-1534438327276-14e5300c3a48", 900),
      alt: "Rows of dumbbells on a rack in a gym (stock photograph)",
      confirmed: false,
    },
  ],

  principles: [
    { title: "See it first", copy: "Visit before you join. Walk the floor, ask your questions, and decide whether it fits how you want to train." },
    { title: "Start where you are", copy: "Tell us your goals and your experience, and begin at a level that makes sense for you." },
    { title: "Train with intent", copy: "Give every session a purpose. Keep it simple, track what you do, and repeat it." },
    { title: "Keep showing up", copy: "Progress is built on consistency. The best plan is one you can keep following." },
  ],

  /**
   * Real coaches only: { name, role, image, alt }. Leave `name`/`role`/`image`
   * null to show a placeholder card. Only list qualifications a coach holds.
   */
  coaches: [
    { name: null, role: null, image: null, alt: "" },
    { name: null, role: null, image: null, alt: "" },
    { name: null, role: null, image: null, alt: "" },
  ],

  /**
   * Real member quotes only, used with permission: { quote, name }.
   * The section stays hidden while this list is empty.
   */
  testimonials: [],

  steps: [
    { title: "Get in touch", copy: "Call, message or email using the details on this page." },
    { title: "Visit the gym", copy: "Come in, see the floor and ask your questions." },
    { title: "Choose a membership", copy: "Pick the option that fits how often you want to train." },
    { title: "Start training", copy: "Show up for your first session and build from there." },
  ],

  nav: [
    { label: "Programs", href: "#programs" },
    { label: "Approach", href: "#approach" },
    { label: "Coaches", href: "#coaches" },
    { label: "Membership", href: "#membership" },
    { label: "Contact", href: "#join" },
  ],

  images: {
    hero: {
      src: unsplash("photo-1605296867304-46d5465a13f1", 1200),
      alt: "Athlete crouched beside a loaded barbell in a dark gym (stock photograph)",
    },
    approach: {
      src: unsplash("photo-1549060279-7e168fcee0c2", 1000),
      alt: "Close-up of hands and trainers as a lifter sets up at a barbell (stock photograph)",
    },
    footer: { src: unsplash("photo-1574680096145-d05b474e2155", 1000) },
    credit: "Photography: Unsplash stock images, for illustration only.",
  },
};
