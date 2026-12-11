import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BadgeCheck, MapPin, Phone, ShieldCheck } from "lucide-react";
import DashboardHotspots from "@/components/hero/DashboardHotspots";
import HeroPerspectiveFrame from "@/components/hero/HeroPerspectiveFrame";
import HeroBackdrop from "@/components/ui/HeroBackdrop";
import WatchWalkthroughButton from "@/components/video/WatchWalkthroughButton";
import { DASHBOARD_HOTSPOTS } from "@/data/dashboardHotspots";
import { HERO_SCREEN } from "@/data/screenshots";
import { SUITE_MODULES } from "@/lib/moduleTones";
import { BOOK_DEMO_HREF, primaryPhone, regionNames } from "@/lib/siteConfig";
import { btn, cn } from "@/lib/ui";

/**
 * Above-the-fold hero. Fully server-rendered with no entrance animation, so the headline and the product
 * screenshot (LCP) paint immediately. The perspective frame, dashboard markers and walkthrough button are
 * small client islands; the frame only adds a transform, so it never delays or shifts the image.
 */
/* Phones get two short pills on one line instead of three stacked badges. */
const MOBILE_BADGES = [
  { icon: ShieldCheck, label: "ABDM & PM-JAY Ready", tone: "border-teal-200 bg-teal-50 text-teal-900", iconTone: "text-teal-700" },
  { icon: MapPin, label: regionNames.join(" · "), tone: "border-emerald-200 bg-emerald-50 text-emerald-900", iconTone: "text-emerald-700" },
];

const BADGES = [
  { icon: ShieldCheck, label: "ABDM M1·M2·M3 Ready", tone: "border-teal-200 bg-teal-50 text-teal-900", iconTone: "text-teal-700" },
  { icon: BadgeCheck, label: "Ayushman Bharat PM-JAY", tone: "border-orange-200 bg-orange-50 text-orange-900", iconTone: "text-orange-700" },
  {
    icon: MapPin,
    label: `On-Site: ${regionNames.join(" · ")}`,
    tone: "border-emerald-200 bg-emerald-50 text-emerald-900",
    iconTone: "text-emerald-700",
  },
];

