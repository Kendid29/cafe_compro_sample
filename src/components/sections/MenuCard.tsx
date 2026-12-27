"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  Citrus,
  Coffee,
  Croissant,
  Droplets,
  Heart,
  Leaf,
  type LucideIcon,
} from "lucide-react";
import type { MenuIconKey, MenuItem } from "@/data/site";

const MENU_ICON_MAP: Record<MenuIconKey, LucideIcon> = {
  coffee: Coffee,
  citrus: Citrus,
  droplets: Droplets,
  leaf: Leaf,
  heart: Heart,
  croissant: Croissant,
};

interface MenuCardProps {
  item: MenuItem;
  index: number;
}

export function MenuCard({ item, index }: MenuCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const Icon = MENU_ICON_MAP[item.icon];
  const delay = prefersReducedMotion ? 0 : Math.min(index * 0.06, 0.24);

  return (
    <motion.article
      initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={
        prefersReducedMotion
          ? { duration: 0 }
          : { duration: 0.45, delay, ease: [0.21, 0.47, 0.32, 0.98] }
      }
      className="group bg-surface-card rounded-lg overflow-hidden p-6 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between"
    >
      <div>
        <div className="relative w-full h-56 rounded-md overflow-hidden mb-5 bg-surface-container">
          <Image
            src={item.image}
            alt={item.name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
          {item.tag && (
            <span
              className={`absolute top-3 left-3 ${item.tagColor ?? "bg-primary/85"} text-surface-bright px-3 py-1 rounded-full font-label-sm text-label-sm uppercase tracking-wider`}
            >
              {item.tag}
            </span>
          )}
        </div>
        <div className="flex items-baseline justify-between gap-3 mb-2">
          <h3 className="font-headline-sm text-headline-sm text-primary group-hover:text-secondary transition-colors">
            {item.name}
          </h3>
          <span className="font-headline-sm text-headline-sm text-secondary font-medium shrink-0">
            {item.price}
          </span>
        </div>
        <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
          {item.description}
        </p>
      </div>
      <div className="mt-6 pt-4 border-t border-surface-container-high flex items-center justify-between text-on-surface-variant font-label-sm text-label-sm">
        <span className="flex items-center gap-1.5">
          <Icon aria-hidden="true" className="w-3.5 h-3.5 shrink-0" />
          <span>{item.specs}</span>
        </span>
        <span className="text-secondary tracking-wider font-semibold">
          {item.detail}
        </span>
      </div>
    </motion.article>
  );
}
