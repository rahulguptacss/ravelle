"use client";

import { motion } from "framer-motion";
import { Compass, Gem, ShieldCheck, Sparkles, Watch } from "lucide-react";
import type { ProcessSectionData } from "../../types";

const EASE = [0.22, 1, 0.36, 1] as const;

function getStepIcon(icon: string) {
  switch (icon.toLowerCase()) {
    case "compass":
      return <Compass className="w-4 h-4" />;
    case "watch":
      return <Watch className="w-4 h-4" />;
    case "gem":
      return <Gem className="w-4 h-4" />;
    case "sparkles":
    default:
      return <Sparkles className="w-4 h-4" />;
  }
}

export default function Process({ data }: { data: ProcessSectionData }) {
  return (
    <section
      id={data.id}
      className="relative py-16 sm:py-20 bg-white overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Sticky Editorial Intro */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-30px" }}
            transition={{ duration: 0.55, ease: EASE }}
            className="lg:col-span-5 lg:sticky lg:top-24"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-sm bg-[#f7f5f0] border border-[#c89d66]/45 mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#c89d66]" />
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#0c121e]">
                {data.eyebrow}
              </span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-semibold text-[#0c121e] leading-[1.12]">
              {data.title}{" "}
              <span className="text-[#9e7440] italic font-normal">
                {data.title_highlight}
              </span>
            </h2>

            <div className="mt-5 mb-5 w-12 h-[1.5px] bg-[#c89d66]" />

            <p className="text-stone-600 text-sm sm:text-base leading-relaxed">
              {data.subtitle}
            </p>
          </motion.div>

          {/* Right Vertical Chronological Timeline */}
          <div className="lg:col-span-7 relative pl-7 sm:pl-9 border-l border-[#c89d66]/40 space-y-6">
            {data.steps.map((item, idx) => (
              <motion.article
                key={item.step}
                initial={{ opacity: 0, x: 18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-25px" }}
                transition={{ duration: 0.5, delay: idx * 0.08, ease: EASE }}
                className="group relative rounded-sm bg-[#f7f5f0] border border-[#0c121e]/12 hover:border-[#c89d66] p-6 sm:p-7 shadow-xs hover:shadow-lg transition-all duration-300"
              >
                {/* Timeline Step Node */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[45px] sm:-left-[53px] top-6 w-8 h-8 rounded-full bg-[#090806] border-2 border-[#c89d66] text-[#dfc08f] font-serif text-xs font-bold flex items-center justify-center shadow-md group-hover:bg-[#c89d66] group-hover:text-[#090806] transition-colors"
                >
                  {item.step}
                </span>

                <div className="flex items-center justify-between gap-3 mb-3">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm bg-white border border-[#c89d66]/35 text-[10px] font-bold uppercase tracking-wider text-[#9e7440]">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#c89d66]" />
                    <span>{item.tag}</span>
                  </div>

                  <div className="w-8 h-8 rounded-sm bg-white border border-[#0c121e]/12 text-[#9e7440] group-hover:bg-[#090806] group-hover:text-[#dfc08f] flex items-center justify-center transition-colors">
                    {getStepIcon(item.icon)}
                  </div>
                </div>

                <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#0c121e] group-hover:text-[#9e7440] transition-colors">
                  {item.title}
                </h3>

                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-stone-600">
                  {item.description}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
