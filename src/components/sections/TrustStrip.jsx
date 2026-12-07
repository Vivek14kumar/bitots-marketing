const facilities = [
  "Multi-speciality hospitals",
  "Nursing homes",
  "Clinics & polyclinics",
  "Diagnostic labs",
  "Hospital pharmacies",
];

/** Quiet typographic strip: who it's for. No icons, no badges. */
export default function TrustStrip() {
  return (
    <section aria-label="Who Bitots is built for" className="border-b border-slate-200 bg-surface">
      <div className="container-page flex flex-col gap-3 py-6 text-sm lg:flex-row lg:items-center lg:gap-10">
        <p className="shrink-0 font-medium text-ink-950">Built for</p>
        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-slate-600">
          {facilities.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
