"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import type { HeroSectionData } from "../../types";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Hero({ data }: { data: HeroSectionData }) {
  const scrollTo = (href: string) => {
    if (!href.startsWith("#")) return;
    const el = document.getElementById(href.slice(1));
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
      window.history.replaceState(null, "", href);
    }
  };

  return (
    <section
      id={data.id}
      className="relative bg-[#090806] text-white overflow-hidden min-h-[580px] lg:min-h-[660px] flex items-center"
    >
      {/* Full-Bleed Hero Watch Background Image */}
      <Image
        src={data.image}
        alt={data.image_alt}
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />

      {/* Obsidian Readability & Spotlight Overlays */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#090806]/95 via-[#090806]/75 to-[#090806]/25"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090806] via-transparent to-[#090806]/45"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[10%] w-[420px] h-[520px] rotate-[24deg] bg-gradient-to-b from-[#dfc08f]/22 via-[#c89d66]/8 to-transparent blur-3xl"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-16 sm:py-20 lg:py-24">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE }}
          className="max-w-xl space-y-6"
        >
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-[62px] font-medium leading-[1.06] tracking-tight text-white">
            <span className="block">{data.title_start}</span>
            <span className="block text-[#dfc08f]">
              {data.title_highlight}
            </span>
            <span className="block">{data.title_end}</span>
          </h1>

          <div className="w-10 h-[1.5px] bg-[#c89d66]" />

          <p className="text-xs sm:text-[13px] font-medium uppercase tracking-[0.22em] text-stone-200 leading-relaxed max-w-md">
            {data.description}
          </p>

          <div className="pt-2">
            <a
              href={data.primary_button_href}
              onClick={(e) => {
                e.preventDefault();
                scrollTo(data.primary_button_href);
              }}
              className="inline-flex items-center gap-3 rounded-sm border border-[#c89d66]/70 bg-[#090806]/45 backdrop-blur-xs hover:bg-[#c89d66] text-[#dfc08f] hover:text-[#090806] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] transition-colors group"
            >
              <span>{data.primary_button_text}</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
