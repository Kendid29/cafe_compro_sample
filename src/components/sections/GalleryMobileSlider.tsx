"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { GalleryItem } from "@/data/site";
import { cn } from "@/lib/utils";

interface GalleryMobileSliderProps {
  items: readonly GalleryItem[];
  autoSlideIntervalMs?: number;
}

export function GalleryMobileSlider({
  items,
  autoSlideIntervalMs = 4000,
}: GalleryMobileSliderProps) {
  const prefersReducedMotion = useReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const resumeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const programmaticTimerRef = useRef<ReturnType<typeof setTimeout> | null>(
    null
  );
  const isProgrammaticScrollRef = useRef(false);

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isInView, setIsInView] = useState(true);

  const scrollToSlide = useCallback(
    (index: number, behavior?: ScrollBehavior) => {
      const track = trackRef.current;
      const firstSlide = slideRefs.current[0];
      const targetSlide = slideRefs.current[index];
      if (!track || !firstSlide || !targetSlide) return;

      isProgrammaticScrollRef.current = true;
      if (programmaticTimerRef.current) {
        clearTimeout(programmaticTimerRef.current);
      }

      const targetLeft = targetSlide.offsetLeft - firstSlide.offsetLeft;
      track.scrollTo({
        left: targetLeft,
        behavior: behavior ?? (prefersReducedMotion ? "auto" : "smooth"),
      });
      setActiveIndex(index);

      programmaticTimerRef.current = setTimeout(() => {
        isProgrammaticScrollRef.current = false;
      }, 450);
    },
    [prefersReducedMotion]
  );

  const pauseTemporarily = useCallback((durationMs = 5000) => {
    setIsPaused(true);
    if (resumeTimerRef.current) {
      clearTimeout(resumeTimerRef.current);
    }
    resumeTimerRef.current = setTimeout(() => {
      setIsPaused(false);
    }, durationMs);
  }, []);

  useEffect(() => {
    return () => {
      if (resumeTimerRef.current) {
        clearTimeout(resumeTimerRef.current);
      }
      if (programmaticTimerRef.current) {
        clearTimeout(programmaticTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { threshold: 0.2 }
    );

    observer.observe(track);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (
      items.length <= 1 ||
      isPaused ||
      !isInView ||
      prefersReducedMotion
    ) {
      return;
    }

    const intervalId = setInterval(() => {
      if (document.hidden) return;
      const nextIndex = (activeIndex + 1) % items.length;
      scrollToSlide(nextIndex);
    }, autoSlideIntervalMs);

    return () => clearInterval(intervalId);
  }, [
    activeIndex,
    autoSlideIntervalMs,
    isInView,
    isPaused,
    items.length,
    prefersReducedMotion,
    scrollToSlide,
  ]);

  const handleScroll = useCallback(() => {
    const track = trackRef.current;
    const firstSlide = slideRefs.current[0];
    if (!track || !firstSlide || isProgrammaticScrollRef.current) return;

    const currentScroll = track.scrollLeft;
    let closestIndex = 0;
    let minDistance = Infinity;

    slideRefs.current.forEach((slide, index) => {
      if (!slide) return;
      const slideStart = slide.offsetLeft - firstSlide.offsetLeft;
      const distance = Math.abs(slideStart - currentScroll);
      if (distance < minDistance) {
        minDistance = distance;
        closestIndex = index;
      }
    });

    setActiveIndex(closestIndex);
  }, []);

  const handlePrev = () => {
    pauseTemporarily();
    const prevIndex = (activeIndex - 1 + items.length) % items.length;
    scrollToSlide(prevIndex);
  };

  const handleNext = () => {
    pauseTemporarily();
    const nextIndex = (activeIndex + 1) % items.length;
    scrollToSlide(nextIndex);
  };

  if (items.length === 0) return null;

  return (
    <div
      className="md:hidden"
      role="region"
      aria-roledescription="carousel"
      aria-label="Galeri momen di Senja"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
    >
      <div
        ref={trackRef}
        onScroll={handleScroll}
        onTouchStart={() => pauseTemporarily(6000)}
        onPointerDown={() => pauseTemporarily(6000)}
        onWheel={() => pauseTemporarily(6000)}
        className="relative flex gap-4 overflow-x-auto snap-x snap-mandatory pb-2 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
      >
        {items.map((item, index) => (
          <div
            key={item.id}
            ref={(el) => {
              slideRefs.current[index] = el;
            }}
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} dari ${items.length}: ${item.title}`}
            className="w-[85%] shrink-0 snap-start group relative rounded-lg overflow-hidden h-[360px] bg-surface-container shadow-sm"
          >
            <Image
              src={item.image}
              alt={item.alt}
              fill
              sizes="85vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 text-surface-bright">
              <p className="font-label-sm text-label-sm uppercase tracking-widest text-secondary-fixed">
                {item.category}
              </p>
              <p className="font-headline-sm text-headline-sm text-surface-bright">
                {item.title}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Slider Controls & Indicators */}
      <div className="mt-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2" role="group" aria-label="Navigasi slide">
          {items.map((item, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                aria-label={`Lihat slide ${index + 1}: ${item.title}`}
                aria-current={isActive ? "true" : undefined}
                onClick={() => {
                  pauseTemporarily();
                  scrollToSlide(index);
                }}
                className={cn(
                  "h-2 rounded-full transition-all duration-300",
                  isActive
                    ? "w-6 bg-primary"
                    : "w-2 bg-outline-variant hover:bg-secondary/60"
                )}
              />
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Foto sebelumnya"
            className="w-9 h-9 rounded-full border border-outline-variant bg-surface-card text-primary flex items-center justify-center hover:bg-primary hover:text-surface-bright transition-colors"
          >
            <ChevronLeft aria-hidden="true" className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Foto berikutnya"
            className="w-9 h-9 rounded-full border border-outline-variant bg-surface-card text-primary flex items-center justify-center hover:bg-primary hover:text-surface-bright transition-colors"
          >
            <ChevronRight aria-hidden="true" className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
