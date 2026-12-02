import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, MessageCircle, ArrowRight, Clock, Sparkles } from "lucide-react";

const WA_NUMBER = "919631116311";
const SHOW_DELAY_MS = 1500;

interface Offer {
  emoji: string;
  tag: string;
  title: string;
  discount: string;
  description: string;
  perks: string[];
}

/** One of these is picked at random on every page load. */
const OFFERS: Offer[] = [
  {
    emoji: "🤖",
    tag: "Automation Deal",
    title: "Automate Your Business Today",
    discount: "20% OFF",
    description: "Stop wasting hours on manual work. Get AI bots and workflow automation set up for your business.",
    perks: ["Free automation audit", "Chatbot + workflow setup", "1 month free support"],
  },
  {
    emoji: "🌐",
    tag: "Website Offer",
    title: "Get Your Business Website",
    discount: "15% OFF",
    description: "Customers search on Google first. Get a fast, mobile-first website that brings you enquiries.",
    perks: ["Free domain for 1 year", "Local SEO setup", "Lead capture forms"],
  },
  {
    emoji: "📱",
    tag: "App Launch Offer",
    title: "Build Your Android App",
    discount: "10% OFF",
    description: "Put your brand on every customer's home screen and win more repeat orders.",
    perks: ["Free Play Store publishing", "Push notifications", "Free UI design mockup"],
  },
  {
    emoji: "💬",
    tag: "WhatsApp Special",
    title: "WhatsApp Business Automation",
    discount: "25% OFF",
    description: "Auto-reply to customers, send campaigns and never miss a lead on WhatsApp again.",
    perks: ["Official Cloud API setup", "Auto-replies & catalog", "Shared team inbox"],
  },
  {
    emoji: "🛒",
    tag: "E-Commerce Deal",
    title: "Launch Your Online Store",
    discount: "20% OFF",
    description: "Stop taking orders in DMs. Sell 24/7 with online payments and order tracking.",
    perks: ["UPI & Razorpay payments", "First 20 products uploaded free", "Shipping integration"],
  },
  {
    emoji: "📊",
    tag: "Business Software",
    title: "Replace Excel with a Custom CRM",
    discount: "15% OFF",
    description: "Billing, stock, staff and reports in one system, accessible from any device.",
    perks: ["GST invoices", "Live stock dashboard", "Free data migration"],
  },
  {
    emoji: "📅",
    tag: "Booking System",
    title: "Online Booking for Your Business",
    discount: "20% OFF",
    description: "No more missed calls or double bookings. Let customers book and pay online.",
    perks: ["Online slot booking", "WhatsApp reminders", "Advance payments"],
  },
  {
    emoji: "🚀",
    tag: "Combo Offer",
    title: "Website + App Combo",
    discount: "30% OFF",
    description: "Get your website and Android app built together, with one admin panel for both.",
    perks: ["Shared admin panel", "Free hosting setup", "3 months free support"],
  },
  {
    emoji: "🛠️",
    tag: "Rescue Offer",
    title: "Fix Your Slow or Broken Website",
    discount: "First Month FREE",
    description: "Site slow, hacked or abandoned by the old developer? I'll take over and fix it.",
    perks: ["Free website health check", "Security & backups", "Speed optimisation"],
  },
  {
    emoji: "⚡",
    tag: "SaaS Builder",
    title: "Turn Your Idea into a SaaS",
    discount: "10% OFF",
    description: "Custom SaaS built with Laravel & Next.js, made for exactly how your business works.",
    perks: ["Free tech consultation", "Payment gateway included", "Scalable architecture"],
  },
];

function pickRandomOffer(): Offer {
  return OFFERS[Math.floor(Math.random() * OFFERS.length)];
}

function timeLeftToday(): string {
  const now = new Date();
  const midnight = new Date(now);
  midnight.setHours(24, 0, 0, 0);
  const diff = Math.max(0, midnight.getTime() - now.getTime());
  const h = Math.floor(diff / 3_600_000);
  const m = Math.floor((diff % 3_600_000) / 60_000);
  const s = Math.floor((diff % 60_000) / 1000);
  return [h, m, s].map((n) => String(n).padStart(2, "0")).join(":");
}

