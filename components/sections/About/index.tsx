"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Compass } from "lucide-react";
import type { AboutSectionData } from "../../types";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function About({ data }: { data: AboutSectionData }) {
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
      className="relative py-16 sm:py-20 lg:py-24 bg-[#f7f5f0] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left: Layered Architectural Gallery & Heritage Stamp */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="lg:col-span-6 relative pb-8 sm:pb-10 pr-4 sm:pr-10"
          >
            {/* Main Portrait Frame */}
            <div className="relative rounded-sm bg-white p-2.5 border border-[#0c121e]/12 shadow-xl">
              <div className="relative aspect-[4/4.3] w-full overflow-hidden rounded-sm bg-[#090806]">
                <Image
                  src={data.image_primary}
                  alt={data.image_primary_alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 46vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#090806]/55 via-transparent to-transparent" />
              </div>
            </div>

            {/* Top-Left Obsidian Heritage Stamp */}
            <div className="absolute top-6 left-6 z-10 rounded-sm bg-[#090806]/95 backdrop-blur-sm text-white px-5 py-3.5 border border-[#c89d66]/55 shadow-2xl max-w-[205px]">
              <div className="font-serif text-3xl sm:text-4xl font-semibold text-[#dfc08f] leading-none">
                {data.experience_years}
              </div>
              <p className="text-[11px] text-stone-300 mt-1.5 leading-snug">
                {data.experience_text}
              </p>
            </div>

            {/* Bottom-Right Overlapping Secondary Watch Inset */}
            <div className="absolute bottom-0 right-0 z-10 w-44 sm:w-56 rounded-sm bg-white p-1.5 border border-[#c89d66]/60 shadow-2xl">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm bg-[#090806]">
                <Image
                  src={data.image_secondary}
                  alt={data.image_secondary_alt}
                  fill
                  sizes="224px"
                  className="object-cover"
                />
              </div>
            </div>
          </motion.div>

          {/* Right: Editorial Narrative & 2x2 Hallmark Cards */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="lg:col-span-6 space-y-6"
          >
            <div>
              <div className="flex items-center gap-3 mb-3">
                <span className="w-8 h-[1.5px] bg-[#c89d66]" />
                <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#9e7440]">
                  {data.eyebrow}
                </span>
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[44px] font-semibold text-[#0c121e] leading-[1.12]">
                {data.title}{" "}
                <span className="text-[#9e7440] italic font-normal">
                  {data.title_highlight}
                </span>
              </h2>

              <p className="mt-4 text-stone-600 text-sm sm:text-base leading-relaxed">
                {data.description}
              </p>
            </div>

            {/* Architectural Numbered Hallmark Rows */}
            <div className="divide-y divide-[#0c121e]/12 border-y border-[#0c121e]/12">
              {data.checklist.map((item, idx) => (
                <div
                  key={item}
                  className="py-3.5 flex items-center justify-between gap-4 group"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <span className="font-serif text-sm font-semibold text-[#9e7440] shrink-0">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="text-sm sm:text-[15px] font-medium text-[#0c121e] group-hover:text-[#9e7440] transition-colors">
                      {item}
                    </span>
                  </div>
                  <CheckCircle2 className="w-4 h-4 text-[#c89d66] shrink-0" />
                </div>
              ))}
            </div>

            {/* Action CTA & Salon Stat */}
            <div className="pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#0c121e]/12">
              <a
                href={data.action_button_href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo(data.action_button_href);
                }}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-sm border border-[#0c121e] bg-[#0c121e] hover:bg-[#c89d66] hover:border-[#c89d66] text-[#dfc08f] hover:text-[#090806] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.16em] transition-colors group"
              >
                <span>{data.action_button_text}</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </a>

              <div className="flex items-center justify-center sm:justify-start gap-3">
                <div className="w-10 h-10 rounded-sm bg-white border border-[#c89d66]/40 flex items-center justify-center text-[#9e7440] shrink-0">
                  <Compass className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm font-bold text-[#0c121e] leading-none">
                    {data.trust_stat_title}
                  </div>
                  <div className="text-[11px] text-stone-600 mt-1">
                    {data.trust_stat_subtitle}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
