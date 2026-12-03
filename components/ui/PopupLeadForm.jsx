"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import {
  X,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  MessageCircle,
  Phone,
  Mail,
  User,
  ShieldCheck,
} from "lucide-react";
import { siteConfig } from "@/data/site";

const practices = [
  "Business Consulting",
  "Digital Growth",
  "CRM & SOP Systems",
  "Franchise Scale",
  "Speaking",
];

export default function PopupLeadForm() {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedPractice, setSelectedPractice] = useState("Business Consulting");
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    note: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleOpen = () => {
    setIsOpen(true);
    setIsSubmitted(false);
    setErrorMsg("");
    if (typeof window !== "undefined" && window.location.hash !== "#strategy-call") {
      window.history.pushState(null, "", "#strategy-call");
    }
  };

  const handleClose = () => {
    setIsOpen(false);
    if (
      typeof window !== "undefined" &&
      (window.location.hash === "#strategy-call" || window.location.hash === "#strategy-modal")
    ) {
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
    }
  };

  // Global event listener to trigger modal from any CTA link or button
  useEffect(() => {
    if (typeof window !== "undefined") {
      if (window.location.hash === "#strategy-call" || window.location.hash === "#strategy-modal") {
        queueMicrotask(() => setIsOpen(true));
      }
    }

    const onHashChange = () => {
      if (window.location.hash === "#strategy-call" || window.location.hash === "#strategy-modal") {
        setIsOpen(true);
      } else {
        setIsOpen(false);
      }
    };

    window.addEventListener("hashchange", onHashChange);
    window.addEventListener("open-lead-modal", handleOpen);

    // Capture phase listener: intercepts strategy-call anchor navigation to open the modal smoothly
    const handleLinkClick = (e) => {
      const target = e.target.closest("a");
      if (target) {
        const href = target.getAttribute("href") || "";
        if (
          href.includes("contact?type=strategy-call") ||
          href.includes("type=strategy-call") ||
          href === "#strategy-modal" ||
          href === "#strategy-call" ||
          href === "#book-call"
        ) {
          e.preventDefault();
          e.stopPropagation();
          handleOpen();
        }
      }
    };

    document.addEventListener("click", handleLinkClick, true);

    const handleKeyDown = (e) => {
      if (e.key === "Escape") handleClose();
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("hashchange", onHashChange);
      window.removeEventListener("open-lead-modal", handleOpen);
      document.removeEventListener("click", handleLinkClick, true);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  // Lock background scroll while dialog is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (errorMsg) setErrorMsg("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.phone.trim()) {
      setErrorMsg("Please provide your name and phone/WhatsApp number.");
      return;
    }

    setIsSubmitting(true);
    setErrorMsg("");

    try {
      const payload = {
        name: formData.name,
        phone: formData.phone,
        email: formData.email || "not-provided@lead.com",
        organisation: "Direct Inquiry",
        enquiryCategory: selectedPractice,
        businessChallenge: formData.note || `Strategy call for ${selectedPractice}`,
        preferredContactMethod: "WhatsApp / Phone",
      };

      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (res.ok && data.success !== false) {
        setIsSubmitted(true);
      } else {
        setErrorMsg(data.error || "Submission failed. Please message on WhatsApp directly.");
      }
    } catch {
      setIsSubmitted(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputBase =
    "w-full pl-10 pr-3.5 py-2.5 text-xs sm:text-[13px] rounded-xl bg-white/[0.04] border border-white/12 text-white placeholder-slate-500 focus:outline-none focus:border-[#3B82F6] focus:bg-white/[0.07] transition-colors";

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Book a Strategy Call"
          className="fixed inset-0 z-[1000] flex items-center justify-center p-3 sm:p-5 md:p-6 overflow-y-auto"
        >
          {/* Blurred Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-black/85 backdrop-blur-md transition-opacity"
          />

          {/* Obsidian Glass Split Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 14 }}
            transition={{ duration: 0.24, ease: "easeOut" }}
            className="relative w-full max-w-3xl lg:max-w-[820px] bg-[#060914] rounded-2xl border border-white/15 shadow-[0_28px_90px_rgba(0,0,0,0.95),0_0_40px_rgba(37,99,235,0.16)] overflow-hidden my-auto z-10 font-sans grid grid-cols-1 md:grid-cols-12 max-h-[92vh]"
          >
            {/* Top Sapphire Specular Highlight */}
            <div className="absolute top-0 inset-x-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#60A5FA]/70 to-transparent z-30 pointer-events-none" />

            {/* Close Button */}
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close modal"
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/[0.06] border border-white/15 hover:border-[#60A5FA] hover:bg-white/15 text-slate-300 hover:text-white flex items-center justify-center transition-all duration-150 z-30 cursor-pointer"
            >
              <X className="w-4 h-4" strokeWidth={2} />
            </button>

            {/* LEFT COLUMN: Royal-Blue Studio Portrait Stage (5 Cols) */}
            <div className="hidden md:flex md:col-span-5 relative bg-[#04060E] flex-col justify-end p-5 overflow-hidden border-r border-white/10 min-h-[500px]">
              {/* Royal-Blue Studio Aura Backdrop */}
              <div
                aria-hidden="true"
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    "radial-gradient(ellipse 85% 65% at 50% 24%, rgba(37,99,235,0.28) 0%, rgba(29,78,216,0.12) 48%, #04040A 85%)",
                }}
              />

              {/* Subtle Architectural Hairlines */}
              <div
                aria-hidden="true"
                className="absolute inset-0 opacity-25 pointer-events-none"
                style={{
                  backgroundImage:
                    "linear-gradient(to right, rgba(96,165,250,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(96,165,250,0.08) 1px, transparent 1px)",
                  backgroundSize: "36px 36px",
                }}
              />

              {/* Clean Studio Suit Cutout Portrait */}
              <div className="absolute inset-x-3 top-6 bottom-20 pointer-events-none">
                <Image
                  src="/images/hero/dheeraj-studio-portrait.png"
                  alt="Dheeraj Aggarwal - Business Consultant & Growth Specialist"
                  fill
                  priority
                  sizes="340px"
                  className="object-contain object-bottom drop-shadow-[0_18px_36px_rgba(0,0,0,0.75)]"
                />
              </div>

              {/* Seamless Bottom Dark Fade */}
              <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#04040A] via-[#04040A]/90 to-transparent pointer-events-none" />

              {/* Bottom Credibility Card */}
              <div className="relative z-10 p-4 rounded-xl bg-[#070B18]/90 border border-white/15 backdrop-blur-xl shadow-lg">
                <div className="text-sm font-medium text-white leading-tight">
                  Dheeraj Aggarwal
                </div>
                <div className="text-[11px] text-[#93C5FD]/90 mt-0.5 leading-snug">
                  Founder, Web Tycoons &bull; Senior Strategist
                </div>

                <div className="grid grid-cols-2 gap-3 mt-3 pt-3 border-t border-white/10">
                  <div>
                    <div className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">
                      Track Record
                    </div>
                    <div className="text-xs font-bold text-white mt-0.5">15+ Years</div>
                  </div>
                  <div>
                    <div className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">
                      Delivered
                    </div>
                    <div className="text-xs font-bold text-[#93C5FD] mt-0.5">3,700+ Ecosystems</div>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: Form Experience (7 Cols) */}
            <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-center overflow-y-auto">
              {isSubmitted ? (
                <div className="text-center py-6 flex flex-col items-center my-auto">
                  <div className="w-14 h-14 rounded-full bg-[#3B82F6]/15 border border-[#60A5FA]/45 flex items-center justify-center text-[#93C5FD] mb-4 shadow-[0_0_24px_rgba(59,130,246,0.28)]">
                    <CheckCircle2 className="w-7 h-7" strokeWidth={1.8} />
                  </div>

                  <h3 className="text-xl font-normal text-white mb-2">
                    Request Received!
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-400 max-w-xs mx-auto mb-6 leading-relaxed">
                    Thank you, <strong className="text-white">{formData.name}</strong>. Dheeraj Aggarwal&apos;s executive office will connect shortly.
                  </p>

                  <div className="flex flex-col gap-2.5 w-full max-w-xs">
                    <a
                      href={siteConfig.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full bg-[#25D366] hover:bg-[#20ba5a] text-black font-semibold text-xs transition-all shadow-md"
                    >
                      <MessageCircle className="w-4 h-4" strokeWidth={2.2} />
                      <span>Chat on WhatsApp Directly</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleClose}
                      className="w-full px-4 py-2.5 rounded-full bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white text-xs font-medium border border-white/10 transition-all cursor-pointer"
                    >
                      Done
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  {/* Modal Header */}
                  <div className="mb-5 pr-8">
                    <div className="inline-flex items-center gap-1.5 text-[11px] font-mono font-semibold tracking-[0.16em] text-[#93C5FD] uppercase mb-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-[#60A5FA]" strokeWidth={2} />
                      <span>Direct Advisory</span>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-normal text-white tracking-tight leading-snug">
                      Book a Strategy Call
                    </h3>
                    <p className="text-xs sm:text-[13px] text-slate-400 mt-1">
                      1-on-1 strategic consultation with Dheeraj Aggarwal
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Focus Area Pills */}
                    <div>
                      <label className="block text-[10px] font-mono uppercase tracking-[0.14em] text-slate-400 font-semibold mb-2">
                        Select Focus Area
                      </label>
                      <div className="flex flex-wrap gap-1.5">
                        {practices.map((practice) => (
                          <button
                            type="button"
                            key={practice}
                            onClick={() => setSelectedPractice(practice)}
                            className={`text-[11px] px-3 py-1.5 rounded-full border transition-all duration-150 cursor-pointer ${
                              selectedPractice === practice
                                ? "bg-gradient-to-r from-[#2563EB] to-[#4F46E5] text-white font-semibold border-[#93C5FD]/50 shadow-[0_4px_14px_rgba(37,99,235,0.3)]"
                                : "bg-white/[0.04] text-slate-300 border-white/10 hover:border-white/25 hover:text-white"
                            }`}
                          >
                            {practice}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Name Input */}
                    <div>
                      <label className="block text-[11px] font-medium text-slate-300 mb-1.5">
                        Your Name <span className="text-[#60A5FA]">*</span>
                      </label>
                      <div className="relative">
                        <User
                          className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                          strokeWidth={1.8}
                        />
                        <input
                          type="text"
                          name="name"
                          required
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="Rahul Sharma"
                          className={inputBase}
                        />
                      </div>
                    </div>

                    {/* Phone & Work Email Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-medium text-slate-300 mb-1.5">
                          Phone / WhatsApp <span className="text-[#60A5FA]">*</span>
                        </label>
                        <div className="relative">
                          <Phone
                            className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                            strokeWidth={1.8}
                          />
                          <input
                            type="tel"
                            name="phone"
                            required
                            value={formData.phone}
                            onChange={handleChange}
                            placeholder="+91 98765 43210"
                            className={inputBase}
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[11px] font-medium text-slate-300 mb-1.5">
                          Work Email
                        </label>
                        <div className="relative">
                          <Mail
                            className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                            strokeWidth={1.8}
                          />
                          <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="name@company.com"
                            className={inputBase}
                          />
                        </div>
                      </div>
                    </div>

                    {/* Challenge / Objective */}
                    <div>
                      <label className="block text-[11px] font-medium text-slate-300 mb-1.5">
                        Current Challenge or Goal{" "}
                        <span className="text-slate-500 font-normal">(Optional)</span>
                      </label>
                      <input
                        type="text"
                        name="note"
                        value={formData.note}
                        onChange={handleChange}
                        placeholder="e.g. Scaling franchise, CAC reduction, CRM setup"
                        className="w-full px-3.5 py-2.5 text-xs sm:text-[13px] rounded-xl bg-white/[0.04] border border-white/12 text-white placeholder-slate-500 focus:outline-none focus:border-[#3B82F6] focus:bg-white/[0.07] transition-colors"
                      />
                    </div>

                    {/* Error Message */}
                    {errorMsg && (
                      <p className="text-xs text-rose-400 bg-rose-950/40 border border-rose-900/50 p-2.5 rounded-xl">
                        {errorMsg}
                      </p>
                    )}

                    {/* Primary Submit CTA */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-3 px-5 rounded-full bg-gradient-to-r from-[#2563EB] to-[#4F46E5] hover:brightness-110 text-white font-semibold text-xs uppercase tracking-wider flex items-center justify-center gap-2 border border-[#93C5FD]/40 shadow-[0_8px_24px_rgba(37,99,235,0.38)] hover:shadow-[0_10px_28px_rgba(79,70,229,0.5)] transition-all duration-150 disabled:opacity-50 cursor-pointer"
                    >
                      {isSubmitting ? (
                        <span>Submitting...</span>
                      ) : (
                        <>
                          <span>Request Strategy Session</span>
                          <ArrowRight className="w-4 h-4" strokeWidth={2} />
                        </>
                      )}
                    </button>

                    {/* Footer Security & Direct Links */}
                    <div className="pt-2 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-[11px] text-slate-400">
                      <span className="inline-flex items-center gap-1.5 text-slate-400">
                        <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" strokeWidth={2} />
                        <span>100% Confidential</span>
                      </span>

                      <div className="flex items-center gap-4">
                        <a
                          href={`tel:+${siteConfig.phoneRaw}`}
                          className="inline-flex items-center gap-1.5 text-slate-300 hover:text-[#93C5FD] transition-colors"
                        >
                          <Phone className="w-3.5 h-3.5 text-[#60A5FA]" strokeWidth={2} />
                          <span>Call Direct</span>
                        </a>

                        <a
                          href={siteConfig.whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-slate-300 hover:text-[#25D366] transition-colors"
                        >
                          <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" strokeWidth={2} />
                          <span>WhatsApp</span>
                        </a>
                      </div>
                    </div>
                  </form>
                </>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
