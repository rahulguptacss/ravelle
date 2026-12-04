"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Mail, Menu, Phone, X } from "lucide-react";
import type { HeaderData } from "../../types";

export default function Header({ data }: { data: HeaderData }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(data.links[0]?.href ?? "");
  const [scrolled, setScrolled] = useState(false);
  const isClickScrolling = useRef(false);

  const scrollTo = (href: string) => {
    if (!href.startsWith("#")) return;
    setActive(href);
    isClickScrolling.current = true;
    setOpen(false);

    const id = href.slice(1);
    const headerOffset = 80;

    if (id === data.links[0]?.href.replace("#", "")) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      const el = document.getElementById(id);
      if (el) {
        const y = el.getBoundingClientRect().top + window.scrollY - headerOffset;
        window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
      }
    }

    window.history.replaceState(null, "", href);
    window.setTimeout(() => {
      isClickScrolling.current = false;
    }, 850);
  };

  useEffect(() => {
    let rafId: number | null = null;
    const onScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        setScrolled(window.scrollY > 24);
        if (isClickScrolling.current) return;

        const marker = window.scrollY + 130;
        for (let i = data.links.length - 1; i >= 0; i--) {
          const href = data.links[i].href;
          const el = document.getElementById(href.replace("#", ""));
          if (el && el.offsetTop <= marker) {
            setActive(href);
            break;
          }
        }
      });
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, [data.links]);

  return (
    <>
      <header
        className={`sticky top-0 z-50 w-full transition-all duration-200 h-[76px] sm:h-[82px] flex items-center ${
          scrolled
            ? "bg-[#090806]/95 backdrop-blur-md border-b border-[#c89d66]/30 shadow-xl shadow-black/40"
            : "bg-[#090806] border-b border-[#c89d66]/15"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex items-center justify-between gap-4">
          {/* Left Logo */}
          <a
            href={data.links[0]?.href ?? ""}
            onClick={(e) => {
              e.preventDefault();
              scrollTo(data.links[0]?.href ?? "");
            }}
            aria-label={data.logo_text}
            className="flex items-center shrink-0 py-1"
          >
            <img
              src={data.logo}
              alt={data.logo_text}
              className="h-12 sm:h-14 md:h-[62px] w-auto object-contain"
            />
          </a>

          {/* Center Minimalist Uppercase Navigation */}
          <nav className="hidden lg:flex items-center gap-5 xl:gap-6">
            {data.links.map((link) => {
              const isActive = active === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo(link.href);
                  }}
                  className={`relative py-2 text-[11px] xl:text-[11.5px] font-medium uppercase tracking-[0.18em] whitespace-nowrap shrink-0 transition-colors ${
                    isActive
                      ? "text-[#dfc08f]"
                      : "text-stone-300 hover:text-[#dfc08f]"
                  }`}
                >
                  <span>{link.name}</span>
                  {isActive && (
                    <motion.span
                      layoutId="ravelle-nav-rule"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[#c89d66]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right Non-Ecommerce Contact CTA + Mobile Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href={data.button_href}
              onClick={(e) => {
                e.preventDefault();
                scrollTo(data.button_href);
              }}
              className="hidden lg:inline-flex items-center gap-2 rounded-sm border border-[#c89d66]/60 bg-transparent hover:bg-[#c89d66] text-[#dfc08f] hover:text-[#090806] px-4 sm:px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] whitespace-nowrap transition-colors group"
            >
              <span>{data.button_text}</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
            </a>

            <button
              type="button"
              onClick={() => setOpen((prev) => !prev)}
              aria-label={open ? data.close_menu_aria : data.menu_toggle_aria}
              aria-expanded={open}
              className="lg:hidden flex h-10 w-10 items-center justify-center rounded-sm border border-[#c89d66]/40 bg-[#12100c] text-[#dfc08f] hover:border-[#dfc08f] transition-colors cursor-pointer"
            >
              {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-40 bg-black/75 backdrop-blur-xs lg:hidden"
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 260 }}
              className="fixed top-0 right-0 bottom-0 w-full max-w-[340px] z-50 bg-[#090806] border-l border-[#c89d66]/35 shadow-2xl p-6 flex flex-col justify-between lg:hidden overflow-y-auto"
            >
              <div>
                <div className="flex items-center justify-between pb-5 border-b border-[#c89d66]/25">
                  <img
                    src={data.logo}
                    alt={data.logo_text}
                    className="h-11 w-auto object-contain"
                  />
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    aria-label={data.close_menu_aria}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-[#c89d66]/45 bg-[#14110c] text-[#dfc08f] hover:bg-[#c89d66] hover:text-[#090806] transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <nav className="mt-4 divide-y divide-white/10">
                  {data.links.map((link, idx) => {
                    const isActive = active === link.href;
                    return (
                      <a
                        key={link.href}
                        href={link.href}
                        onClick={(e) => {
                          e.preventDefault();
                          scrollTo(link.href);
                        }}
                        className={`flex items-center justify-between py-3.5 transition-colors group ${
                          isActive
                            ? "text-[#dfc08f]"
                            : "text-stone-200 hover:text-[#dfc08f]"
                        }`}
                      >
                        <div className="flex items-center gap-3.5">
                          <span className="font-serif text-xs font-semibold text-[#c89d66]/80">
                            {String(idx + 1).padStart(2, "0")}
                          </span>
                          <span className="font-serif text-lg tracking-wide">
                            {link.name}
                          </span>
                        </div>
                        <ArrowRight
                          className={`w-4 h-4 transition-transform group-hover:translate-x-1 ${
                            isActive ? "text-[#dfc08f]" : "text-stone-500 group-hover:text-[#dfc08f]"
                          }`}
                        />
                      </a>
                    );
                  })}
                </nav>
              </div>

              <div className="pt-5 mt-6 border-t border-[#c89d66]/25 space-y-3">
                <a
                  href={data.button_href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo(data.button_href);
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#c89d66] hover:bg-[#dfc08f] text-[#090806] px-5 py-3 text-xs font-bold uppercase tracking-[0.18em] transition-colors"
                >
                  <span>{data.button_text}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>

                <div className="grid grid-cols-1 gap-2 text-xs text-stone-300 pt-1">
                  <a
                    href={data.phone_href}
                    className="flex items-center gap-2.5 py-2 px-3 rounded-lg bg-[#14110c] border border-[#c89d66]/20 hover:border-[#c89d66]/50 transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#dfc08f] shrink-0" />
                    <span>{data.phone}</span>
                  </a>
                  {data.top_bar?.email && (
                    <a
                      href={data.top_bar.email_href}
                      className="flex items-center gap-2.5 py-2 px-3 rounded-lg bg-[#14110c] border border-[#c89d66]/20 hover:border-[#c89d66]/50 transition-colors truncate"
                    >
                      <Mail className="w-3.5 h-3.5 text-[#dfc08f] shrink-0" />
                      <span className="truncate">{data.top_bar.email}</span>
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
