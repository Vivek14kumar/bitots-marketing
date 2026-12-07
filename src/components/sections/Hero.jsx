import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { HERO_SCREEN } from "@/data/screenshots";
import { BOOK_DEMO_HREF, primaryPhone } from "@/lib/siteConfig";
import { btn, cn } from "@/lib/ui";

/**
 * Above-the-fold hero. Fully server-rendered with no entrance animation,
 * so the headline and the product screenshot (LCP) paint immediately.
 */
export default function Hero() {
  const { image, alt, caption } = HERO_SCREEN;

  return (
    <section id="top" aria-labelledby="hero-heading" className="border-b border-slate-200 bg-white">
      <div className="container-page pt-12 pb-14 sm:pt-16 lg:pt-20 lg:pb-20">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-end lg:gap-16">
          <div className="min-w-0">
            <p className="eyebrow flex items-center gap-2 text-ink-500">
              <span className="h-px w-5 bg-brand-400" aria-hidden="true" />
              Hospital management software for India
            </p>

            <h1
              id="hero-heading"
              className="mt-5 max-w-[20ch] text-[clamp(2.1rem,3.2vw+1rem,3.5rem)] font-semibold leading-[1.06]"
            >
              Your hospital’s OPD, IPD, billing, lab and pharmacy — run as one system.
            </h1>
          </div>

          <div className="min-w-0">
            <p className="max-w-xl text-[17px] leading-relaxed text-slate-600">
              Bitots HIMS gives your reception, nurses, lab and pharmacy one patient record and one billing ledger. Every
              refund has a name against it, ABHA records link at the counter, and PM-JAY claims are prepared from the
              bill itself.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link href={BOOK_DEMO_HREF} className={cn(btn.base, btn.primary, btn.lg, "group")}>
                Book a live demo
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
              <a href={`tel:${primaryPhone.e164}`} className={cn(btn.base, btn.secondary, btn.lg, "tabular-nums")}>
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call {primaryPhone.display}
              </a>
            </div>
          </div>
        </div>

        <figure className="mt-12 lg:mt-16">
          <div
            style={{ "--shot-ar": `${image.width} / ${image.height}` }}
            className="relative aspect-[4/3] overflow-hidden rounded-xl border border-slate-200 bg-surface shadow-[0_1px_2px_rgba(1,0,42,0.05),0_16px_40px_-20px_rgba(1,0,42,0.25)] sm:aspect-(--shot-ar)"
          >
            <Image
              src={image}
              alt={alt}
              fill
              priority
              placeholder="blur"
              sizes="(min-width: 1280px) 1216px, 100vw"
              className="object-cover object-left-top"
            />
          </div>
          <figcaption className="mt-4 flex flex-col gap-x-8 gap-y-3 text-sm text-slate-500 sm:flex-row sm:items-start sm:justify-between">
            <span>{caption}</span>
            <dl className="flex shrink-0 flex-wrap gap-x-6 gap-y-1">
              <div className="flex gap-1.5">
                <dt>On-site onboarding:</dt>
                <dd className="font-medium text-ink-950">Mumbai · Noida · Bihar</dd>
              </div>
              <div className="flex gap-1.5">
                <dt>Standards:</dt>
                <dd className="font-medium text-ink-950">ABDM M1–M3 · PM-JAY · NHCX</dd>
              </div>
            </dl>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
