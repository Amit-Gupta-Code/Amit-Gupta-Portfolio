import { Project, Skill, Service } from "./types";

export const PROJECTS: Project[] = [
  {
    id: "7",
    title: "WapDesk — WhatsApp & Instagram Marketing SaaS",
    description: "All-in-one workspace for Indian businesses — launch WhatsApp broadcast campaigns on the official Cloud API, auto-reply to Instagram comments and DMs with keyword triggers, and manage every customer conversation from a shared inbox. Available in English & Hindi.",
    image: "/projects/wapdesk.webp",
    tags: ["SaaS", "WhatsApp Cloud API", "Instagram API", "Automation", "English & Hindi"],
    category: "SaaS",
    results: "Live SaaS with a 14-day free trial, sending WhatsApp campaigns at Meta's rates with zero markup.",
    country: "India 🇮🇳",
    demo: "https://prom.marketing/"
  },
  {
    id: "8",
    title: "DealZgo — Local Deals & Vouchers Platform",
    description: "Local deals marketplace connecting shoppers with nearby salons, cafés, wellness studios and shops — browse offers, claim QR vouchers redeemed at the counter, and earn cashback, while partner businesses list deals to bring in new customers. Includes a companion mobile app.",
    image: "/projects/dealzgo.webp",
    tags: ["Marketplace", "QR Vouchers", "Cashback", "Partner Portal", "Mobile App"],
    category: "Full Stack",
    results: "Live platform helping local businesses attract customers through deals, vouchers and cashback.",
    country: "Australia 🇦🇺",
    demo: "https://dealzgo.com/"
  },
  {
    id: "1",
    title: "VelqIp — Grocery Delivery App",
    description: "A nutrition & wellness focused grocery delivery app — browse fresh produce, track macros, and get healthy groceries delivered to your door with real-time order tracking.",
    image: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&h=600&fit=crop&auto=format",
    tags: ["Android", "Kotlin", "Firebase", "Laravel"],
    category: "Android",
    results: "Live on Play Store — delivering nutrition-focused groceries with real-time tracking.",
    country: "Australia 🇦🇺",
    demo: "https://play.google.com/store/apps/details?id=com.velqip.mobile"
  },
  {
    id: "2",
    title: "Algo Trading Automation System",
    description: "Fully automated algorithmic trading platform with backtesting engine, real-time signal execution, risk management rules, and a live performance dashboard.",
    image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&h=600&fit=crop&auto=format",
    tags: ["Python", "FastAPI", "React", "Backtrader"],
    category: "AI Automation",
    results: "Automated trade execution with backtested strategy validation across historical market data.",
    country: "Germany 🇩🇪",
    demo: "#"
  },
  {
    id: "3",
    title: "Indian Market E-Commerce App",
    description: "Full-featured Android e-commerce app built for the Indian market — multi-vendor support, UPI & COD payments, regional language UI, and real-time order tracking.",
    image: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=800&h=600&fit=crop&auto=format",
    tags: ["Kotlin", "Firebase", "Laravel", "Razorpay"],
    category: "Android",
    results: "End-to-end shopping experience with UPI payments and multi-vendor storefront.",
    country: "India 🇮🇳",
    demo: "#"
  },
  {
    id: "6",
    title: "Doctor Appointment Booking System",
    description: "Role-based Laravel web app for clinics — patients book appointments online, doctors manage schedules & prescriptions, and admins oversee the entire clinic via a dedicated panel. REST API included for mobile integration.",
    image: "https://images.unsplash.com/photo-1584467735871-8e85353a8413?w=800&h=600&fit=crop&auto=format",
    tags: ["Laravel", "REST API", "Role-Based Auth", "MySQL"],
    category: "Laravel",
    results: "Streamlined appointment scheduling for patients, doctors, and clinic admins under one platform.",
    country: "India 🇮🇳",
    demo: "#"
  },
  {
    id: "5",
    title: "Solar Energy Panel — Gujarat",
    description: "Full e-commerce selling website for a Gujarat-based solar energy company — online product sales, rooftop solar calculator, government subsidy info, quote requests, and secure checkout.",
    image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800&h=600&fit=crop&auto=format",
    tags: ["WordPress", "WooCommerce", "Elementor", "Razorpay"],
    category: "WordPress",
    results: "End-to-end solar panel selling platform driving online orders and qualified leads across Gujarat.",
    country: "India 🇮🇳",
    demo: "#"
  },
  {
    id: "4",
    title: "Earnmet — SaaS Digital Marketplace",
    description: "Multilanguage & multi-tenant SaaS platform for selling digital products and services. Sellers can list products, manage storefronts, and serve global customers from a single platform.",
    image: "https://images.unsplash.com/photo-1661956602868-6ae368943878?w=800&h=600&fit=crop&auto=format",
    tags: ["Laravel", "Multi-Tenant", "Multilanguage", "SaaS", "Digital Products"],
    category: "SaaS",
    results: "Live production platform powering digital product & service sellers across multiple regions.",
    country: "India 🇮🇳",
    demo: "https://earnmet.in/"
  }
];

