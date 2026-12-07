import Image from "next/image";
import Reveal from "@/components/motion/Reveal";
import { cn } from "@/lib/ui";

/** One or two real Bitots screenshots with captions. Images are static imports (see src/data/screenshots.js). */
export default function ProductShots({ shots, label = "Screens from Bitots HIMS" }) {
  return (
    <section aria-label={label} className="border-b border-slate-200 bg-surface py-12 sm:py-16">
      <div className={cn("container-page grid grid-cols-1 gap-8", shots.length > 1 && "lg:grid-cols-2")}>
        {shots.map((s, i) => (
          <Reveal as="figure" key={s.image.src} delay={i * 0.06} className="min-w-0">
            <div className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-[0_1px_2px_rgba(1,0,42,0.05),0_12px_32px_-18px_rgba(1,0,42,0.22)]">
              <Image
                src={s.image}
                alt={s.alt}
                placeholder="blur"
                sizes={shots.length > 1 ? "(min-width: 1024px) 600px, 100vw" : "(min-width: 1280px) 1216px, 100vw"}
                className="h-auto w-full"
              />
            </div>
            <figcaption className="mt-3 text-sm text-slate-500">{s.caption}</figcaption>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
