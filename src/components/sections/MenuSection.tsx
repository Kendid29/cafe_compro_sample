"use client";

import { useState } from "react";
import { ArrowRight, Info } from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";
import { MenuCard } from "@/components/sections/MenuCard";
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  type MenuCategoryId,
} from "@/data/site";
import { cn } from "@/lib/utils";

export function MenuSection() {
  const [filter, setFilter] = useState<MenuCategoryId>("all");

  const filteredItems =
    filter === "all"
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === filter);

  return (
    <section className="w-full py-space-3xl bg-surface-container-low" id="menu">
      <div className="max-w-[1280px] mx-auto px-margin-mobile md:px-margin">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-space-2xl gap-6">
          <FadeIn className="space-y-space-xs max-w-xl">
            <span className="font-label-sm text-label-sm tracking-[0.25em] text-secondary uppercase font-semibold">
              Sajian Pilihan
            </span>
            <h2 className="font-headline-xl text-headline-lg-mobile md:text-headline-xl text-primary tracking-tight">
              Menu Andalan
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant font-light">
              Minuman racikan khas dan roti panggang segar yang dibuat untuk
              menemani pagi yang tenang hingga sore yang santai.
            </p>
          </FadeIn>

          <FadeIn
            delay={0.2}
            className="flex flex-wrap justify-center sm:inline-flex p-1.5 bg-surface rounded-2xl sm:rounded-full shadow-sm gap-1 max-w-full"
          >
            {MENU_CATEGORIES.map((tab) => {
              const isActive = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setFilter(tab.id)}
                  className={cn(
                    "px-4 sm:px-5 py-2 rounded-full font-label-md text-label-md tracking-wider uppercase transition-all whitespace-nowrap",
                    isActive
                      ? "bg-primary text-surface-bright"
                      : "text-on-surface-variant hover:text-primary"
                  )}
                >
                  {tab.label}
                </button>
              );
            })}
          </FadeIn>
        </div>

        {filteredItems.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
            {filteredItems.map((item, index) => (
              <MenuCard key={item.name} item={item} index={index} />
            ))}
          </div>
        ) : (
          <div className="p-8 bg-surface-card rounded-lg text-center text-on-surface-variant font-body-md text-body-md">
            Belum ada menu yang tersedia pada kategori ini.
          </div>
        )}

        <FadeIn
          delay={0.3}
          className="mt-space-xl p-space-md rounded-lg bg-surface flex flex-col sm:flex-row items-center justify-between gap-4 text-on-surface-variant font-body-sm text-body-sm"
        >
          <div className="flex items-center gap-3">
            <Info aria-hidden="true" className="w-5 h-5 text-secondary shrink-0" />
            <span>
              Pilihan susu nabati oat milk dan almond milk tersedia sesuai
              permintaan (+Rp 6.000).
            </span>
          </div>
          <a
            className="inline-flex items-center gap-1.5 font-label-md text-label-md uppercase tracking-wider text-primary hover:text-secondary font-medium shrink-0"
            href="#location"
          >
            <span>Dine-In &amp; Takeaway</span>
            <ArrowRight aria-hidden="true" className="w-4 h-4" />
          </a>
        </FadeIn>
      </div>
    </section>
  );
}