export const SKILLS: Skill[] = [
  { name: "Laravel", level: 95, icon: "laravel", category: "Backend" },
  { name: "PHP", level: 93, icon: "php", category: "Backend" },
  { name: "Android / Flutter", level: 90, icon: "android", category: "Mobile · Kotlin & Flutter" },
  { name: "Next.js / React", level: 85, icon: "react", category: "Frontend" },
  { name: "AI Automation", level: 88, icon: "bot", category: "AI" },
  { name: "Google APIs", level: 92, icon: "google", category: "Integrations" },
  { name: "Firebase", level: 90, icon: "flame", category: "Backend" },
  { name: "MySQL / PostgreSQL", level: 95, icon: "database", category: "Database" },
  { name: "WordPress", level: 88, icon: "wordpress", category: "CMS" },
  { name: "Shopify", level: 82, icon: "shopify", category: "E-Commerce" },
  { name: "Docker / AWS", level: 80, icon: "server", category: "DevOps" },
  { name: "REST API / GraphQL", level: 92, icon: "api", category: "Integrations" }
];

export const SERVICES: Service[] = [
  {
    title: "Full Stack SaaS Development",
    problem: "Off-the-shelf tools don't fit your workflow, and monthly subscriptions keep piling up.",
    description: "End-to-end scalable web applications built with Laravel & Next.js, made for exactly how your business works.",
    price: "Starts at ₹2,50,000 (~$3,000)",
    hourlyRate: "₹2,000/hr (~$24/hr)",
    timeline: "4-12 Weeks",
    features: ["Custom Architecture", "Payment Gateway", "Admin Panel", "API Integration"]
  },
  {
    title: "Android App Development",
    problem: "Customers expect an app. Without one, repeat orders go to competitors who have one.",
    description: "Native performance and sleek design with Kotlin and Firebase, keeping your brand on their home screen.",
    price: "Starts at ₹1,50,000 (~$1,800)",
    hourlyRate: "₹1,800/hr (~$22/hr)",
    timeline: "6-10 Weeks",
    features: ["Play Store Deployment", "Offline Mode", "Push Notifications", "Cloud Sync"]
  },
  {
    title: "AI & Automation Solutions",
    problem: "Repetitive manual work like data entry, replies and reports eats up your team's whole day.",
    description: "AI workflows and automation bots that do the boring work 24/7, so your team can focus on growth.",
    price: "Starts at ₹75,000 (~$900)",
    hourlyRate: "₹2,500/hr (~$30/hr)",
    timeline: "2-4 Weeks",
    features: ["LLM Integration", "Workflow Automation", "Chatbots", "Data Extraction"]
  },
  {
    title: "WhatsApp Business Automation",
    problem: "Your staff answer the same customer questions on WhatsApp for hours, and leads slip through.",
    description: "Official WhatsApp Cloud API setup with auto-replies, catalogs and campaigns that sell while you sleep.",
    price: "Starts at ₹50,000 (~$600)",
    hourlyRate: "₹2,000/hr (~$24/hr)",
    timeline: "2-3 Weeks",
    features: ["Official Cloud API", "Auto-Replies & Catalog", "Bulk Campaigns", "Shared Team Inbox"]
  },
  {
    title: "E-Commerce Store",
    problem: "You sell through Instagram DMs and calls: orders get lost, payments are chased by hand.",
    description: "A Shopify or WooCommerce store with online payments and order tracking, open for business 24/7.",
    price: "Starts at ₹40,000 (~$480)",
    hourlyRate: "₹1,500/hr (~$18/hr)",
    timeline: "2-4 Weeks",
    features: ["Shopify / WooCommerce", "UPI & Razorpay Payments", "Order & Inventory Tracking", "Shipping Integration"]
  },
  {
    title: "Custom CRM / ERP & Inventory",
    problem: "Your business runs on Excel sheets and registers. Data gets lost and you have no live view of stock or sales.",
    description: "One central system for billing, stock, staff and reports, accessible from any device.",
    price: "Starts at ₹1,50,000 (~$1,800)",
    hourlyRate: "₹2,000/hr (~$24/hr)",
    timeline: "4-8 Weeks",
    features: ["Billing & GST Invoices", "Stock Management", "Staff Roles & Permissions", "Reports Dashboard"]
  },
  {
    title: "Business Website & Local SEO",
    problem: "Customers can't find you on Google, so the leads go to your competitors instead.",
    description: "A fast, mobile-first website optimised for Google search, built to turn visitors into enquiries.",
    price: "Starts at ₹25,000 (~$300)",
    hourlyRate: "₹1,200/hr (~$15/hr)",
    timeline: "1-3 Weeks",
    features: ["WordPress / Next.js Site", "Google Business & Local SEO", "Lead Capture Forms", "Speed Optimisation"]
  },
  {
    title: "Booking & Appointment System",
    problem: "Missed calls, double bookings and no-shows cost clinics, salons and studios money every day.",
    description: "Online slot booking with advance payments and automatic reminders, so your calendar fills itself.",
    price: "Starts at ₹60,000 (~$720)",
    hourlyRate: "₹1,800/hr (~$22/hr)",
    timeline: "2-4 Weeks",
    features: ["Online Slot Booking", "WhatsApp / SMS Reminders", "Advance Payments", "Staff Calendar"]
  },
  {
    title: "Website Maintenance & Rescue",
    problem: "Your site is slow, broken or hacked, and the old developer has stopped answering.",
    description: "I take over, fix what's broken and keep it secure, backed up and fast every month.",
    price: "Starts at ₹10,000/month (~$120)",
    hourlyRate: "₹1,500/hr (~$18/hr)",
    timeline: "Ongoing · Monthly",
    features: ["Bug Fixes & Updates", "Security & Backups", "Speed Optimisation", "Priority Support"]
  }
];
