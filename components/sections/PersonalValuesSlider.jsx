"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { gsap } from "@/lib/gsap";
import SectionHeading from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

export default function PersonalValuesSlider({ values = [] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [perView, setPerView] = useState(2);
  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const dragStartX = useRef(0);
  const dragDelta = useRef(0);
  const isDraggingRef = useRef(false);

  const total = values.length;
  const maxIndex = Math.max(0, total - perView);
  const safeIndex = Math.min(activeIndex, maxIndex);

  useEffect(() => {
    const syncLayout = () => {
      setPerView(window.innerWidth < 640 ? 1 : 2);
    };
    syncLayout();
    window.addEventListener("resize", syncLayout, { passive: true });
    return () => window.removeEventListener("resize", syncLayout);
  }, []);

  const animateTrack = useCallback((idx, viewCount) => {
    if (!trackRef.current || !viewportRef.current) return;
    const clamped = Math.max(0, Math.min(idx, Math.max(0, total - viewCount)));
    const slideWidth = viewportRef.current.clientWidth / viewCount;
    gsap.to(trackRef.current, {
      x: -(clamped * slideWidth),
      duration: 0.55,
      ease: "power3.out",
      overwrite: "auto",
    });
  }, [total]);

  useEffect(() => {
    animateTrack(safeIndex, perView);
    const handleResize = () => animateTrack(safeIndex, perView);
    window.addEventListener("resize", handleResize, { passive: true });
    return () => window.removeEventListener("resize", handleResize);
  }, [safeIndex, perView, animateTrack]);

  const handleNext = () => {
    setActiveIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  const handlePointerDown = (e) => {
    isDraggingRef.current = true;
    dragStartX.current = e.clientX;
    dragDelta.current = 0;
  };

  const handlePointerMove = (e) => {
    if (!isDraggingRef.current) return;
    dragDelta.current = e.clientX - dragStartX.current;
  };

  const handlePointerUp = () => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    if (dragDelta.current < -45) handleNext();
    else if (dragDelta.current > 45) handlePrev();
  };

  if (total === 0) return null;

  const pageIndices = Array.from({ length: maxIndex + 1 }, (_, i) => i);

  return (
    <div>
      {/* Header + GSAP Slider Controls */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
        <SectionHeading
          eyebrow="ETHICAL FOUNDATION"
          title="Personal Values"
          description="The internal compass that dictates how we work, advise, and partner."
          light={false}
          compact={true}
          animate={false}
          className="!mb-0"
        />

        <div className="flex items-center gap-2 shrink-0">
          <span className="text-xs font-mono font-semibold text-slate-400 tabular-nums mr-1">
            {String(safeIndex + 1).padStart(2, "0")} / {String(maxIndex + 1).padStart(2, "0")}
          </span>
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous personal value"
            className="w-9 h-9 rounded-full bg-white/[0.04] hover:bg-[#2563EB]/25 border border-white/15 hover:border-[#60A5FA]/70 text-slate-200 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" strokeWidth={2} />
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next personal value"
            className="w-9 h-9 rounded-full bg-gradient-to-r from-[#2563EB] to-[#4F46E5] hover:brightness-110 border border-[#93C5FD]/40 text-white flex items-center justify-center shadow-[0_6px_18px_rgba(37,99,235,0.35)] transition-all cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" strokeWidth={2} />
          </button>
        </div>
      </div>

      {/* Horizontal GSAP Viewport */}
      <div
        ref={viewportRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="relative overflow-hidden cursor-grab active:cursor-grabbing select-none touch-pan-y"
      >
        <div ref={trackRef} className="flex -mx-2">
          {values.map((v, idx) => (
            <div
              key={v.title}
              style={{ flex: `0 0 ${100 / perView}%` }}
              className="px-2 shrink-0"
            >
              <article className="group h-full rounded-2xl overflow-hidden bg-[#090F1E] border border-white/10 hover:border-[#60A5FA]/55 transition-colors flex flex-col">
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#04040A] border-b border-white/10">
                  <Image
                    src={v.image}
                    alt={v.title}
                    fill
                    draggable={false}
                    sizes="(max-width: 640px) 100vw, 360px"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] pointer-events-none"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#090F1E]/85 via-transparent to-transparent pointer-events-none" />
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-[11px] uppercase tracking-[0.16em] font-semibold text-[#93C5FD]">
                        {v.tag}
                      </span>
                      <span className="text-xs font-mono font-bold text-slate-400 tabular-nums">
                        0{idx + 1}
                      </span>
                    </div>
                    <h3 className="text-base sm:text-lg font-normal text-white mb-1.5">
                      {v.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed line-clamp-3">
                      {v.desc}
                    </p>
                  </div>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Indicator Bar */}
      <div className="mt-5 flex items-center justify-between gap-4">
        <div className="flex items-center gap-1.5">
          {pageIndices.map((idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`View values slide ${idx + 1}`}
              className={cn(
                "h-1.5 rounded-full transition-all duration-300 cursor-pointer",
                safeIndex === idx
                  ? "w-7 bg-gradient-to-r from-[#2563EB] to-[#4F46E5]"
                  : "w-2 bg-white/20 hover:bg-white/40"
              )}
            />
          ))}
        </div>

        <span className="text-[11px] text-slate-400 hidden sm:inline">
          Drag or use arrows to explore all {total} core values
        </span>
      </div>
    </div>
  );
}
