import Image from "next/image";
import { FadeIn } from "@/components/ui/FadeIn";
import { SITE_CONFIG } from "@/data/site";

export function Hero() {
  return (
    <section
      id="hero"
      className="relative w-full min-h-screen overflow-hidden bg-primary flex flex-col justify-end"
    >
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-interior.jpg"
          alt="Interior hangat Senja Coffee"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center brightness-[0.85] contrast-[0.98]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/50 to-primary/25" />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/85 via-primary/30 to-transparent" />
      </div>

      <div className="relative z-10 max-w-[1280px] w-full mx-auto px-margin-mobile md:px-margin pt-28 pb-8 md:pb-12 flex flex-col justify-end">
        <div className="max-w-2xl flex flex-col items-start space-y-space-md text-surface-bright">
          <FadeIn delay={0.1}>
            <div className="inline-flex items-center gap-3">
              <span
                aria-hidden="true"
                className="w-6 h-[1px] bg-secondary-fixed"
              />
              <span className="font-label-sm text-label-sm tracking-[0.3em] uppercase text-tertiary-fixed">
                {SITE_CONFIG.name}
              </span>
            </div>
          </FadeIn>

          <FadeIn delay={0.2}>
            <h1 className="font-display text-headline-xl-mobile md:text-display tracking-tight text-surface-bright leading-none">
              Tempat kopi,{" "}
              <span className="italic font-normal text-secondary-fixed">
                cerita
              </span>
              , dan kenangan bertemu.
            </h1>
          </FadeIn>

          <FadeIn delay={0.3}>
            <p className="font-body-lg text-body-lg text-tertiary-fixed-dim font-light max-w-xl leading-relaxed">
              {SITE_CONFIG.description}
            </p>
          </FadeIn>

          <FadeIn
            delay={0.4}
            className="flex flex-wrap items-center gap-4 pt-space-sm"
          >
            <a
              className="inline-flex items-center justify-center px-8 py-3.5 rounded-full bg-primary-container text-surface-bright font-label-md text-label-md tracking-wider uppercase hover:bg-secondary transition-all duration-300 shadow-md"
              href="#menu"
            >
              Jelajahi Menu
            </a>
            <a
              className="inline-flex items-center justify-center px-8 py-3.5 rounded-full bg-surface-bright/10 backdrop-blur-sm text-surface-bright border border-surface-bright/40 font-label-md text-label-md tracking-wider uppercase hover:bg-surface-bright hover:text-primary transition-all duration-300"
              href="#location"
            >
              Kunjungi Kami
            </a>
          </FadeIn>
        </div>

        <FadeIn delay={0.5}>
          <div className="mt-space-xl pt-space-md border-t border-surface-bright/15 grid grid-cols-2 md:grid-cols-4 gap-4 text-tertiary-fixed-dim font-label-sm text-label-sm tracking-wider uppercase">
            <div>
              <span className="block text-surface-bright/80 text-[10px]">
                Ketinggian
              </span>
              <span className="text-surface-bright">
                {SITE_CONFIG.location.altitude}
              </span>
            </div>
            <div>
              <span className="block text-surface-bright/80 text-[10px]">
                Filosofi
              </span>
              <span className="text-surface-bright">
                Slow Drip • Hangat &amp; Nyaman
              </span>
            </div>
            <div>
              <span className="block text-surface-bright/80 text-[10px]">
                Biji Pilihan
              </span>
              <span className="text-surface-bright">
                Single Origin Jawa Barat
              </span>
            </div>
            <div>
              <span className="block text-surface-bright/80 text-[10px]">
                Buka Setiap Hari
              </span>
              <span className="text-surface-bright">
                {SITE_CONFIG.hours.summary}
              </span>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
