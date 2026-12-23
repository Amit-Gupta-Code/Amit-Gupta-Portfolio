import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { PROJECTS } from "@/constants";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Github, ExternalLink, Globe } from "lucide-react";

// Brand glyphs (Simple Icons, CC0). Shown on plain buttons, not the official store badges.
function GooglePlayIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M22.018 13.298l-3.919 2.218-3.515-3.493 3.543-3.521 3.891 2.202a1.49 1.49 0 0 1 0 2.594zM1.337.924a1.486 1.486 0 0 0-.112.568v21.017c0 .217.045.419.124.6l11.155-11.087L1.337.924zm12.207 10.065l3.258-3.238L3.45.195a1.466 1.466 0 0 0-.946-.179l11.04 10.973zm0 2.067l-11 10.933c.298.036.612-.016.906-.183l13.324-7.54-3.23-3.21z" />
    </svg>
  );
}

function AppleIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701" />
    </svg>
  );
}

const linkButton = "rounded-full flex-1 min-w-[9rem] gap-2 border-white/10 hover:border-brand-blue hover:text-brand-blue";
const liveOnPlay = PROJECTS.filter(p => p.playStore || p.platforms?.includes("Android")).length;
const liveOnAppStore = PROJECTS.filter(p => p.appStore).length;

export function ProjectShowcase() {
  const [filter, setFilter] = useState("All");
  const categories = ["All", ...Array.from(new Set(PROJECTS.map(p => p.category)))];

  const filteredProjects = filter === "All" 
    ? PROJECTS 
    : PROJECTS.filter(p => p.category === filter);

  return (
    <section id="projects" className="section-padding bg-black/20">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-8">
          <div className="text-left">
            <Badge className="mb-4">Portfolio</Badge>
            <h2 className="font-display text-4xl md:text-6xl font-bold text-white mb-4">Case Studies</h2>
            <p className="text-muted-foreground max-w-xl">
              A curated selection of high-impact projects that demonstrate my technical breadth and business focus.
            </p>
            <p className="mt-4 inline-flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-white/90">
              <span className="inline-flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" aria-hidden="true" />
                <GooglePlayIcon size={14} />
                {liveOnPlay} apps on Google Play
              </span>
              <span className="inline-flex items-center gap-2">
                <AppleIcon size={14} />
                {liveOnAppStore} on the App Store
              </span>
            </p>
          </div>
          
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <Button
                key={cat}
                variant={filter === cat ? "default" : "outline"}
                className={`rounded-full px-6 transition-all ${filter === cat ? "bg-brand-blue" : "hover:border-brand-blue"}`}
                onClick={() => setFilter(cat)}
              >
                {cat}
              </Button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-10">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="group relative"
              >
                <div className="relative aspect-video rounded-3xl overflow-hidden glass mb-6 border-white/5 group-hover:border-brand-blue/30 transition-all">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
                  
                  {project.icon && (
                    <div className="absolute bottom-4 left-4 flex items-end gap-3">
                      <img
                        src={project.icon}
                        alt={`${project.title.split(" — ")[0]} app icon`}
                        width={64}
                        height={64}
                        loading="lazy"
                        decoding="async"
                        className="w-14 h-14 md:w-16 md:h-16 rounded-2xl ring-2 ring-white/20 shadow-2xl shadow-black/60"
                      />
                      {project.platforms && (
                        <div className="flex gap-1.5 mb-1">
                          {project.platforms.map(platform => (
                            <span key={platform} className="inline-flex items-center gap-1 rounded-full bg-black/75 backdrop-blur-md border border-white/10 px-2.5 py-1 text-[11px] font-medium text-white">
                              {platform === "iOS" ? <AppleIcon size={11} /> : <GooglePlayIcon size={11} />}
                              {platform}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  <div className="absolute top-4 right-4 flex gap-2">
                    <Badge className="bg-black/80 backdrop-blur-md border-white/10 text-white font-medium flex items-center gap-1.5">
                      <Globe size={14} className="text-brand-blue" />
                      {project.country}
                    </Badge>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map(tag => (
                    <span key={tag} className="text-[10px] font-mono uppercase tracking-widest text-brand-blue bg-brand-blue/10 px-2 py-0.5 rounded">
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-brand-blue transition-colors">{project.title}</h3>
                <p className="text-muted-foreground mb-4 line-clamp-2">{project.description}</p>
                
                <div className="p-4 rounded-xl bg-white/5 border border-white/5 mb-6">
                  <p className="text-xs font-mono text-muted-foreground uppercase mb-1">Key Result</p>
                  <p className="text-sm text-white font-medium">{project.results}</p>
                </div>

                <div className="flex flex-wrap gap-3">
                  {project.playStore && (
                    <a
                      href={project.playStore}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} on Google Play`}
                      className={buttonVariants({ variant: "outline", className: linkButton })}
                    >
                      <GooglePlayIcon /> Google Play
                    </a>
                  )}
                  {project.appStore && (
                    <a
                      href={project.appStore}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} on the App Store`}
                      className={buttonVariants({ variant: "outline", className: linkButton })}
                    >
                      <AppleIcon /> App Store
                    </a>
                  )}
                  {project.website && (
                    <a
                      href={project.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} website`}
                      className={buttonVariants({ variant: "outline", className: linkButton })}
                    >
                      Website <ExternalLink size={16} />
                    </a>
                  )}
                  {project.demo && project.demo !== "#" ? (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={buttonVariants({ variant: "outline", className: linkButton })}
                    >
                      Live Demo <ExternalLink size={16} />
                    </a>
                  ) : project.demo && (
                    <Button variant="outline" className={linkButton}>
                      Live Demo <ExternalLink size={16} />
                    </Button>
                  )}
                  {project.github && (
                    <Button variant="ghost" size="icon" className="rounded-full border border-white/10 hover:bg-brand-blue/10">
                      <Github size={20} />
                    </Button>
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
