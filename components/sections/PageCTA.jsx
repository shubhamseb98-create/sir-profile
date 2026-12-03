import Button from "@/components/ui/Button";
import ScrollReveal from "@/components/ui/ScrollReveal";

function SapphireAuroraBackdrop({ idPrefix = "cta" }) {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 pointer-events-none select-none overflow-hidden bg-[#04040A]"
    >
      {/* Ambient Deep Sapphire Top-Right Illumination */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 62% 78% at 88% 12%, rgba(29,78,216,0.38) 0%, rgba(30,58,138,0.18) 42%, transparent 74%)",
        }}
      />

      {/* Sharp 4K Vector Aurora Beams & Specular Light Crests */}
      <svg
        viewBox="0 0 1440 400"
        fill="none"
        preserveAspectRatio="xMaxYMid slice"
        className="absolute inset-0 w-full h-full"
      >
        <defs>
          <linearGradient id={`${idPrefix}-body1`} x1="0.35" y1="0" x2="0.98" y2="0.85">
            <stop offset="0%" stopColor="#1E3A8A" stopOpacity="0" />
            <stop offset="28%" stopColor="#2563EB" stopOpacity="0.34" />
            <stop offset="68%" stopColor="#3B82F6" stopOpacity="0.52" />
            <stop offset="100%" stopColor="#93C5FD" stopOpacity="0.28" />
          </linearGradient>

          <linearGradient id={`${idPrefix}-body2`} x1="0.3" y1="0" x2="1" y2="0.9">
            <stop offset="0%" stopColor="#0F172A" stopOpacity="0" />
            <stop offset="35%" stopColor="#1D4ED8" stopOpacity="0.26" />
            <stop offset="72%" stopColor="#4F46E5" stopOpacity="0.38" />
            <stop offset="100%" stopColor="#60A5FA" stopOpacity="0.24" />
          </linearGradient>

          <linearGradient id={`${idPrefix}-body3`} x1="0.5" y1="0" x2="1" y2="0.6">
            <stop offset="0%" stopColor="#1D4ED8" stopOpacity="0" />
            <stop offset="50%" stopColor="#3B82F6" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#BAE6FD" stopOpacity="0.25" />
          </linearGradient>

          <linearGradient id={`${idPrefix}-crestPrimary`} x1="0.32" y1="0" x2="1" y2="0.8">
            <stop offset="0%" stopColor="#60A5FA" stopOpacity="0" />
            <stop offset="32%" stopColor="#93C5FD" stopOpacity="0.72" />
            <stop offset="72%" stopColor="#E0F2FE" stopOpacity="0.96" />
            <stop offset="100%" stopColor="#93C5FD" stopOpacity="0.65" />
          </linearGradient>

          <linearGradient id={`${idPrefix}-crestSecondary`} x1="0.42" y1="0" x2="1" y2="0.65">
            <stop offset="0%" stopColor="#3B82F6" stopOpacity="0" />
            <stop offset="38%" stopColor="#BAE6FD" stopOpacity="0.62" />
            <stop offset="78%" stopColor="#FFFFFF" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#60A5FA" stopOpacity="0.45" />
          </linearGradient>

          <linearGradient id={`${idPrefix}-crestFine`} x1="0.52" y1="0" x2="1" y2="0.45">
            <stop offset="0%" stopColor="#60A5FA" stopOpacity="0" />
            <stop offset="45%" stopColor="#DBEAFE" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#93C5FD" stopOpacity="0.35" />
          </linearGradient>

          <filter id={`${idPrefix}-glowWide`} x="-10%" y="-25%" width="120%" height="150%">
            <feGaussianBlur stdDeviation="16" />
          </filter>
          <filter id={`${idPrefix}-glowMed`} x="-10%" y="-25%" width="120%" height="150%">
            <feGaussianBlur stdDeviation="8" />
          </filter>
          <filter id={`${idPrefix}-crestBloom`} x="-10%" y="-25%" width="120%" height="150%">
            <feGaussianBlur stdDeviation="2.6" result="softHalo" />
            <feMerge>
              <feMergeNode in="softHalo" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <path
          d="M 430 -25 C 720 135, 1080 225, 1470 265 L 1470 350 C 1060 305, 700 205, 360 -25 Z"
          fill={`url(#${idPrefix}-body1)`}
          filter={`url(#${idPrefix}-glowWide)`}
        />
        <path
          d="M 590 -25 C 860 110, 1170 185, 1470 205 L 1470 265 C 1150 235, 830 155, 515 -25 Z"
          fill={`url(#${idPrefix}-body2)`}
          filter={`url(#${idPrefix}-glowMed)`}
        />
        <path
          d="M 790 -25 C 1020 65, 1260 112, 1470 128 L 1470 168 C 1245 148, 995 95, 735 -25 Z"
          fill={`url(#${idPrefix}-body3)`}
          filter={`url(#${idPrefix}-glowMed)`}
        />

        <path
          d="M 455 -12 C 745 152, 1095 245, 1465 282"
          stroke={`url(#${idPrefix}-crestPrimary)`}
          strokeWidth="2"
          strokeLinecap="round"
          filter={`url(#${idPrefix}-crestBloom)`}
        />
        <path
          d="M 605 -12 C 880 122, 1180 194, 1465 214"
          stroke={`url(#${idPrefix}-crestSecondary)`}
          strokeWidth="1.5"
          strokeLinecap="round"
          filter={`url(#${idPrefix}-crestBloom)`}
        />
        <path
          d="M 800 -12 C 1030 78, 1260 122, 1465 136"
          stroke={`url(#${idPrefix}-crestFine)`}
          strokeWidth="1.1"
          strokeLinecap="round"
          filter={`url(#${idPrefix}-crestBloom)`}
        />
        <path
          d="M 390 -6 C 680 175, 1045 278, 1465 322"
          stroke={`url(#${idPrefix}-crestFine)`}
          strokeWidth="1"
          strokeOpacity="0.7"
          strokeLinecap="round"
        />
      </svg>

      {/* Protective Center Vignette for Crisp Typography Contrast */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 56% 72% at 50% 48%, rgba(4,4,10,0.76) 0%, rgba(4,4,10,0.36) 58%, transparent 100%)",
        }}
      />

      {/* Seamless Bottom Fade */}
      <div
        className="absolute inset-x-0 bottom-0 h-[28%]"
        style={{
          background:
            "linear-gradient(180deg, transparent 0%, rgba(4,4,10,0.6) 58%, #04040A 100%)",
        }}
      />
    </div>
  );
}

