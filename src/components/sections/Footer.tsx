import Image from "next/image";
import { AtSign } from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";
import { NAV_LINKS, SITE_CONFIG } from "@/data/site";

export function Footer() {
  return (
    <footer className="w-full bg-primary text-surface-bright pt-space-3xl pb-space-2xl">
      <div className="max-w-[1280px] mx-auto px-margin-mobile md:px-margin">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter mb-space-3xl">
          <div className="md:col-span-5 flex flex-col justify-between space-y-space-md">
            <FadeIn className="space-y-space-sm">
              <div className="flex items-center gap-3">
                <Image
                  src="/logo.png"
                  alt={`Logo ${SITE_CONFIG.name}`}
                  width={44}
                  height={44}
                  className="h-11 w-11 rounded-full object-contain drop-shadow-md ring-1 ring-white/20"
                />
                <span className="font-headline-md text-headline-md tracking-tight text-surface-bright">
                  {SITE_CONFIG.shortName}
                </span>
              </div>
              <p className="font-body-sm text-body-sm text-tertiary-fixed-dim max-w-sm font-light">
                Ketelitian Kissaten berpadu dengan kehangatan Nordik. Seduhan
                pelan, sangrai artisanal, dan momen tenang di perbukitan Jawa
                Barat.
              </p>
            </FadeIn>
            <FadeIn delay={0.1} className="pt-space-sm">
              <a
                className="inline-flex items-center gap-2 font-label-md text-label-md text-surface-bright hover:text-secondary-fixed transition-colors"
                href={SITE_CONFIG.contact.instagramUrl}
                rel="noopener noreferrer"
                target="_blank"
              >
                <AtSign aria-hidden="true" className="w-4 h-4 shrink-0" />
                <span>{SITE_CONFIG.contact.instagramUsername}</span>
              </a>
            </FadeIn>
          </div>

          <div className="md:col-span-3 space-y-space-sm">
            <FadeIn delay={0.2}>
              <p className="font-label-sm text-label-sm uppercase tracking-widest text-tertiary-fixed-dim">
                Lokasi &amp; Jam Buka
              </p>
              <div className="space-y-1 text-surface-bright font-body-sm text-body-sm mt-2">
                <p className="font-medium">{SITE_CONFIG.location.street}</p>
                <p className="text-tertiary-fixed-dim">
                  {SITE_CONFIG.location.district}, {SITE_CONFIG.location.region}
                </p>
              </div>
              <div className="pt-space-xs space-y-0.5 text-tertiary-fixed-dim font-body-sm text-body-sm">
                <p>
                  {SITE_CONFIG.hours.days}: {SITE_CONFIG.hours.summary}
                </p>
                <p>{SITE_CONFIG.hours.note}</p>
              </div>
            </FadeIn>
          </div>

          <div className="md:col-span-4 space-y-space-sm">
            <FadeIn delay={0.3}>
              <p className="font-label-sm text-label-sm uppercase tracking-widest text-tertiary-fixed-dim">
                Navigasi Editorial
              </p>
              <nav
                aria-label="Navigasi footer"
                className="flex flex-col space-y-2 mt-2"
              >
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    className="font-body-sm text-body-sm text-surface-bright hover:text-secondary-fixed transition-colors duration-200"
                    href={link.href}
                  >
                    {link.footerLabel}
                  </a>
                ))}
              </nav>
            </FadeIn>
          </div>
        </div>

        <div className="pt-space-lg flex flex-col md:flex-row items-center justify-between gap-4 border-t border-surface-bright/10">
          <FadeIn delay={0.4} direction="none">
            <p className="font-label-sm text-label-sm text-tertiary-fixed-dim tracking-wider uppercase">
              © {SITE_CONFIG.copyrightYear} {SITE_CONFIG.name}. Seluruh hak
              cipta dilindungi.
            </p>
          </FadeIn>
          <FadeIn delay={0.5} direction="none">
            <p className="font-label-sm text-label-sm text-tertiary-fixed-dim tracking-wider uppercase">
              Diracik dengan tenang &amp; sepenuh hati
            </p>
          </FadeIn>
        </div>
      </div>
    </footer>
  );
}
