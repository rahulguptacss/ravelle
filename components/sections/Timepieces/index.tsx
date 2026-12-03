"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Watch } from "lucide-react";
import type { TimepiecesSectionData } from "../../types";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Timepieces({ data }: { data: TimepiecesSectionData }) {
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
      className="relative py-16 sm:py-20 bg-[#f7f5f0] border-y border-[#0c121e]/10 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-30px" }}
          transition={{ duration: 0.55, ease: EASE }}
          className="text-center max-w-3xl mx-auto mb-10 sm:mb-12"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-sm bg-white border border-[#c89d66]/45 mb-3">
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

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {data.items.map((item, idx) => (
            <motion.article
              key={item.reference}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-20px" }}
              transition={{ duration: 0.5, delay: idx * 0.07, ease: EASE }}
              whileHover={{ y: -5 }}
              className="group bg-white rounded-sm p-2.5 border border-[#0c121e]/12 hover:border-[#c89d66] shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-[4/4.5] w-full overflow-hidden rounded-sm bg-[#090806]">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#090806]/90 via-transparent to-transparent" />

                  <div className="absolute top-3 right-3 flex items-center justify-end">
                    <span className="w-7 h-7 rounded-sm bg-[#090806]/85 backdrop-blur-sm border border-[#c89d66]/45 text-[#dfc08f] flex items-center justify-center">
                      <Watch className="w-3.5 h-3.5" />
                    </span>
                  </div>

                  <div className="absolute bottom-3 left-3 right-3">
                    <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#dfc08f]">
                      {item.calibre}
                    </p>
                    <h3 className="mt-0.5 font-serif text-xl font-semibold text-white">
                      {item.name}
                    </h3>
                  </div>
                </div>

                <p className="mt-3 px-1.5 text-xs text-stone-600 leading-relaxed">
                  {item.specs}
                </p>
              </div>

              <div className="mt-4 pt-3 px-1.5 pb-1 border-t border-[#0c121e]/10 flex items-center justify-between">
                <a
                  href={item.cta_href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo(item.cta_href);
                  }}
                  className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#0c121e] group-hover:text-[#9e7440] transition-colors"
                >
                  <span>{item.cta_text}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
