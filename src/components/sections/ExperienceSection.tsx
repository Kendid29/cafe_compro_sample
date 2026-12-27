import Image from "next/image";
import { Moon, Sun } from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";

export function ExperienceSection() {
  return (
    <section className="w-full py-space-3xl bg-surface" id="experience">
      <div className="max-w-[1280px] mx-auto px-margin-mobile md:px-margin">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center">
          <div className="lg:col-span-5 space-y-space-md order-2 lg:order-1">
            <FadeIn>
              <span className="font-label-sm text-label-sm tracking-[0.25em] text-secondary uppercase font-semibold">
                Suasana &amp; Ruang
              </span>
            </FadeIn>

            <FadeIn delay={0.1}>
              <h2 className="font-headline-xl text-headline-lg-mobile md:text-headline-xl text-primary tracking-tight leading-tight">
                Ruang untuk setiap momen.
              </h2>
            </FadeIn>

            <FadeIn delay={0.2}>
              <p className="font-body-lg text-body-lg text-on-surface-variant font-light leading-relaxed">
                Baik saat ingin bekerja dengan tenang, bertemu teman, atau
                menikmati sore yang damai, Senja Coffee dirancang agar terasa
                seperti rumah.
              </p>
            </FadeIn>

            <FadeIn delay={0.3}>
              <div className="space-y-4 pt-2">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center shrink-0 text-primary">
                    <Sun aria-hidden="true" className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-headline-sm text-headline-sm text-primary">
                      Ketenangan Pagi
                    </h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      Cahaya matahari menyinari meja kayu jati sementara alunan
                      jazz pelan menemani fokus kerjamu.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center shrink-0 text-primary">
                    <Moon aria-hidden="true" className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-headline-sm text-headline-sm text-primary">
                      Obrolan Senja
                    </h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      Saat petang tiba, cahaya lampu gantung yang hangat
                      menciptakan suasana akrab untuk berbagi cerita.
                    </p>
                  </div>
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={0.4}>
              <div className="pt-space-xs">
                <span className="italic font-headline-sm text-headline-sm text-secondary block">
                  “Momen yang dibagi di atas hangatnya porselen.”
                </span>
              </div>
            </FadeIn>
          </div>

          <div className="lg:col-span-7 order-1 lg:order-2">
            <FadeIn direction="none">
              <div className="relative h-[480px] rounded-lg overflow-hidden bg-surface-container shadow-lg">
                <Image
                  src="/images/experience-friends.jpg"
                  alt="Dua sahabat menikmati kopi bersama di Senja Coffee"
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover object-center"
                />
                <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 bg-surface/90 backdrop-blur-md p-4 rounded-md shadow-sm border border-surface-container-highest">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <p className="font-label-sm text-label-sm uppercase tracking-widest text-secondary font-semibold">
                        Ruang Utama
                      </p>
                      <p className="font-headline-sm text-headline-sm text-primary">
                        Sudut Jendela, Bagian B
                      </p>
                    </div>
                    <span className="font-body-sm text-body-sm text-on-surface-variant italic">
                      Cahaya alami • 08.00 - 18.00
                    </span>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
