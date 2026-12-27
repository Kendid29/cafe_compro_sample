"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { NAV_LINKS, SITE_CONFIG } from "@/data/site";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };

    const handlePointerDown = (event: MouseEvent | TouchEvent) => {
      if (
        headerRef.current &&
        !headerRef.current.contains(event.target as Node)
      ) {
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("touchstart", handlePointerDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("touchstart", handlePointerDown);
    };
  }, [mobileMenuOpen]);

  const solidHeader = isScrolled || mobileMenuOpen;

  return (
    <header
      ref={headerRef}
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        solidHeader
          ? "bg-surface/90 backdrop-blur-md shadow-[0_4px_24px_-4px_rgba(26,18,13,0.06)] border-b border-surface-container-highest/60 py-0"
          : "bg-transparent backdrop-blur-none border-b border-transparent shadow-none py-1 md:py-2"
      )}
    >
      <div className="h-20 max-w-[1280px] mx-auto px-margin-mobile md:px-margin flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link
            href="/"
            aria-label={`${SITE_CONFIG.name} Beranda`}
            className="flex items-center gap-3 group rounded-full"
          >
            <Image
              src="/logo.png"
              alt={`Logo ${SITE_CONFIG.name}`}
              width={48}
              height={48}
              priority
              className={cn(
                "h-11 w-11 md:h-12 md:w-12 rounded-full object-contain transition-all duration-300 group-hover:scale-105",
                !solidHeader
                  ? "drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)] ring-2 ring-white/30"
                  : "drop-shadow-sm ring-1 ring-primary/10"
              )}
            />
          </Link>
        </div>

        <nav
          aria-label="Navigasi utama"
          className="hidden md:flex items-center gap-8"
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "font-label-md text-label-md tracking-wider uppercase transition-colors duration-200 py-1",
                solidHeader
                  ? "text-on-surface-variant hover:text-primary"
                  : "text-surface-bright/85 hover:text-surface-bright"
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4 sm:gap-6">
          <Link
            href="#location"
            className={cn(
              "hidden sm:inline-flex items-center justify-center px-6 py-2.5 rounded-full font-label-md text-label-md tracking-wider uppercase transition-all duration-300",
              solidHeader
                ? "bg-primary text-on-primary hover:bg-secondary shadow-[0_4px_24px_-4px_rgba(26,18,13,0.08)]"
                : "bg-surface-bright/15 backdrop-blur-md text-surface-bright border border-surface-bright/35 hover:bg-surface-bright hover:text-primary shadow-sm"
            )}
          >
            Kunjungi Kami
          </Link>
          <button
            type="button"
            className="md:hidden p-2 rounded-lg transition-colors"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? "Tutup menu" : "Buka menu"}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
          >
            {mobileMenuOpen ? (
              <X
                aria-hidden="true"
                className={solidHeader ? "text-primary" : "text-surface-bright"}
              />
            ) : (
              <Menu
                aria-hidden="true"
                className={solidHeader ? "text-primary" : "text-surface-bright"}
              />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Navigasi seluler"
          className="md:hidden absolute top-full left-0 right-0 max-h-[calc(100dvh-5rem)] overflow-y-auto bg-surface/95 backdrop-blur-xl shadow-xl py-6 px-margin-mobile flex flex-col gap-4 border-t border-surface-container-highest"
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="font-label-md text-label-md uppercase text-on-surface-variant hover:text-primary py-2 border-b border-surface-container/60"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="#location"
            onClick={() => setMobileMenuOpen(false)}
            className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-primary text-on-primary font-label-md text-label-md tracking-wider uppercase mt-2 shadow-md hover:bg-secondary"
          >
            Kunjungi Kami
          </Link>
        </nav>
      )}
    </header>
  );
}
