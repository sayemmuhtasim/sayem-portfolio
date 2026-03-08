"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section id="home" className="pt-12 md:pt-16">
      <div className="grid gap-6 md:grid-cols-2 md:items-center">
        {/* Left */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-white/70">Hi, I’m</p>

          <h1 className="mt-2 text-4xl font-semibold leading-tight md:text-5xl">
            Muhtasim Shahriar
          </h1>

          <p className="mt-4 text-white/75">
            I build modern, responsive web apps with smooth UI and practical
            back-end workflows.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#projects" className="btn-primary">
              View Projects
            </a>
            <a href="#contact" className="btn-glass">
              Contact
            </a>
          </div>

          <p className="mt-6 text-xs text-white/55">
            Based in Bangladesh • Open to internships & freelance
          </p>
        </motion.div>

        {/* Right: borderless glass card + ONLY one glowing border on image */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          {/* Borderless glass container (no border box) */}
          <div className="rounded-3xl bg-white/5 backdrop-blur-xl shadow-[0_18px_55px_rgba(0,0,0,0.35)] p-6 md:p-8">
            <div className="flex justify-center">
              {/* Single border + soft blurry glow */}
              <div
                className="relative h-72 w-72 md:h-80 md:w-80 overflow-hidden rounded-[2rem] bg-white/5
                           border border-blue-300/25
                           shadow-[0_0_0_1px_rgba(59,130,246,0.18),0_0_50px_rgba(59,130,246,0.16)]"
              >
                <Image
                  src="/me.png"
                  alt="Profile photo"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}