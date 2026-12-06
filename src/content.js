import {
  ChartNoAxesCombined, CodeXml, Compass, Crosshair, Gauge, Headphones,
  HeartHandshake, PanelsTopLeft, PenTool, Rocket, Search, Smartphone,
  Sparkles, Wallet, Layers3, ShoppingBag, Workflow,
} from 'lucide-react'

export const navigation = [
  ['Home', 'home'],
  ['Solutions', 'services'],
  ['About', 'about'],
  ['Work', 'portfolio'],
  ['Contact', 'contact'],
]

export const instagram = 'https://www.instagram.com/dotweb.studio/'
export const whatsappNumber = '+91 94888 88547'

const whatsappBase = 'https://wa.me/919488888547'
export const messages = {
  general: "Hi Dotweb Studio! I’d like to discuss a digital solution for my business.",
  services: "Hi Dotweb Studio! I’ve explored your services and would love some help choosing the right fit for my business.",
  start: "Hi Dotweb Studio! I’m ready to start a project. Can we talk about what I’d like to build?",
}

export function whatsappUrl(message = messages.general) {
  return `${whatsappBase}?text=${encodeURIComponent(message)}`
}

export const services = [
  {
    title: 'Website Development',
    visual: 'web',
    icon: CodeXml,
    description: 'Custom websites that make your business easy to find, explore and trust.',
    items: ['Business websites', 'Landing pages', 'Portfolio websites', 'Responsive website development'],
    enquiry: 'Hi Dotweb Studio! I’d like to discuss a website for my business.',
  },
  {
    title: 'Custom Software Development',
    visual: 'software',
    icon: Layers3,
    description: 'Bring the work you track across spreadsheets and inboxes into one tool built for your team.',
    items: ['Internal dashboards', 'Client portals', 'Workflow automation'],
    enquiry: 'Hi Dotweb Studio! I’d like to discuss custom software for my team.',
  },
  {
    title: 'E-commerce Solutions',
    visual: 'commerce',
    icon: ShoppingBag,
    description: 'Give shoppers a clear path from finding the right product to completing their order.',
    items: ['Online storefronts', 'Product catalogues', 'Payment and order integrations'],
    enquiry: 'Hi Dotweb Studio! I’d like to discuss an e-commerce store.',
  },
  {
    title: 'Social Media Marketing',
    visual: 'social',
    icon: PanelsTopLeft,
    description: 'A consistent social presence that helps the right people discover your brand.',
    items: ['Instagram marketing', 'Social media management', 'Content strategy', 'Brand awareness'],
    enquiry: 'Hi Dotweb Studio! I’d like to discuss social media marketing for my business.',
  },
  {
    title: 'SEO Optimisation',
    visual: 'search',
    icon: Search,
    description: 'Make it easier for customers to find you when they’re searching for what you offer.',
    items: ['On-page SEO', 'Technical SEO', 'Keyword optimisation', 'Search engine visibility'],
    enquiry: 'Hi Dotweb Studio! I’d like help improving my website’s SEO and search visibility.',
  },
  {
    title: 'Digital Strategy',
    visual: 'strategy',
    icon: ChartNoAxesCombined,
    description: 'A clear plan for building your brand online and deciding what to do next.',
    items: ['Online brand positioning', 'Digital presence development', 'Business growth strategy'],
    enquiry: 'Hi Dotweb Studio! I’d like to talk about a digital strategy for my business.',
  },
  {
    title: 'Tailored Solutions',
    visual: 'tailored',
    icon: Workflow,
    description: 'Have a challenge that crosses disciplines? We map the bottleneck and scope a solution around your existing tools.',
    items: ['Workflow discovery', 'System integrations', 'Phased implementation'],
    enquiry: 'Hi Dotweb Studio! I’d like to discuss a tailored digital solution.',
  },
]

export const advantages = [
  [Sparkles, 'Creative, modern design'],
  [Wallet, 'Small-business pricing'],
  [Smartphone, 'Mobile-first development'],
  [HeartHandshake, 'Client-focused approach'],
  [Gauge, 'Performance-focused websites'],
  [Headphones, 'Dedicated support'],
]

export const softwareConcept = {
  name: 'Relay Desk',
  category: 'Custom Software',
  style: 'software',
  frame: 'browser',
  description: 'A concept workspace for tracking customer orders from intake to dispatch.',
}

export const projects = [
  softwareConcept,
  {
    name: 'Sunday Roast',
    category: 'Business Websites',
    style: 'cafe',
    frame: 'browser',
    headline: 'Good coffee.\nBetter mornings.',
    description: 'An independent café website concept.',
  },
  {
    name: 'Pace Club',
    category: 'Landing Pages',
    style: 'fitness',
    frame: 'laptop',
    headline: 'Find your\nstride.',
    description: 'A bold landing page concept for a running club.',
  },
  {
    name: 'Form & Field',
    category: 'Portfolio Websites',
    style: 'architecture',
    frame: 'browser',
    headline: 'Spaces for\nbetter living.',
    description: 'An editorial portfolio concept for an architecture studio.',
  },
  {
    name: 'Terra Ritual',
    category: 'E-commerce Concepts',
    style: 'ecommerce',
    frame: 'laptop',
    headline: 'A quieter\nkind of care.',
    description: 'A storefront concept for a skincare brand.',
  },
]

export const process = [
  [Compass, 'Discover', 'We learn about your business, your customers and what you need.'],
  [PenTool, 'Design', 'We map the workflow and show you a prototype before development.'],
  [Crosshair, 'Develop', 'We build the agreed features and test the journeys your customers and team rely on.'],
  [Rocket, 'Launch & Grow', 'We put the solution live, walk your team through it and plan the next improvements.'],
]