export default function Hero() {
  const { image, alt, caption } = HERO_SCREEN;

  return (
    <section id="top" aria-labelledby="hero-heading" className="hero-wash relative isolate border-b border-slate-200">
      <HeroBackdrop />
      <div className="container-page pt-6 pb-10 sm:pt-10 sm:pb-12 lg:pt-12">
        <div className="grid gap-4 sm:gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-center lg:gap-12">
          <div className="min-w-0">
            <p className="eyebrow flex items-center gap-2 text-ink-500">
              <span className="h-px w-5 bg-brand-400" aria-hidden="true" />
              <span className="sm:hidden">Hospital software · India</span>
              <span className="hidden sm:inline">Hospital management software for India</span>
            </p>

            <h1
              id="hero-heading"
              className="mt-3 max-w-[20ch] text-[28px] leading-[1.15] font-semibold sm:mt-5 sm:text-4xl sm:leading-[1.1] lg:text-[clamp(2.75rem,3.2vw+1rem,3.5rem)] lg:leading-[1.06]"
            >
              Your hospital’s OPD, IPD, billing, lab and pharmacy — run as <span className="underline decoration-yellow-400">one system.</span>
            </h1>

            <ul className="mt-4 flex flex-wrap gap-1 sm:hidden" aria-label="Compliance and coverage">
              {MOBILE_BADGES.map(({ icon: Icon, label, tone, iconTone }) => (
                <li
                  key={label}
                  className={cn("inline-flex h-7 items-center gap-1 rounded-full border px-1.5 text-[11px] font-semibold tracking-tight whitespace-nowrap", tone)}
                >
                  <Icon className={cn("size-3 shrink-0", iconTone)} aria-hidden="true" />
                  {label}
                </li>
              ))}
            </ul>
            <ul className="mt-6 hidden flex-wrap gap-1.5 sm:flex" aria-label="Compliance and coverage">
              {BADGES.map(({ icon: Icon, label, tone, iconTone }) => (
                <li key={label} className={cn("inline-flex min-h-9 items-center gap-1.5 rounded-md border px-2 text-[12.5px] font-semibold", tone)}>
                  <Icon className={cn("h-4 w-4 shrink-0", iconTone)} aria-hidden="true" />
                  {label}
                </li>
              ))}
            </ul>
          </div>

          <div className="min-w-0">
            {/* Desktop only: on phones the headline already names the modules. */}
            <div className="hidden lg:block">
              <p id="hero-suite" className="text-[12px] font-semibold tracking-wide text-ink-500 uppercase">
                One suite · one patient record
              </p>
              <ul aria-labelledby="hero-suite" className="mt-2.5 flex flex-wrap gap-1">
                {SUITE_MODULES.map((m) => {
                  const Icon = m.Icon;
                  return (
                    <li
                      key={m.id}
                      className={cn("inline-flex h-8 items-center gap-1.5 rounded-full px-2 text-[12px] font-semibold ring-1 ring-inset", m.badge)}
                    >
                      <Icon className={cn("size-3.5 shrink-0", m.icon)} aria-hidden="true" />
                      {m.short}
                    </li>
                  );
                })}
              </ul>
            </div>

            <p className="max-w-xl text-[15px] leading-relaxed text-slate-600 sm:text-[17px] lg:mt-5">
              Bitots HIMS gives your reception, nurses, lab, radiology and pharmacy one patient record and one billing ledger.
              <span className="hidden sm:inline">
                {" "}
                Every refund has a name against it, ABHA records link at the counter, and PM-JAY claims are prepared from the bill itself.
              </span>
            </p>

            <div className="mt-5 flex flex-col gap-2.5 sm:mt-6 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
              <Link href={BOOK_DEMO_HREF} className={cn(btn.base, btn.brand, btn.lg, "group")}>
                Book a live demo
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
              <WatchWalkthroughButton />
            </div>
            <p className="mt-1 flex flex-wrap items-center justify-center gap-x-2 text-sm text-slate-600 sm:mt-2 sm:justify-start">
              Prefer to talk?
              <a
                href={`tel:${primaryPhone.e164}`}
                className="inline-flex min-h-[44px] items-center gap-1.5 font-semibold text-ink-950 tabular-nums underline decoration-slate-300 underline-offset-4 hover:decoration-ink-950"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call {primaryPhone.display}
              </a>
            </p>
          </div>
        </div>

        <figure className="mt-4 sm:mt-8 lg:mt-10">
          <HeroPerspectiveFrame
            style={{ "--shot-ar": `${image.width} / ${image.height}` }}
            className="relative aspect-[4/3] overflow-hidden rounded-xl border border-slate-200 bg-surface shadow-[0_1px_2px_rgb(1_0_42/0.06),0_8px_16px_-8px_rgb(1_0_42/0.12),0_24px_48px_-20px_rgb(1_0_42/0.22),0_56px_96px_-48px_rgb(1_0_42/0.35)] sm:aspect-(--shot-ar)"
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
            <DashboardHotspots />
          </HeroPerspectiveFrame>
          <figcaption className="mt-5 text-sm text-slate-500">
            <span>
              {caption}
              <span className="hidden sm:inline"> Hover or tap the numbered markers to see what owners control there.</span>
            </span>
          </figcaption>

          {/* Phones crop the screenshot to 4:3, so the markers would miss their targets: list them instead. */}
          <ol className="mt-5 grid gap-2 sm:hidden">
            {DASHBOARD_HOTSPOTS.map((h, i) => (
              <li key={h.id} className="flex gap-3 rounded-lg border border-slate-200 bg-white p-3">
                <span
                  className="flex size-6 shrink-0 items-center justify-center rounded-full bg-brand-400 text-[11px] font-bold tabular-nums text-ink-950 ring-[3px] ring-ink-950"
                  aria-hidden="true"
                >
                  {i + 1}
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-semibold text-ink-950">{h.title}</span>
                  <span className="mt-0.5 block text-[13px] leading-snug text-slate-600">{h.body}</span>
                </span>
              </li>
            ))}
          </ol>
        </figure>
      </div>
    </section>
  );
}
