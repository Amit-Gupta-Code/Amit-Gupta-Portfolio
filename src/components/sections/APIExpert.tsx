import React from "react";
import { motion } from "motion/react";
import {
  Map, Shield, UserCheck, PlayCircle, Cloud, Bell, BarChart3, Fingerprint,
  KeyRound, MapPin, Database, FileSpreadsheet, CheckCircle2,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";

const APIS = [
  { name: "Google Maps", use: "Store locators, routes & live delivery tracking", icon: Map, color: "text-red-400" },
  { name: "Firebase", use: "Realtime data, auth, storage & hosting", icon: Cloud, color: "text-yellow-400" },
  { name: "OAuth 2.0", use: "Secure, consented access to Google user data", icon: Shield, color: "text-blue-400" },
  { name: "Google Login", use: "One-tap sign-in on web & Android", icon: UserCheck, color: "text-green-400" },
  { name: "YouTube API", use: "Channel stats, playlists & video embeds", icon: PlayCircle, color: "text-red-500" },
  { name: "Push (FCM)", use: "Targeted alerts on Android, iOS & web", icon: Bell, color: "text-purple-400" },
  { name: "Analytics (GA4)", use: "Event tracking & conversion funnels", icon: BarChart3, color: "text-cyan-400" },
  { name: "Biometrics", use: "Fingerprint & face login on Android", icon: Fingerprint, color: "text-indigo-400" },
];

const CAPABILITIES = [
  {
    icon: KeyRound,
    title: "Authentication & Identity",
    desc: "Sign-in that users trust and admins can audit — social login, role-based access and server-to-server auth.",
    tech: ["OAuth 2.0", "Google Sign-In", "Firebase Auth", "Service Accounts"],
  },
  {
    icon: MapPin,
    title: "Maps & Location",
    desc: "Location features for delivery, booking and field-service apps, from address autocomplete to live tracking.",
    tech: ["Maps SDK", "Places", "Directions", "Distance Matrix", "Geocoding"],
  },
  {
    icon: Database,
    title: "Firebase & Cloud Backend",
    desc: "Realtime sync, serverless logic and push notifications that keep web and mobile apps in step.",
    tech: ["Firestore", "Realtime DB", "Cloud Functions", "FCM", "Cloud Storage"],
  },
  {
    icon: FileSpreadsheet,
    title: "Workspace Automation",
    desc: "Connect your app to the tools your team already uses — auto-generated reports, synced bookings and email workflows.",
    tech: ["Sheets", "Drive", "Gmail", "Calendar"],
  },
];

const PRODUCTION_CHECKLIST = [
  "Restricted API keys",
  "Token refresh & revocation",
  "Quota & billing alerts",
  "Retry with backoff",
  "Cost-optimised API calls",
];

export function APIExpertSection() {
  return (
    <section className="section-padding bg-black overflow-hidden relative">
      {/* Background Flow Lines */}
      <div className="absolute inset-0 z-0 opacity-10 pointer-events-none">
        <svg width="100%" height="100%" className="absolute inset-0">
          <pattern id="grid" width="100" height="100" patternUnits="userSpaceOnUse">
            <path d="M 100 0 L 0 0 0 100" fill="none" stroke="white" strokeWidth="0.5"/>
          </pattern>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>
      <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-brand-blue/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="container mx-auto relative z-10 px-4">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* API toolkit */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="order-last lg:order-first"
          >
            <div className="glass-dark rounded-[2rem] border border-white/5 p-5 sm:p-6">
              <div className="flex items-center justify-between mb-5">
                <p className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">Google API Toolkit</p>
                <span className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-widest text-green-500">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                  In production
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {APIS.map((api, i) => (
                  <motion.div
                    key={api.name}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05 }}
                    className="group flex items-start gap-3 p-4 rounded-2xl bg-white/[0.03] border border-white/5 hover:border-brand-blue/30 hover:bg-white/[0.06] transition-colors"
                  >
                    <div className={`p-2 rounded-xl bg-white/5 ${api.color} group-hover:scale-110 transition-transform`}>
                      <api.icon size={20} />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-white">{api.name}</p>
                      <p className="text-xs text-muted-foreground leading-snug mt-0.5">{api.use}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Copy & capabilities */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <Badge className="mb-4 bg-brand-blue/10 text-brand-blue border-brand-blue/20">Advanced Integration</Badge>
            <h2 className="font-display text-4xl md:text-6xl font-bold text-white mb-6">Google API <br /><span className="text-brand-blue">Mastery</span></h2>
            <p className="text-muted-foreground text-lg mb-8">
              Connecting your business to world-class infrastructure. I build secure, production-ready integrations with Google Cloud, Firebase and Workspace APIs — for web apps, Android apps and automation systems — so your product can authenticate users, use location, sync data in real time and automate everyday work.
            </p>

            <div className="space-y-3">
              {CAPABILITIES.map((item) => (
                <div key={item.title} className="flex gap-4 p-4 rounded-2xl hover:bg-white/5 transition-colors border border-transparent hover:border-white/5">
                  <div className="mt-0.5 p-2 h-fit rounded-xl bg-brand-blue/10 text-brand-blue"><item.icon size={20} /></div>
                  <div>
                    <h3 className="text-white font-bold mb-1">{item.title}</h3>
                    <p className="text-sm text-muted-foreground mb-2">{item.desc}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {item.tech.map((t) => (
                        <span key={t} className="text-[10px] font-mono uppercase tracking-wider text-brand-blue bg-brand-blue/10 px-2 py-0.5 rounded">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 p-4 rounded-2xl bg-white/[0.03] border border-white/5">
              <p className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground mb-3">Built for production</p>
              <ul className="flex flex-wrap gap-x-5 gap-y-2">
                {PRODUCTION_CHECKLIST.map((item) => (
                  <li key={item} className="flex items-center gap-1.5 text-xs text-white/80">
                    <CheckCircle2 size={14} className="text-green-500 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
