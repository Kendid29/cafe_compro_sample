import Image from "next/image";
import { Navigation } from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";
import { SITE_CONFIG } from "@/data/site";

export function LocationSection() {
  return (
    <section
      className="w-full py-space-3xl bg-surface-container-low"
      id="location"
    >
      <div className="max-w-[1280px] mx-auto px-margin-mobile md:px-margin">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-stretch">
          <div className="lg:col-span-6 relative rounded-lg overflow-hidden min-h-[420px] shadow-sm bg-surface-container">
            <FadeIn direction="none" className="relative w-full h-full min-h-[420px]">
              <Image
                src="/images/location-map.png"
                alt={`Peta lokasi ${SITE_CONFIG.name} di ${SITE_CONFIG.location.shortLabel}`}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover saturate-75"
              />
              <div className="absolute top-6 left-6 right-6 md:right-auto md:max-w-xs bg-surface/95 backdrop-blur-md p-5 rounded-md shadow-md border border-surface-container-highest">
                <div className="flex items-center gap-3 mb-2">
                  <span
                    aria-hidden="true"
                    className="w-3 h-3 rounded-full bg-secondary animate-ping motion-reduce:animate-none"
                  />
                  <span className="font-label-sm text-label-sm uppercase tracking-wider text-primary font-bold">
                    {SITE_CONFIG.location.sanctuaryName}
                  </span>
                </div>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  {SITE_CONFIG.location.shortLabel}
                </p>
                <p className="text-[12px] text-secondary font-medium mt-1">
                  {SITE_CONFIG.location.amenities}
                </p>
              </div>
            </FadeIn>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-between p-8 md:p-12 bg-surface-card rounded-lg shadow-sm">
            <div className="space-y-space-md">
              <FadeIn delay={0.1}>
                <span className="font-label-sm text-label-sm tracking-[0.25em] text-secondary uppercase font-semibold">
                  Lokasi &amp; Jam Buka
                </span>
                <h2 className="font-headline-xl text-headline-lg-mobile md:text-headline-xl text-primary tracking-tight mt-1">
                  Kunjungi {SITE_CONFIG.name}
                </h2>
              </FadeIn>

              <FadeIn
                delay={0.2}
                className="space-y-1.5 pb-4 border-b border-surface-container"
              >
                <p className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant/80">
                  Alamat
                </p>
                <p className="font-headline-sm text-headline-sm text-primary">
                  {SITE_CONFIG.location.street}
                </p>
                <p className="font-body-md text-body-md text-on-surface-variant font-light">
                  {SITE_CONFIG.location.district}, {SITE_CONFIG.location.region}
                </p>
              </FadeIn>

              <FadeIn
                delay={0.3}
                className="space-y-2 pb-4 border-b border-surface-container"
              >
                <p className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant/80">
                  Jam Operasional
                </p>
                <div className="flex flex-wrap items-center justify-between gap-2 text-body-md font-body-md">
                  <span className="text-primary font-medium">
                    {SITE_CONFIG.hours.days}
                  </span>
                  <span className="text-secondary font-semibold">
                    {SITE_CONFIG.hours.display}
                  </span>
                </div>
                <p className="font-body-sm text-body-sm text-on-surface-variant/85">
                  {SITE_CONFIG.hours.note}
                </p>
              </FadeIn>

              <FadeIn delay={0.4} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <p className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant/80">
                    Telepon
                  </p>
                  <a
                    className="font-body-md text-body-md text-primary hover:text-secondary font-medium transition-colors"
                    href={SITE_CONFIG.contact.phoneHref}
                  >
                    {SITE_CONFIG.contact.phoneDisplay}
                  </a>
                </div>
                <div>
                  <p className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant/80">
                    Instagram
                  </p>
                  <a
                    className="font-body-md text-body-md text-primary hover:text-secondary font-medium transition-colors"
                    href={SITE_CONFIG.contact.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {SITE_CONFIG.contact.instagramHandle}
                  </a>
                </div>
              </FadeIn>
            </div>

            <FadeIn delay={0.5} className="pt-space-md">
              <a
                className="w-full inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-primary text-surface-bright font-label-md text-label-md tracking-wider uppercase hover:bg-secondary transition-colors duration-300 shadow-sm"
                href={SITE_CONFIG.location.mapsUrl}
                rel="noopener noreferrer"
                target="_blank"
              >
                <span>Lihat Rute di Google Maps</span>
                <Navigation aria-hidden="true" className="w-4 h-4 shrink-0" />
              </a>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
