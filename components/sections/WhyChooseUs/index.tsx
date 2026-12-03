"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  Gem,
  ShieldCheck,
  Watch,
} from "lucide-react";
import type { WhyChooseUsSectionData } from "../../types";

const EASE = [0.22, 1, 0.36, 1] as const;

function getPillarIcon(icon: string) {
  switch (icon.toLowerCase()) {
    case "watch":
      return <Watch className="w-8 h-8 stroke-[1.6]" />;
    case "gem":
      return <Gem className="w-8 h-8 stroke-[1.6]" />;
    case "award":
      return <Award className="w-8 h-8 stroke-[1.6]" />;
    case "shield":
    default:
      return <ShieldCheck className="w-8 h-8 stroke-[1.6]" />;
  }
}

export default function WhyChooseUs({ data }: { data: WhyChooseUsSectionData }) {
  return (
    <section
      id={data.id}
      className="relative py-16 sm:py-20 lg:py-24 bg-[#090806] text-white overflow-hidden"
    >
      {/* Subtle Golden Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/2 -translate-x-1/2 w-[560px] h-[260px] rounded-full bg-[#c89d66]/10 blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.55, ease: EASE }}
          className="text-center max-w-3xl mx-auto mb-12 sm:mb-14"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-sm bg-[#14110c] border border-[#c89d66]/40 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#dfc08f]" />
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#dfc08f]">
              {data.eyebrow}
            </span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[44px] font-semibold text-white leading-[1.12]">
            {data.title}{" "}
            <span className="text-[#dfc08f] italic font-normal">
              {data.title_highlight}
            </span>
          </h2>

          <p className="mt-3 text-stone-300 text-sm sm:text-base leading-relaxed">
            {data.subtitle}
          </p>
        </motion.div>

        {/* 4-Column Circular-Icon Cards with Dotted Connectors */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {data.items.map((item, idx) => {
            const isEven = idx % 2 === 1;
            const num = String(idx + 1).padStart(2, "0");
            return (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ duration: 0.5, delay: idx * 0.08, ease: EASE }}
                whileHover={{ y: -5 }}
                className="group relative rounded-2xl bg-[#13110e]/90 border border-white/15 hover:border-[#c89d66]/70 p-6 sm:p-7 flex flex-col justify-between shadow-xl transition-all duration-300"
              >
                {/* Dotted Connector Arrow to Next Card (Desktop) */}
                {idx < data.items.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="hidden lg:flex items-center absolute top-[62px] -right-5 w-4 z-20 text-stone-400"
                  >
                    <span className="w-full border-t border-dotted border-stone-400/70" />
                    <span className="-ml-1 text-[10px] leading-none">›</span>
                  </div>
                )}

                <div>
                  {/* Large Circular Icon Medallion */}
                  <div className="flex justify-center mb-6">
                    <div
                      className={`w-20 h-20 rounded-full flex items-center justify-center shadow-lg transition-transform duration-300 group-hover:scale-105 ${
                        isEven
                          ? "bg-[#f7f5f0] text-[#090806]"
                          : "bg-[#c89d66] text-[#090806]"
                      }`}
                    >
                      {getPillarIcon(item.icon)}
                    </div>
                  </div>

                  {/* Step Number */}
                  <div className="font-serif text-2xl font-bold text-[#dfc08f] leading-none">
                    {num}
                  </div>

                  {/* Uppercase Title */}
                  <h3 className="mt-2 font-sans text-base sm:text-[17px] font-bold uppercase tracking-wide text-white leading-snug">
                    {item.title}
                  </h3>

                  {/* Short Gold Hairline Divider */}
                  <div className="mt-3 mb-3.5 w-8 h-[2px] bg-[#c89d66]" />

                  {/* Description */}
                  <p className="text-xs sm:text-[13.5px] text-stone-300 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {/* Bottom Arrow */}
                <div className="mt-6 pt-1 text-[#dfc08f] group-hover:translate-x-1 transition-transform">
                  <ArrowRight className="w-5 h-5" />
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