export default function PageCTA({
  title = "Let's Build Something Meaningful.",
  eyebrow = "READY FOR STRATEGIC CLARITY?",
  description = "Whether you are navigating commercial bottlenecks, expanding multi-location operations, or scaling digital customer acquisition, let us structure a practical roadmap.",
  primaryAction = {
    label: "Book a Strategy Call",
    href: "/contact?type=strategy-call",
  },
  secondaryAction = {
    label: "Explore Core Expertise",
    href: "#core-expertise",
  },
  tertiaryAction = null,
  className = "",
  light = true,
}) {
  const ctaContent = (
    <div className="max-w-2xl mx-auto text-center relative z-10">
      {eyebrow && (
        <span className="block text-[11px] uppercase tracking-[0.2em] font-medium mb-3 text-[#93C5FD]/85">
          {eyebrow}
        </span>
      )}

      <h2 className="text-3xl sm:text-4xl md:text-[42px] lg:text-[46px] font-normal tracking-[-0.025em] leading-[1.12] text-white">
        {title}
      </h2>

      {description && (
        <p className="mt-4 text-sm sm:text-[15px] leading-relaxed max-w-xl mx-auto font-normal text-slate-300/85">
          {description}
        </p>
      )}

      {/* Unified Electric Blue-to-Indigo Theme Pill Buttons */}
      <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
        <Button
          href={primaryAction.href}
          variant="primary"
          size="sm"
          className="sm:h-10 sm:px-6 sm:text-sm"
        >
          {primaryAction.label}
        </Button>

        <Button
          href={secondaryAction.href}
          variant="secondary"
          size="sm"
          icon="right"
          className="sm:h-10 sm:px-6 sm:text-sm"
        >
          {secondaryAction.label}
        </Button>

        {tertiaryAction && (
          <Button
            href={tertiaryAction.href}
            variant="secondary"
            size="sm"
            icon="right"
            className="sm:h-10 sm:px-6 sm:text-sm"
          >
            {tertiaryAction.label}
          </Button>
        )}
      </div>
    </div>
  );

  // Inner pages (light={true}): Framed Obsidian Aurora Card inside crisp white section
  if (light) {
    return (
      <section
        id="contact-cta"
        className={`py-[60px] bg-[#FFFFFF] border-t border-slate-200 font-sans ${className}`}
      >
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 md:px-8">
          <ScrollReveal
            distance={24}
            delay={0.08}
            className="relative rounded-3xl overflow-hidden bg-[#04040A] border border-slate-900/15 px-6 sm:px-10 md:px-14 py-12 sm:py-14 shadow-[0_24px_60px_rgba(4,4,10,0.16)]"
          >
            <SapphireAuroraBackdrop idPrefix="cta-framed" />
            {ctaContent}
          </ScrollReveal>
        </div>
      </section>
    );
  }

  // Homepage (light={false}): Full-bleed Obsidian Aurora band merging seamlessly into Footer
  return (
    <section
      id="contact-cta"
      className={`relative overflow-hidden font-sans py-[60px] bg-[#04040A] text-white ${className}`}
    >
      <SapphireAuroraBackdrop idPrefix="cta-full" />

      <ScrollReveal
        distance={28}
        delay={0.08}
        className="max-w-[1240px] mx-auto px-4 sm:px-6 md:px-8 relative z-10"
      >
        {ctaContent}
      </ScrollReveal>
    </section>
  );
}
