import Image from "next/image";
import { Coffee } from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";

export function StorySection() {
  return (
    <section className="w-full py-space-3xl bg-surface" id="story">
      <div className="max-w-[1280px] mx-auto px-margin-mobile md:px-margin">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter items-center">
          <div className="md:col-span-5 relative">
            <FadeIn direction="none">
              <div className="relative h-[520px] rounded-lg overflow-hidden bg-surface-container shadow-md">
                <Image
                  src="/images/story-barista.jpg"
                  alt="Barista meracik kopi pour-over dengan teliti menggunakan air panas"
                  fill
                  sizes="(max-width: 768px) 100vw, 42vw"
                  className="object-cover object-center transition-transform duration-700 hover:scale-105"
                />
                <div className="absolute bottom-4 left-4 right-4 bg-primary/85 backdrop-blur-md px-4 py-2.5 rounded-full flex items-center justify-between text-surface-bright">
                  <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary-fixed">
                    01 / Ketelitian di balik setiap seduhan
                  </span>
                  <Coffee
                    aria-hidden="true"
                    className="w-4 h-4 text-secondary-fixed shrink-0"
                  />
                </div>
              </div>
            </FadeIn>
            <div
              aria-hidden="true"
              className="hidden lg:block absolute -right-6 top-12 [writing-mode:vertical-rl] font-label-sm text-label-sm tracking-[0.25em] text-on-surface-variant/65 uppercase"
            >
              Slow Living • Seduh Manual
            </div>
          </div>

          <div className="md:col-span-7 md:pl-space-lg flex flex-col justify-center space-y-space-md mt-12 md:mt-0">
            <FadeIn delay={0.1}>
              <div className="inline-flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className="w-2 h-2 rounded-full bg-secondary"
                />
                <span className="font-label-sm text-label-sm tracking-[0.25em] text-secondary font-semibold uppercase">
                  Kisah Kami
                </span>
              </div>
            </FadeIn>

            <FadeIn delay={0.2}>
              <h2 className="font-headline-xl text-headline-lg-mobile md:text-headline-xl text-primary tracking-tight leading-tight">
                Lebih dari sekadar kopi.
              </h2>
            </FadeIn>

            <FadeIn delay={0.3}>
              <div className="space-y-space-sm text-on-surface-variant font-body-lg text-body-lg font-light leading-relaxed">
                <p>
                  Senja Coffee berawal dari gagasan sederhana: menghadirkan ruang
                  di mana orang bisa melambat sejenak, berbagi cerita, dan
                  menikmati momen-momen kecil.
                </p>
                <p>
                  Setiap cangkir diracik dengan penuh perhatian, bukan hanya
                  untuk dinikmati, tetapi menjadi bagian dari keseharianmu. Kami
                  memadukan ketelitian ritual pour-over ala Kissaten Jepang
                  dengan kehangatan interior Nordik yang tenang.
                </p>
              </div>
            </FadeIn>

            <FadeIn delay={0.4}>
              <div className="mt-space-sm p-space-md bg-surface-container-low rounded-lg border-l-2 border-secondary space-y-2">
                <p className="font-headline-md text-headline-md italic text-primary leading-snug">
                  “Jeda kecil di setiap cangkir.”
                </p>
                <p className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-widest">
                  — Filosofi Senja, sejak 2021
                </p>
              </div>
            </FadeIn>

            <FadeIn delay={0.5}>
              <div className="pt-space-sm flex flex-wrap items-center gap-8 text-on-surface-variant font-body-sm text-body-sm">
                <div>
                  <span className="block font-headline-sm text-headline-sm text-primary">
                    100%
                  </span>
                  <span className="text-on-surface-variant/80">
                    Sumber Beretika
                  </span>
                </div>
                <div
                  aria-hidden="true"
                  className="hidden sm:block w-[1px] h-8 bg-surface-container-highest"
                />
                <div>
                  <span className="block font-headline-sm text-headline-sm text-primary">
                    350ml
                  </span>
                  <span className="text-on-surface-variant/80">
                    Standar Seduh Keramik
                  </span>
                </div>
                <div
                  aria-hidden="true"
                  className="hidden sm:block w-[1px] h-8 bg-surface-container-highest"
                />
                <div>
                  <span className="block font-headline-sm text-headline-sm text-primary">
                    18m
                  </span>
                  <span className="text-on-surface-variant/80">
                    Rata-rata Waktu Santai
                  </span>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
