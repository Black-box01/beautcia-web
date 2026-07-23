import { Feature, Step } from "@/lib/types";

// Hero feature strip
export const HERO_FEATURES = [
  {
    id: 1,
    title: "Easy & Simple",
    description: "Easy to use, intuitive interface",
    icon: "easy",
  },
  {
    id: 2,
    title: "All App Platform",
    description: "Available on iOS and Android",
    icon: "platform",
  },
  {
    id: 3,
    title: "Secure payment",
    description: "Secure data and encrypted payment system",
    icon: "secure",
  },
  {
    id: 4,
    title: "Responsive Design",
    description: "Designed by beauty pros, for beauty pros.",
    icon: "responsive",
  },
];

// Why Beautcia features
export const WHY_FEATURES = [
  {
    id: 1,
    title: "Find Trusted Professionals",
    description:
      "Browse through verified beauty professionals near you by specialty, reviews, or availability.",
    icon: "search",
  },
  {
    id: 2,
    title: "Seamless Booking Experience",
    description:
      "Check real-time availability, book instantly, and get automatic reminders – no phone calls needed.",
    icon: "calendar",
  },
  {
    id: 3,
    title: "Track Appointments & History",
    description:
      "Keep tabs on all your past and future appointments, preferred services, and notes for a consistent experience.",
    icon: "history",
  },
];

// How It Works flow steps
export const HOW_IT_WORKS_STEPS: Step[] = [
  {
    step: 1,
    title: "Client Books",
    description: "Your client finds you on the app and books your service.",
  },
  {
    step: 2,
    title: "Pays Deposit",
    description: "Appointment is only confirmed once payment is made.",
  },
  {
    step: 3,
    title: "Auto-Reminder",
    description: "Automatic reminders are sent to reduce no-shows.",
  },
  {
    step: 4,
    title: "You Render Service",
    description: "Show up, do your thing, and deliver excellence.",
  },
  {
    step: 5,
    title: "You Get Paid",
    description: "Your payment reflects on your dashboard after completion.",
  },
];

// Everything You Need features
export const FEATURES = [
  {
    id: 1,
    title: "Smart Appointment Scheduling",
    description:
      "Accept bookings 24/7, set your availability, block time off, and reduce no-shows with automated reminders.",
    icon: "calendar",
  },
  {
    id: 2,
    title: "Client Management Made Easy",
    description:
      "Keep track of client details, appointment history, preferences, notes, and photos — all in one place.",
    icon: "users",
  },
  {
    id: 3,
    title: "Online Payments & Deposits",
    description:
      "Get paid faster. Accept credit cards, tips, and deposits securely and easily from your clients.",
    icon: "credit-card",
  },
  {
    id: 4,
    title: "Automated Reminders",
    description:
      "Send confirmations, appointment reminders, and follow-ups to reduce cancellations and boost repeat visits.",
    icon: "bell",
  },
  {
    id: 5,
    title: "Portfolio & Service Menu",
    description:
      "Showcase your best work and list your services clearly so clients know what to expect before they book.",
    icon: "image",
  },
  {
    id: 6,
    title: "Custom Pricing & Packages",
    description:
      "Set different pricing, offer discounts, and create custom packages or loyalty rewards to attract and retain clients.",
    icon: "tag",
  },
];
