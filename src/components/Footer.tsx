"use client";

import { Github, Linkedin, Facebook, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="pb-10 pt-6">
      <div className="mx-auto max-w-6xl px-4">
        <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-5 md:p-6 shadow-[0_18px_55px_rgba(0,0,0,0.30)]">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm font-semibold text-white/90">
                Muhtasim Shahriar
              </p>
              <p className="mt-1 text-xs text-white/55">
                Web Developer • Networking (CCNA/MikroTik) • Windows Server
                2016/2019
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <a
                href="https://github.com/sayemmuhtasim"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-blue-500/10 px-3 py-2 text-xs text-white/80 hover:bg-blue-500/15 transition"
              >
                <Github size={16} />
                GitHub
              </a>

              <a
                href="https://www.linkedin.com/in/muhtasim-shahriar-8491392b4/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-blue-500/10 px-3 py-2 text-xs text-white/80 hover:bg-blue-500/15 transition"
              >
                <Linkedin size={16} />
                LinkedIn
              </a>

              <a
                href="https://www.facebook.com/profile.php?id=100094912385879&mibextid=ZbWKwL"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-blue-500/10 px-3 py-2 text-xs text-white/80 hover:bg-blue-500/15 transition"
              >
                <Facebook size={16} />
                Facebook
              </a>

              <a
                href="mailto:sayemmuhtasim@gmail.com"
                className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-blue-500/10 px-3 py-2 text-xs text-white/80 hover:bg-blue-500/15 transition"
              >
                <Mail size={16} />
                Email
              </a>
            </div>
          </div>

          <div className="mt-4 flex flex-col gap-2 border-t border-white/10 pt-4 md:flex-row md:items-center md:justify-between">
            <p className="text-xs text-white/45">
              © {new Date().getFullYear()} Muhtasim Shahriar. All rights reserved.
            </p>

            <p className="text-xs text-white/45">
              Built with Next.js • Deployed on Vercel
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}