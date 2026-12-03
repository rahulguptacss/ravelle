"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { motion, type PanInfo } from "framer-motion";
import { ArrowLeft, ArrowRight, Quote, Star } from "lucide-react";
import type { TestimonialsSectionData } from "../../types";

const SLIDE_EASE = [0.22, 1, 0.36, 1] as const;

export default function Testimonials({
  data,
}: {
  data: TestimonialsSectionData;
}) {
  const items = data.items;
  const total = items.length;

  const [cardsPerView, setCardsPerView] = useState(3);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const updateViewport = () => {
      if (window.innerWidth < 768) {
        setCardsPerView(1);
      } else if (window.innerWidth < 1024) {
        setCardsPerView(2);
      } else {
        setCardsPerView(3);
      }
    };
    updateViewport();
    window.addEventListener("resize", updateViewport);
    return () => window.removeEventListener("resize", updateViewport);
  }, []);

  const shouldSlide = total > cardsPerView;
  const maxIndex = shouldSlide ? Math.max(0, total - cardsPerView) : 0;
  const clampedIndex = Math.min(currentIndex, maxIndex);

  const nextSlide = useCallback(() => {
    if (!shouldSlide) return;
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  }, [shouldSlide, maxIndex]);

  const prevSlide = useCallback(() => {
    if (!shouldSlide) return;
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  }, [shouldSlide, maxIndex]);

  useEffect(() => {
    if (!shouldSlide || isPaused || data.autoplay_ms <= 0) return;
    const timer = window.setInterval(() => {
      nextSlide();
    }, data.autoplay_ms);
    return () => window.clearInterval(timer);
  }, [shouldSlide, isPaused, data.autoplay_ms, nextSlide]);

  const handleDragEnd = (
    _: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (!shouldSlide) return;
    if (info.offset.x < -40 || info.velocity.x < -250) {
      nextSlide();
    } else if (info.offset.x > 40 || info.velocity.x > 250) {
      prevSlide();
    }
  };

  return (
    <section
      id={data.id}
      className="relative py-16 sm:py-20 bg-[#090806] text-white overflow-hidden"
    >
      {/* Subtle Golden Spotlight Glow */}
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
          transition={{ duration: 0.55, ease: SLIDE_EASE }}
          className="text-center max-w-3xl mx-auto pb-10 border-b border-[#c89d66]/25"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-sm bg-[#14110c] border border-[#c89d66]/40 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#dfc08f]" />
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#dfc08f]">
              {data.eyebrow}
            </span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-white leading-tight">
            {data.title}{" "}
            <span className="text-[#dfc08f] italic font-normal">
              {data.title_highlight}
            </span>
          </h2>

          <p className="mt-2.5 text-sm sm:text-base text-stone-300 leading-relaxed">
            {data.subtitle}
          </p>
        </motion.div>

        {/* Responsive Auto-Slide Collector Cards */}
        <div
          className="mt-8"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => setIsPaused(false)}
        >
          <div className="overflow-hidden -mx-3 py-3">
            <motion.div
              animate={{
                x: shouldSlide
                  ? `-${clampedIndex * (100 / cardsPerView)}%`
                  : "0%",
              }}
              transition={{ duration: 0.72, ease: SLIDE_EASE }}
              drag={shouldSlide ? "x" : false}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.08}
              onDragEnd={handleDragEnd}
              className={`flex ${
                shouldSlide ? "touch-pan-y cursor-grab active:cursor-grabbing" : ""
              }`}
            >
              {items.map((item, idx) => (
                <div
                  key={item.name}
                  className="shrink-0 w-full md:w-1/2 lg:w-1/3 px-3"
                >
                  <motion.article
                    initial={{ opacity: 0, y: 24, scale: 0.97 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true, margin: "-30px" }}
                    transition={{
                      duration: 0.55,
                      delay: idx * 0.08,
                      ease: SLIDE_EASE,
                    }}
                    whileHover={{
                      y: -8,
                      scale: 1.015,
                      transition: { type: "spring", stiffness: 280, damping: 22 },
                    }}
                    className="h-full group relative rounded-2xl bg-gradient-to-b from-[#16130e] to-[#0e0c09] border border-[#c89d66]/25 hover:border-[#dfc08f]/80 p-6 sm:p-7 flex flex-col justify-between shadow-2xl transition-colors duration-300 overflow-hidden select-none"
                  >
                    {/* Animated Top Gold Shimmer Line */}
                    <span
                      aria-hidden="true"
                      className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#dfc08f] to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500"
                    />

                    {/* Top Patron Identity & Quote Watermark */}
                    <div>
                      <div className="flex items-center justify-between gap-3 pb-5 border-b border-[#c89d66]/20">
                        <div className="flex items-center gap-3.5 min-w-0">
                          <div className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-[#c89d66]/70 group-hover:border-[#dfc08f] shrink-0 bg-[#14110c] transition-colors">
                            <Image
                              src={item.avatar}
                              alt={item.name}
                              fill
                              draggable={false}
                              sizes="56px"
                              className="object-cover transition-transform duration-500 group-hover:scale-110"
                            />
                          </div>
                          <div className="min-w-0">
                            <div className="font-serif text-lg font-semibold text-white truncate">
                              {item.name}
                            </div>
                            <p className="text-[11px] text-[#dfc08f] truncate mt-0.5">
                              {item.role}
                            </p>
                          </div>
                        </div>

                        <Quote className="w-6 h-6 text-[#c89d66]/35 group-hover:text-[#dfc08f]/75 shrink-0 transition-colors" />
                      </div>

                      {/* Italic Serif Quote */}
                      <blockquote className="mt-5 font-serif italic text-base sm:text-[17px] leading-relaxed text-stone-100">
                        &ldquo;{item.quote}&rdquo;
                      </blockquote>
                    </div>

                    {/* Bottom Rating & Acquisition Tag */}
                    <div className="mt-6 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-1 text-[#dfc08f]">
                        {Array.from({ length: item.rating }).map((_, sIdx) => (
                          <Star
                            key={sIdx}
                            className="w-3.5 h-3.5 fill-current"
                          />
                        ))}
                      </div>

                      <span className="inline-flex items-center px-2.5 py-1 rounded-sm bg-[#1c1812] border border-[#c89d66]/35 text-[10px] font-bold uppercase tracking-[0.14em] text-[#dfc08f]">
                        {item.acquisition}
                      </span>
                    </div>
                  </motion.article>
                </div>
              ))}
            </motion.div>
          </div>

          {shouldSlide && (
            <div className="mt-7 pt-5 border-t border-[#c89d66]/20 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                {Array.from({ length: maxIndex + 1 }).map((_, dotIdx) => {
                  const isActive = dotIdx === clampedIndex;
                  return (
                    <button
                      key={dotIdx}
                      type="button"
                      onClick={() => setCurrentIndex(dotIdx)}
                      aria-label={items[dotIdx]?.name}
                      className={`h-1.5 rounded-sm transition-all duration-300 cursor-pointer ${
                        isActive
                          ? "w-9 bg-[#dfc08f]"
                          : "w-2.5 bg-white/20 hover:bg-[#dfc08f]/60"
                      }`}
                    />
                  );
                })}
              </div>

              <div className="flex items-center gap-2">
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.92 }}
                  onClick={prevSlide}
                  aria-label={data.prev_aria}
                  className="w-10 h-10 rounded-full bg-[#14110c] border border-[#c89d66]/40 text-white hover:bg-[#dfc08f] hover:border-[#dfc08f] hover:text-[#090806] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                </motion.button>

                <motion.button
                  type="button"
                  whileTap={{ scale: 0.92 }}
                  onClick={nextSlide}
                  aria-label={data.next_aria}
                  className="w-10 h-10 rounded-full bg-[#14110c] border border-[#c89d66]/40 text-white hover:bg-[#dfc08f] hover:border-[#dfc08f] hover:text-[#090806] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ArrowRight className="w-4 h-4" />
                </motion.button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
