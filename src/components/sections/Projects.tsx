"use client";

import { motion } from "framer-motion";
import GlassCard from "@/components/ui/GlassCard";

const projects = [
  {
    title: "UniMate",
    desc: "University life organizer app UI concept + features.",
    tags: ["UI/UX", "React", "Design"],
    link: "#",
  },
  {
    title: "Green Salad",
    desc: "Food ordering app screens and flow.",
    tags: ["Mobile UI", "Branding"],
    link: "#",
  },
  {
    title: "Networking Lab",
    desc: "Windows Server + AD DS lab setup and policies.",
    tags: ["Windows Server", "AD", "GPO"],
    link: "#",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="mt-10 scroll-mt-24">
      <div className="flex items-end justify-between gap-4">
        <h2 className="text-xl font-semibold">Projects</h2>
        <p className="text-sm text-white/60">Selected work</p>
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-3">
        {projects.map((p, idx) => (
          <motion.div
            key={p.title}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: idx * 0.05 }}
          >
            <GlassCard className="p-5 h-full">
              <h3 className="text-lg font-semibold">{p.title}</h3>
              <p className="mt-2 text-sm text-white/75">{p.desc}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-2xl border border-white/12 bg-white/8 px-3 py-1.5 text-xs text-white/80"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <a
                href={p.link}
                className="mt-5 inline-block text-sm font-semibold text-white/85 hover:text-white"
              >
                View →
              </a>
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
}