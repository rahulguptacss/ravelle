"use client";

import { motion } from "framer-motion";
import { Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import type { FooterData, LinkType } from "../../types";

function getSocialIcon(name: string) {
  switch (name.toLowerCase()) {
    case "instagram":
      return (
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
        </svg>
      );
    case "linkedin":
      return (
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
          <rect width="4" height="12" x="2" y="9" />
          <circle cx="4" cy="4" r="2" />
        </svg>
      );
    case "youtube":
    default:
      return (
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
          <path d="m10 15 5-3-5-3v6Z" />
        </svg>
      );
  }
}

export default function Footer({
  data,
  menuLinks,
}: {
  data: FooterData;
  menuLinks: LinkType[];
}) {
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
    <footer className="relative bg-[#090806] text-white border-t border-[#c89d66]/30 overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2 w-[520px] h-[200px] rounded-full bg-[#c89d66]/10 blur-3xl"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-9 pb-5 text-center">
        {/* Centered Brand Crest & Statement */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-center space-y-3 pb-5"
        >
          <a
            href={menuLinks[0]?.href ?? ""}
            onClick={(e) => {
              if (menuLinks[0]?.href?.startsWith("#")) {
                e.preventDefault();
                scrollTo(menuLinks[0].href);
              }
            }}
            aria-label={data.logo_text}
            className="inline-block"
          >
            <img
              src={data.logo}
              alt={data.logo_text}
              className="h-11 sm:h-12 w-auto object-contain mx-auto"
            />
          </a>

          <div className="w-12 h-[1.5px] bg-[#c89d66]" />

          <p className="text-xs sm:text-sm text-stone-300 leading-relaxed max-w-xl mx-auto">
            {data.description}
          </p>

          {data.certification_badge && (
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#14110c] border border-[#c89d66]/35 text-[11px] text-[#dfc08f] font-semibold">
              <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
              <span>{data.certification_badge}</span>
            </div>
          )}
        </motion.div>

        {/* Horizontal Uppercase Navigation Strip */}
        <nav className="py-3.5 border-y border-[#c89d66]/20 flex flex-wrap items-center justify-center gap-x-7 gap-y-2.5">
          {menuLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => {
                if (link.href.startsWith("#")) {
                  e.preventDefault();
                  scrollTo(link.href);
                }
              }}
              className="text-[11px] font-semibold uppercase tracking-[0.2em] text-stone-200 hover:text-[#dfc08f] transition-colors"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Salon Contact Details & Social Icons */}
        <div className="py-5 space-y-3.5 border-b border-white/10">
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs text-stone-300">
            <span className="inline-flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-[#c89d66] shrink-0" />
              <span>{data.address}</span>
            </span>

            <a
              href={data.phone_href}
              className="inline-flex items-center gap-2 hover:text-[#dfc08f] transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#c89d66] shrink-0" />
              <span>{data.phone}</span>
            </a>

            <a
              href={data.email_href}
              className="inline-flex items-center gap-2 hover:text-[#dfc08f] transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-[#c89d66] shrink-0" />
              <span>{data.email}</span>
            </a>
          </div>

          <div className="flex items-center justify-center gap-3">
            {data.socials.map((s) => (
              <a
                key={s.name}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.name}
                className="w-9 h-9 rounded-full bg-[#14110c] border border-[#c89d66]/35 text-[#dfc08f] hover:bg-[#c89d66] hover:text-[#090806] flex items-center justify-center transition-colors"
              >
                {getSocialIcon(s.name)}
              </a>
            ))}
          </div>
        </div>

        {/* Bottom Centered Copyright */}
        <div className="pt-4 text-center text-xs text-stone-400">
          <p>
            {data.copyright}{" "}
            <a
              href={data.powered_by.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#dfc08f] hover:underline font-medium"
            >
              {data.powered_by.name}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
