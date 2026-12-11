import { BedDouble, Hospital, Microscope, Pill, Stethoscope } from "lucide-react";

const facilities = [
  { label: "Multi-speciality hospitals", icon: Hospital },
  { label: "Nursing homes", icon: BedDouble },
  { label: "Clinics & polyclinics", icon: Stethoscope },
  { label: "Diagnostic labs & imaging centres", icon: Microscope },
  { label: "Hospital pharmacies", icon: Pill },
];

/** Quiet strip: who it's for, each with a small line icon. */
export default function TrustStrip() {
  return (
    <section aria-label="Who Bitots is built for" className="border-b border-slate-200 bg-surface">
      <div className="container-page flex flex-col gap-3 py-6 text-sm lg:flex-row lg:items-center lg:gap-10">
        <p className="shrink-0 font-medium text-ink-950">Built for</p>
        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-slate-600">
          {facilities.map((f) => (
            <li key={f.label} className="flex items-center gap-2">
              <f.icon className="size-4 shrink-0 text-ink-500" aria-hidden="true" />
              {f.label}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
