import Image from "next/image";
import { FadeIn } from "@/components/ui/FadeIn";
import { GalleryMobileSlider } from "@/components/sections/GalleryMobileSlider";
import { GALLERY_ITEMS, type GalleryItem } from "@/data/site";

function GalleryCard({
  item,
  sizes,
  className,
  overlayPadding = "bottom-4 left-4",
  delay = 0,
}: {
  item: GalleryItem;
  sizes: string;
  className: string;
  overlayPadding?: string;
  delay?: number;
}) {
  return (
    <FadeIn
      delay={delay}
      direction="none"
      className={`group relative rounded-lg overflow-hidden bg-surface-container shadow-sm ${className}`}
    >
      <Image
        src={item.image}
        alt={item.alt}
        fill
        sizes={sizes}
        className="object-cover group-hover:scale-105 transition-transform duration-700"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-primary/75 via-transparent to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
      <div className={`absolute ${overlayPadding} text-surface-bright`}>
        <p className="font-label-sm text-label-sm uppercase tracking-widest text-secondary-fixed">
          {item.category}
        </p>
        <p className="font-headline-sm text-headline-sm text-surface-bright">
          {item.title}
        </p>
      </div>
    </FadeIn>
  );
}

export function GallerySection() {
  const featured = GALLERY_ITEMS.find((item) => item.layout === "featured");
  const stacked = GALLERY_ITEMS.filter((item) => item.layout === "stacked");
  const tiles = GALLERY_ITEMS.filter((item) => item.layout === "tile");

  return (
    <section className="w-full py-space-3xl bg-surface" id="gallery">
      <div className="max-w-[1280px] mx-auto px-margin-mobile md:px-margin">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-space-2xl gap-4">
          <FadeIn>
            <span className="font-label-sm text-label-sm tracking-[0.25em] text-secondary uppercase font-semibold">
              Potret Ruang
            </span>
            <h2 className="font-headline-xl text-headline-lg-mobile md:text-headline-xl text-primary tracking-tight">
              Momen di Senja
            </h2>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="font-body-sm text-body-sm text-on-surface-variant max-w-sm">
              Rekaman visual pagi yang tenang, seduhan penuh ketelitian, dan
              orang-orang yang menghidupkan suasana kami.
            </p>
          </FadeIn>
        </div>

        {/* Mobile: Interactive Auto-Playing Horizontal Slider */}
        <GalleryMobileSlider items={GALLERY_ITEMS} />

        {/* Desktop: Editorial Masonry Grid */}
        <div className="hidden md:grid md:grid-cols-12 gap-gutter">
          {featured && (
            <div className="md:col-span-7">
              <GalleryCard
                item={featured}
                sizes="58vw"
                className="h-[460px]"
                overlayPadding="bottom-6 left-6"
              />
            </div>
          )}

          <div className="md:col-span-5 flex flex-col gap-gutter">
            {stacked.map((item, index) => (
              <GalleryCard
                key={item.id}
                item={item}
                sizes="42vw"
                className="h-[218px]"
                delay={0.1 * (index + 1)}
              />
            ))}
          </div>

          {tiles.map((item, index) => (
            <GalleryCard
              key={item.id}
              item={item}
              sizes="33vw"
              className="md:col-span-4 h-[280px]"
              delay={0.1 * (index + 3)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