export function OfferPopup() {
  const [offer] = useState<Offer>(pickRandomOffer);
  const [open, setOpen] = useState(false);
  const [timeLeft, setTimeLeft] = useState(timeLeftToday);

  // Show after a short delay on every visit
  useEffect(() => {
    const t = window.setTimeout(() => setOpen(true), SHOW_DELAY_MS);
    return () => window.clearTimeout(t);
  }, []);

  // Countdown to midnight + Esc to close + lock scroll while open
  useEffect(() => {
    if (!open) return;
    const timer = window.setInterval(() => setTimeLeft(timeLeftToday()), 1000);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.clearInterval(timer);
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  const claimOnWhatsApp = () => {
    const text = encodeURIComponent(
      `Hi Amit, I saw today's offer on your website: *${offer.title} (${offer.discount})*. I'd like to claim it. Could you share the details?`
    );
    window.open(`https://wa.me/${WA_NUMBER}?text=${text}`, "_blank", "noopener,noreferrer");
    setOpen(false);
  };

  const viewServices = () => {
    setOpen(false);
    document.getElementById("services")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={() => setOpen(false)}
            aria-hidden="true"
          />

          {/* Modal */}
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="offer-popup-title"
            className="relative w-full max-w-md overflow-hidden rounded-3xl border border-white/10 bg-zinc-900 shadow-[0_0_80px_rgba(59,130,246,0.25)]"
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ type: "spring", damping: 22, stiffness: 260 }}
          >
            {/* Glow header */}
            <div className="relative bg-gradient-to-br from-brand-blue/30 via-brand-violet/20 to-transparent px-6 pt-6 pb-5">
              <button
                onClick={() => setOpen(false)}
                aria-label="Close offer"
                className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white/70 transition-colors hover:bg-white/20 hover:text-white"
              >
                <X size={16} />
              </button>

              <div className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-brand-blue/40 bg-brand-blue/15 px-3 py-1 text-[10px] font-mono font-semibold uppercase tracking-widest text-brand-blue">
                <Sparkles size={11} />
                Today's Offer · {offer.tag}
              </div>

              <div className="flex items-start gap-4">
                <div className="text-5xl leading-none">{offer.emoji}</div>
                <div>
                  <h3 id="offer-popup-title" className="font-display text-2xl font-bold leading-tight text-white">
                    {offer.title}
                  </h3>
                  <p className="mt-1 bg-gradient-to-r from-amber-300 to-orange-400 bg-clip-text font-display text-3xl font-extrabold text-transparent">
                    {offer.discount}
                  </p>
                </div>
              </div>
            </div>

            <div className="px-6 pb-6 pt-4">
              <p className="mb-4 text-sm leading-relaxed text-white/75">{offer.description}</p>

              <ul className="mb-5 space-y-2">
                {offer.perks.map((perk) => (
                  <li key={perk} className="flex items-center gap-2 text-sm text-white/85">
                    <span className="text-emerald-400">✓</span>
                    {perk}
                  </li>
                ))}
              </ul>

              <div className="mb-5 flex items-center justify-center gap-2 rounded-2xl border border-red-500/20 bg-red-500/5 py-2.5 text-sm text-red-300">
                <Clock size={14} />
                Offer ends in <span className="font-mono font-bold text-white">{timeLeft}</span>
              </div>

              <button
                onClick={claimOnWhatsApp}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-brand-blue py-4 font-bold text-white shadow-lg shadow-brand-blue/25 transition-colors hover:bg-brand-blue/90"
              >
                <MessageCircle size={18} />
                Claim Offer on WhatsApp
              </button>

              <button
                onClick={viewServices}
                className="mt-3 flex w-full items-center justify-center gap-1.5 text-xs text-muted-foreground transition-colors hover:text-brand-blue"
              >
                <ArrowRight size={11} />
                View all services
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
