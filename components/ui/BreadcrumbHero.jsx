"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";
import RollingText from "@/components/ui/RollingText";
import DarkSectionLining from "@/components/ui/DarkSectionLining";

export default function BreadcrumbHero({
  eyebrow = "EXECUTIVE ADVISORY",
  title,
  description,
  breadcrumbs = [{ label: "Home", href: "/" }],
  imageSrc = "/images/hero/hero-panoramic-boardroom.jpg",
  badge,
  className = "",
}) {
  return (
    <section
      className={`relative bg-[#04040A] text-white overflow-hidden pt-28 pb-12 md:pt-36 md:pb-14 border-b border-white/10 font-sans ${className}`}
    >
      {/* Unified Obsidian Architectural Grid & Royal-Blue Depth */}
      <DarkSectionLining variant="blue" showTopBeam={false} showBottomBeam={true} />

      {/* Crisp Atmospheric Page Banner Image (Right-Weighted for Editorial Legibility) */}
      {imageSrc && (
        <div className="absolute inset-0 z-0 pointer-events-none select-none overflow-hidden">
          <Image
            src={imageSrc}
            alt={typeof title === "string" ? title : "Header Banner"}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-50 sm:opacity-55 scale-[1.01]"
          />
          {/* Left-to-Right Contrast Veil: Dark behind left headline, luminous image visible on right */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, #04040A 0%, rgba(4,4,10,0.88) 42%, rgba(4,4,10,0.52) 72%, rgba(4,4,10,0.34) 100%)",
            }}
          />
          {/* Subtle Royal-Blue Tinted Atmospheric Top/Bottom Blend */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(4,4,10,0.65) 0%, rgba(15,23,42,0.12) 48%, #04040A 100%)",
            }}
          />
        </div>
      )}

      {/* Hero Content Container */}
      <div className="max-w-[1240px] w-full mx-auto px-4 sm:px-6 md:px-8 relative z-10">
        {/* Clean Architectural Breadcrumb Trail */}
        <nav
          aria-label="Breadcrumb"
          className="inline-flex items-center gap-2 text-xs text-slate-400 mb-5 pb-3 border-b border-white/10"
        >
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-slate-300 hover:text-[#93C5FD] transition-colors"
          >
            <Home className="w-3.5 h-3.5" />
            <span>Home</span>
          </Link>

          {breadcrumbs.map((crumb, idx) => {
            const isLast = idx === breadcrumbs.length - 1;
            return (
              <span key={crumb.label || idx} className="inline-flex items-center gap-2">
                <ChevronRight className="w-3.5 h-3.5 text-slate-500 shrink-0" strokeWidth={2} />
                {crumb.href && !isLast ? (
                  <Link
                    href={crumb.href}
                    className="text-slate-300 hover:text-[#93C5FD] transition-colors truncate max-w-[160px] sm:max-w-none"
                  >
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-[#93C5FD] font-medium truncate max-w-[220px] sm:max-w-none">
                    {crumb.label}
                  </span>
                )}
              </span>
            );
          })}
        </nav>

        {/* Content Box */}
        <div className="max-w-3xl">
          <div className="flex flex-wrap items-center gap-3 mb-3.5">
            {eyebrow && (
              <div className="flex items-center gap-2.5 max-w-full">
                <span className="text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.2em] text-slate-200 leading-none truncate">
                  {eyebrow}
                </span>
                <span
                  aria-hidden="true"
                  className="hidden sm:inline-block h-px w-12 md:w-16 bg-gradient-to-r from-[#60A5FA]/60 to-transparent shrink-0"
                />
              </div>
            )}
            {badge && (
              <span className="text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.16em] text-[#93C5FD]">
                • {badge}
              </span>
            )}
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-normal text-white tracking-tight leading-[1.14] mb-4">
            {typeof title === "string" ? (
              <RollingText
                text={title}
                highlightCount={2}
                highlightClassName="text-[#3B82F6] font-normal drop-shadow-[0_0_16px_rgba(59,130,246,0.38)]"
              />
            ) : (
              title
            )}
          </h1>

          {description && (
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl font-normal">
              {typeof description === "string" ? (
                <RollingText text={description} delay={0.12} duration={1.0} stagger={0.012} />
              ) : (
                description
              )}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
