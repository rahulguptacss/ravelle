"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Crown,
  History,
  Settings,
  Sparkles,
  Watch,
} from "lucide-react";
import type { ServicesSectionData } from "../../types";

const EASE = [0.22, 1, 0.36, 1] as const;

function getServiceIcon(icon: string) {
  switch (icon.toLowerCase()) {
    case "settings":
      return <Settings className="w-4 h-4" />;
    case "history":
      return <History className="w-4 h-4" />;
    case "sparkles":
      return <Sparkles className="w-4 h-4" />;
    case "crown":
      return <Crown className="w-4 h-4" />;
    case "watch":
    default:
      return <Watch className="w-4 h-4" />;
  }
}

export default function Services({ data }: { data: ServicesSectionData }) {
  const items = data.items;
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const current = items[activeIdx] ?? items[0];

  useEffect(() => {
    if (isPaused || items.length <= 1 || data.autoplay_ms <= 0) return;
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % items.length);
    }, data.autoplay_ms);
    return () => window.clearInterval(timer);
  }, [isPaused, items.length, data.autoplay_ms]);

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
      className="relative py-16 sm:py-20 bg-white border-y border-[#0c121e]/10 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-30px" }}
          transition={{ duration: 0.55, ease: EASE }}
          className="text-center max-w-3xl mx-auto mb-10 sm:mb-12"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-sm bg-[#f7f5f0] border border-[#c89d66]/45 mb-3">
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

          <p className="mt-2.5 text-stone-600 text-sm sm:text-base leading-relaxed">
            {data.subtitle}
          </p>
        </motion.div>

        {/* Interactive 2-Column Atelier Service Showcase */}
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch"
        >
          {/* Left Architectural Service Selector */}
          <div className="lg:col-span-5 divide-y divide-[#0c121e]/12 border-y border-[#0c121e]/12 flex flex-col justify-between">
            {items.map((item, idx) => {
              const isActive = idx === activeIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  aria-pressed={isActive}
                  className={`relative w-full text-left py-4 px-4 transition-colors flex items-center justify-between gap-4 cursor-pointer group ${
                    isActive ? "bg-[#f7f5f0]" : "hover:bg-[#f7f5f0]/60"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="ravelleServiceBar"
                      className="absolute left-0 top-0 bottom-0 w-1 bg-[#c89d66]"
                      transition={{ type: "spring", stiffness: 360, damping: 32 }}
                    />
                  )}

                  <div className="flex items-center gap-3.5 min-w-0">
                    <div
                      className={`w-9 h-9 rounded-sm border flex items-center justify-center shrink-0 transition-colors ${
                        isActive
                          ? "bg-[#090806] border-[#090806] text-[#dfc08f]"
                          : "bg-white border-[#0c121e]/15 text-[#9e7440] group-hover:border-[#c89d66]"
                      }`}
                    >
                      {getServiceIcon(item.icon)}
                    </div>
                    <div className="min-w-0">
                      <span className="block text-[10px] font-bold uppercase tracking-[0.18em] text-[#9e7440]">
                        {item.number} · {item.tag}
                      </span>
                      <h3 className="font-serif text-lg font-semibold text-[#0c121e] truncate">
                        {item.title}
                      </h3>
                    </div>
                  </div>

                  <ArrowUpRight
                    className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                      isActive
                        ? "text-[#9e7440] translate-x-0.5 -translate-y-0.5"
                        : "text-stone-400 group-hover:text-[#9e7440]"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right Spotlight Service Preview Card */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="flex-1 flex flex-col rounded-sm overflow-hidden bg-[#090806] text-white border border-[#c89d66]/35 shadow-2xl">
              <div className="relative flex-1 min-h-[260px] sm:min-h-[320px] w-full overflow-hidden bg-[#0c121e]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.image}
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4, ease: EASE }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={current.image}
                      alt={current.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 56vw"
                      className="object-cover"
                    />
                  </motion.div>
                </AnimatePresence>

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090806] via-[#090806]/25 to-transparent z-10" />

                <div className="absolute top-4 left-4 z-20 inline-flex items-center gap-2 px-3 py-1.5 rounded-sm bg-[#090806]/85 backdrop-blur-md border border-[#c89d66]/45">
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#dfc08f]">
                    {current.number} · {current.tag}
                  </span>
                </div>
              </div>

              <div className="relative z-20 p-6 sm:p-7 bg-[#090806] border-t border-[#c89d66]/25 flex flex-col sm:flex-row sm:items-end justify-between gap-5">
                <div className="max-w-xl">
                  <h3 className="font-serif text-2xl font-semibold text-white">
                    {current.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-stone-300 leading-relaxed">
                    {current.description}
                  </p>
                </div>

                <a
                  href={current.link_href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo(current.link_href);
                  }}
                  className="inline-flex items-center justify-center gap-2 rounded-sm bg-[#c89d66] hover:bg-[#dfc08f] text-[#090806] px-5 py-3 text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-colors shrink-0 group"
                >
                  <span>{current.link_text}</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
