"use client";

import { useState, useRef, useEffect, FormEvent } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  CheckCircle2,
  ChevronDown,
  Mail,
  MapPin,
  Phone,
  Send,
  ShieldCheck,
  Watch,
} from "lucide-react";
import type { ContactSectionData } from "../../types";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Contact({ data }: { data: ContactSectionData }) {
  const [selectedService, setSelectedService] = useState("");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDropdownOpen(false);
    };
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (
      !firstName.trim() ||
      !lastName.trim() ||
      !phone.trim() ||
      !email.trim() ||
      !selectedService ||
      !subject.trim() ||
      !message.trim()
    ) {
      setError(data.form.error_required);
      return;
    }
    setError("");
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 350);
  };

  const handleReset = () => {
    setSelectedService("");
    setDropdownOpen(false);
    setFirstName("");
    setLastName("");
    setPhone("");
    setEmail("");
    setSubject("");
    setMessage("");
    setError("");
    setSubmitted(false);
  };

  const inputClass =
    "w-full px-4 py-3 rounded-lg bg-white border border-[#0c121e]/12 focus:border-[#c89d66] focus:outline-none text-sm text-[#0c121e] placeholder:text-stone-400 transition-colors";

  return (
    <section
      id={data.id}
      className="relative py-16 sm:py-20 bg-white overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.55, ease: EASE }}
          className="text-center max-w-3xl mx-auto mb-10 sm:mb-12"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-sm bg-[#f7f5f0] border border-[#c89d66]/45 mb-4">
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

        {/* 3-Card Concierge Info Strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-30px" }}
          transition={{ duration: 0.5, ease: EASE }}
          className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8"
        >
          <div className="rounded-xl bg-[#f7f5f0] border border-[#0c121e]/10 hover:border-[#c89d66] p-5 flex items-start gap-3.5 transition-colors">
            <div className="w-10 h-10 rounded-full bg-[#090806] text-[#dfc08f] flex items-center justify-center shrink-0">
              <MapPin className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <div className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#9e7440]">
                {data.info.address_title}
              </div>
              <div className="text-xs sm:text-[13px] font-semibold text-[#0c121e] mt-1 leading-snug">
                {data.info.address}
              </div>
            </div>
          </div>

          <a
            href={data.info.phone_href}
            className="rounded-xl bg-[#f7f5f0] border border-[#0c121e]/10 hover:border-[#c89d66] p-5 flex items-start gap-3.5 transition-colors group"
          >
            <div className="w-10 h-10 rounded-full bg-[#090806] group-hover:bg-[#c89d66] text-[#dfc08f] group-hover:text-[#090806] flex items-center justify-center shrink-0 transition-colors">
              <Phone className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <div className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#9e7440]">
                {data.info.phone_title}
              </div>
              <div className="text-xs sm:text-[13px] font-semibold text-[#0c121e] mt-1">
                {data.info.phone}
              </div>
            </div>
          </a>

          <a
            href={data.info.email_href}
            className="rounded-xl bg-[#f7f5f0] border border-[#0c121e]/10 hover:border-[#c89d66] p-5 flex items-start gap-3.5 transition-colors group"
          >
            <div className="w-10 h-10 rounded-full bg-[#090806] group-hover:bg-[#c89d66] text-[#dfc08f] group-hover:text-[#090806] flex items-center justify-center shrink-0 transition-colors">
              <Mail className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <div className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#9e7440]">
                {data.info.email_title}
              </div>
              <div className="text-xs sm:text-[13px] font-semibold text-[#0c121e] mt-1 break-all">
                {data.info.email}
              </div>
            </div>
          </a>
        </motion.div>

        {/* Bottom Split: Tall Salon Visual Card + Consultation Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Tall Atmospheric Salon Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6, ease: EASE }}
            className="lg:col-span-5 relative rounded-2xl overflow-hidden bg-[#090806] border border-[#c89d66]/35 shadow-2xl min-h-[360px] flex flex-col justify-end p-7 sm:p-8"
          >
            <Image
              src={data.info.image}
              alt={data.info.image_alt}
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#090806]/90 via-[#090806]/35 to-transparent" />

            <div className="relative z-10 space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#090806]/85 backdrop-blur-sm border border-[#c89d66]/45 text-[10px] font-bold uppercase tracking-wider text-[#dfc08f]">
                <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                <span>{data.info.salon_badge}</span>
              </div>

              <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-white leading-snug">
                {data.info.address_title}
              </h3>

              <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
                {data.info.guarantee_badge}
              </p>
            </div>
          </motion.div>

          {/* Right Bespoke Consultation Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6, ease: EASE }}
            className="lg:col-span-7 rounded-2xl bg-[#f7f5f0] border border-[#0c121e]/12 p-7 sm:p-9 shadow-sm"
          >
            <h3 className="font-serif text-2xl font-semibold text-[#0c121e]">
              {data.form.form_title}
            </h3>
            <p className="mt-1.5 text-xs sm:text-sm text-stone-600">
              {data.form.form_subtitle}
            </p>

            {submitted ? (
              <div className="mt-7 p-8 rounded-xl border border-[#c89d66]/45 bg-white text-center">
                <CheckCircle2 className="w-11 h-11 text-[#9e7440] mx-auto mb-3" />
                <h4 className="font-serif text-xl font-semibold text-[#0c121e]">
                  {data.form.success_title}
                </h4>
                <p className="mt-2 text-xs sm:text-sm text-stone-600 max-w-md mx-auto">
                  {data.form.success_message}
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="mt-6 rounded-full bg-[#090806] hover:bg-[#c89d66] text-[#dfc08f] hover:text-[#090806] px-6 py-2.5 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
                >
                  {data.form.reset_button}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder={data.form.first_name_placeholder}
                    aria-label={data.form.first_name_placeholder}
                    className={inputClass}
                  />
                  <input
                    type="text"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    placeholder={data.form.last_name_placeholder}
                    aria-label={data.form.last_name_placeholder}
                    className={inputClass}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="tel"
                    inputMode="numeric"
                    pattern="[0-9]*"
                    value={phone}
                    onChange={(e) =>
                      setPhone(e.target.value.replace(/\D/g, ""))
                    }
                    placeholder={data.form.phone_placeholder}
                    aria-label={data.form.phone_placeholder}
                    className={inputClass}
                  />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={data.form.email_placeholder}
                    aria-label={data.form.email_placeholder}
                    className={inputClass}
                  />
                </div>

                <div ref={dropdownRef} className="relative">
                  <button
                    type="button"
                    onClick={() => setDropdownOpen((prev) => !prev)}
                    aria-haspopup="listbox"
                    aria-expanded={dropdownOpen}
                    aria-label={data.form.services_label}
                    className={`w-full px-4 py-3 rounded-lg bg-white border flex items-center justify-between gap-3 text-sm transition-colors cursor-pointer ${
                      dropdownOpen
                        ? "border-[#c89d66]"
                        : "border-[#0c121e]/12 hover:border-[#c89d66]/70"
                    }`}
                  >
                    <span className="flex items-center gap-2.5 truncate">
                      <Watch className="w-4 h-4 text-[#9e7440] shrink-0" />
                      <span
                        className={
                          selectedService
                            ? "text-[#0c121e] font-medium"
                            : "text-stone-400"
                        }
                      >
                        {selectedService || data.form.services_placeholder}
                      </span>
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#9e7440] shrink-0 transition-transform duration-200 ${
                        dropdownOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  <AnimatePresence>
                    {dropdownOpen && (
                      <motion.div
                        role="listbox"
                        initial={{ opacity: 0, y: -6, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -6, scale: 0.98 }}
                        transition={{ duration: 0.16 }}
                        className="absolute left-0 right-0 mt-1.5 z-30 rounded-xl bg-white border border-[#c89d66]/45 shadow-2xl p-1.5 space-y-1"
                      >
                        {data.form.services_options.map((opt) => {
                          const isSelected = selectedService === opt;
                          return (
                            <button
                              key={opt}
                              type="button"
                              role="option"
                              aria-selected={isSelected}
                              onClick={() => {
                                setSelectedService(opt);
                                setDropdownOpen(false);
                              }}
                              className={`w-full text-left px-3.5 py-2.5 rounded-lg text-xs sm:text-sm flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                                isSelected
                                  ? "bg-[#090806] text-[#dfc08f] font-bold"
                                  : "text-[#0c121e] hover:bg-[#f7f5f0]"
                              }`}
                            >
                              <span>{opt}</span>
                              {isSelected && (
                                <Check className="w-4 h-4 text-[#dfc08f] shrink-0" />
                              )}
                            </button>
                          );
                        })}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder={data.form.subject_placeholder}
                  aria-label={data.form.subject_placeholder}
                  className={inputClass}
                />

                <textarea
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={data.form.message_placeholder}
                  aria-label={data.form.message_placeholder}
                  className={`${inputClass} resize-none`}
                />

                {error && (
                  <p className="text-xs font-semibold text-[#9e7440]">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#090806] hover:bg-[#c89d66] disabled:opacity-60 text-[#dfc08f] hover:text-[#090806] px-7 py-3.5 text-xs font-bold uppercase tracking-wider transition-colors shadow-lg cursor-pointer"
                >
                  <span>
                    {loading ? data.form.submit_loading : data.form.submit_button}
                  </span>
                  <Send className="w-4 h-4" />
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
