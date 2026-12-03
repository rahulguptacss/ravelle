"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Minus, Plus } from "lucide-react";
import type { FaqSectionData } from "../../types";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Faq({ data }: { data: FaqSectionData }) {
  const [openIdx, setOpenIdx] = useState<number>(0);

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
      className="relative py-16 sm:py-20 bg-[#f7f5f0] border-t border-[#0c121e]/10 overflow-x-clip"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.55, ease: EASE }}
          className="text-center max-w-3xl mx-auto mb-10 sm:mb-12"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-sm bg-white border border-[#c89d66]/45 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#c89d66]" />
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#0c121e]">
              {data.eyebrow}
            </span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0c121e] leading-tight">
            {data.title}{" "}
            <span className="text-[#9e7440] italic font-normal">
              {data.title_highlight}
            </span>
          </h2>

          <p className="mt-2.5 text-sm sm:text-base text-stone-600 leading-relaxed">
            {data.subtitle}
          </p>
        </motion.div>

        {/* 2-Column Interactive FAQ Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
          {data.items.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <motion.div
                key={item.question}
                layout
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-20px" }}
                transition={{ duration: 0.4, delay: idx * 0.05, ease: EASE }}
                className={`rounded-xl border transition-all overflow-hidden ${
                  isOpen
                    ? "bg-white border-[#c89d66] shadow-lg"
                    : "bg-white/90 border-[#0c121e]/12 hover:border-[#c89d66]/60 shadow-xs"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="w-full min-h-[108px] p-5 sm:p-6 flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <div className="min-w-0 flex-1">
                    <span className="font-serif text-xs font-bold text-[#9e7440] block mb-1">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="font-serif text-base sm:text-lg font-semibold leading-snug text-[#0c121e] block">
                      {item.question}
                    </span>
                  </div>

                  <span
                    className={`mt-1 w-8 h-8 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                      isOpen
                        ? "bg-[#090806] border-[#090806] text-[#dfc08f]"
                        : "bg-[#f7f5f0] border-[#0c121e]/15 text-[#0c121e]"
                    }`}
                  >
                    {isOpen ? (
                      <Minus className="w-3.5 h-3.5" />
                    ) : (
                      <Plus className="w-3.5 h-3.5" />
                    )}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.24, ease: EASE }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 sm:px-6 pb-5 pt-2 border-t border-[#0c121e]/10 text-xs sm:text-sm text-stone-600 leading-relaxed">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Obsidian Concierge Callout */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-20px" }}
          transition={{ duration: 0.5, ease: EASE }}
          className="mt-9 rounded-2xl bg-[#090806] text-white p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 border border-[#c89d66]/35 shadow-xl"
        >
          <div>
            <h3 className="font-serif text-xl sm:text-2xl font-semibold text-white">
              {data.support_box.title}
            </h3>
            <p className="text-xs sm:text-sm text-stone-300 mt-1.5 max-w-2xl">
              {data.support_box.subtitle}
            </p>
          </div>

          <a
            href={data.support_box.button_href}
            onClick={(e) => {
              e.preventDefault();
              scrollTo(data.support_box.button_href);
            }}
            className="inline-flex items-center gap-2 rounded-full bg-[#c89d66] hover:bg-[#dfc08f] text-[#090806] px-6 py-3 text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-colors shrink-0 group"
          >
            <span>{data.support_box.button_text}</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
