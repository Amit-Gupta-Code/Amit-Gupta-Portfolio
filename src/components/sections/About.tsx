import React from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  Globe,
  Bot,
  Smartphone,
  LayoutDashboard,
  MessageCircle,
  ClipboardList,
  Rocket,
  CheckCircle2,
} from "lucide-react";

type Solution = {
  icon: React.ElementType;
  color: string;
  bg: string;
  title: string;
  problem: string;
  result: string;
};

/** Written for business owners: what hurts → what they get. */
const solutions: Solution[] = [
  {
    icon: Globe,
    color: "text-brand-blue",
    bg: "bg-brand-blue/10",
    title: "Get More Customers Online",
    problem: "People can't find you on Google.",
    result: "A fast website + Google listing that brings you calls and enquiries.",
  },
  {
    icon: Bot,
    color: "text-violet-400",
    bg: "bg-violet-500/10",
    title: "Save Hours Every Day",
    problem: "Your team repeats the same work and replies daily.",
    result: "WhatsApp bots and AI automation that do it for you, 24/7.",
  },
  {
    icon: Smartphone,
    color: "text-green-400",
    bg: "bg-green-500/10",
    title: "Your Own Mobile App",
    problem: "Customers buy once and forget you.",
    result: "An Android app with offers and notifications that bring them back.",
  },
  {
    icon: LayoutDashboard,
    color: "text-cyan-400",
    bg: "bg-cyan-500/10",
    title: "Run Everything in One Place",
    problem: "Billing, stock and staff are spread across Excel and registers.",
    result: "One simple dashboard to manage your whole business from your phone.",
  },
];

const steps = [
  { icon: MessageCircle, label: "Tell me your problem", sub: "Free call or WhatsApp chat" },
  { icon: ClipboardList, label: "Get a clear plan & price", sub: "Within 24 hours, no hidden cost" },
  { icon: Rocket, label: "I build & launch it", sub: "With training and support" },
];

const promises = ["8+ years experience", "Fixed price, no surprises", "Support after launch"];

export function AboutSection() {
  const reduced = !!useReducedMotion();

  const fadeUp = (delay = 0) =>
    reduced
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.15 },
          transition: { duration: 0.5, delay },
        };

  return (
    <section id="about" className="section-padding bg-black/40 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: plain-language pitch */}
          <motion.div {...fadeUp()}>
            <p className="mb-3 text-xs font-mono font-semibold uppercase tracking-widest text-brand-blue">
              What I do for your business
            </p>
            <h2 className="font-display text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
              You run the business.
              <br />
              <span className="text-brand-blue">I build the tech that grows it.</span>
            </h2>
            <p className="text-white/70 text-lg mb-8 leading-relaxed">
              Websites, mobile apps and automation that{" "}
              <span className="text-white font-semibold">bring more customers</span>,{" "}
              <span className="text-white font-semibold">save your team's time</span> and{" "}
              <span className="text-white font-semibold">cut manual work</span>. No technical knowledge needed
              from your side.
            </p>

            {/* How it works */}
            <div className="mb-8 space-y-3">
              {steps.map((step, i) => (
                <div key={step.label} className="flex items-center gap-4 rounded-2xl border border-white/5 bg-white/[0.03] p-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-blue/15 text-brand-blue">
                    <step.icon size={20} />
                  </div>
                  <div>
                    <p className="font-semibold text-white">
                      <span className="mr-2 font-mono text-brand-blue">{i + 1}.</span>
                      {step.label}
                    </p>
                    <p className="text-sm text-white/55">{step.sub}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-x-6 gap-y-3">
              {promises.map((p) => (
                <span key={p} className="flex items-center gap-2 text-sm font-medium text-white/85">
                  <CheckCircle2 size={16} className="text-emerald-400" />
                  {p}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Right: solution cards, always fully visible */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {solutions.map((s, i) => (
              <motion.div
                key={s.title}
                {...fadeUp(0.08 * i)}
                className="glass group flex flex-col rounded-2xl border border-white/10 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand-blue/40 hover:shadow-[0_20px_50px_rgba(59,130,246,0.18)]"
              >
                <div className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl ${s.bg} ${s.color} transition-transform group-hover:scale-110`}>
                  <s.icon size={26} />
                </div>
                <h3 className="mb-3 text-lg font-bold text-white">{s.title}</h3>
                <p className="mb-2 text-sm text-red-300/90">
                  <span className="font-semibold">Problem:</span> {s.problem}
                </p>
                <p className="text-sm text-emerald-300/90">
                  <span className="font-semibold">You get:</span> {s.result}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
