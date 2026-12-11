/**
 * Location landing pages (/locations/[city]). Each city has its own problems, module angles,
 * onboarding plan and FAQs — not a name swap — so the three pages stand on their own in search.
 * Areas are those our team covers on site. No street addresses are published (none are invented).
 */

const MUMBAI = {
  slug: "mumbai",
  city: "Mumbai",
  formCity: "Mumbai",
  meta: {
    title: "Hospital Management Software in Mumbai, Navi Mumbai & Thane | Bitots",
    description:
      "HIMS, LIMS, pharmacy and ABDM software for hospitals, nursing homes and labs in Mumbai, Navi Mumbai and Thane — with on-site implementation, staff training and support from the Bitots team in Mumbai.",
    keywords: [
      "hospital management software Mumbai",
      "HIMS software Mumbai",
      "hospital software Navi Mumbai",
      "hospital software Thane",
      "LIMS software Mumbai",
      "pathology lab software Mumbai",
      "ABDM software Mumbai",
      "nursing home software Mumbai",
      "trust hospital billing software",
    ],
  },
  hero: {
    eyebrow: "Mumbai · Navi Mumbai · Thane",
    title: "Hospital management software for Mumbai’s hospitals, nursing homes and labs",
    lead: "Mumbai hospitals run long OPD days, bill cash, TPA and Ayushman Bharat patients side by side, and — in trust hospitals — give concessions that need a clear approval trail. Bitots puts OPD, IPD, billing, lab, pharmacy and ABDM on one system, with our team on site across Mumbai, Navi Mumbai and Thane.",
    facts: [
      { label: "Areas covered on site", value: "Mumbai · Navi Mumbai · Thane" },
      { label: "We work with", value: "Multi-speciality and trust hospitals, nursing homes, labs" },
      { label: "On the ground", value: "Implementation, staff training and support" },
    ],
  },
  areaServed: [
    { "@type": "City", name: "Mumbai", containedInPlace: { "@type": "State", name: "Maharashtra" } },
    { "@type": "City", name: "Navi Mumbai", containedInPlace: { "@type": "State", name: "Maharashtra" } },
    { "@type": "City", name: "Thane", containedInPlace: { "@type": "State", name: "Maharashtra" } },
  ],
  challenges: {
    eyebrow: "Mumbai hospitals",
    title: "What hospitals in Mumbai ask us to fix",
    lead: "High patient volumes and several payers at once put pressure on the same few places: the OPD counter, the billing desk and the case file.",
    rows: [
      {
        before: "The morning OPD rush backs up the registration counter and the corridor.",
        after: "Doctor-wise tokens, Scan & Share for ABHA patients, and search by mobile or UHID for returning patients keep the counter moving.",
      },
      {
        before: "Trust and charitable hospitals give concessions with no record of who approved them.",
        after: "Every concession and discount needs a reason and an approver, and reports show them by user and by day.",
      },
      {
        before: "TPA and Ayushman Bharat cases need documents scattered across departments.",
        after: "Admission notes, vitals, lab reports and the discharge summary sit in one case record, with a checklist for PM-JAY.",
      },
      {
        before: "Each specialty keeps its own billing, and the cashier reconciles them at night.",
        after: "Every department posts to one bill per patient, so the cashier and the owner see one figure.",
      },
      {
        before: "The in-house lab hands out printed reports at a collection window.",
        after: "LIMS sends approved reports to the patient on WhatsApp.",
      },
    ],
  },
  modules: [
    {
      name: "HIMS",
      href: "/products/hims",
      body: "OPD queues for busy specialty clinics, IPD with bed transfers, and one bill for cash, TPA and scheme patients.",
    },
    {
      name: "LIMS",
      href: "/products/lims",
      body: "For hospital labs and diagnostic centres: barcoded samples, pathologist approval and reports on WhatsApp.",
    },
    {
      name: "RIS",
      href: "/products/ris",
      body: "For hospital imaging departments and diagnostic centres: X-ray, USG, CT and MRI worklists, report templates and signed reports on WhatsApp.",
    },
    {
      name: "Pharmacy",
      href: "/products/pharmacy",
      body: "Batch-wise GST billing at the hospital pharmacy, with ward indents posted to IPD bills.",
    },
    {
      name: "ABDM & ABHA",
      href: "/solutions/abdm-integration",
      body: "ABHA creation and Scan & Share at registration, plus M2 and M3 record linking and consented access.",
    },
    {
      name: "Ayushman Bharat",
      href: "/solutions/ayushman-bharat",
      body: "PM-JAY package billing and case documents for empanelled hospitals, with claim data structured for NHCX.",
    },
  ],
  onboarding: {
    eyebrow: "Onboarding in Mumbai",
    title: "How we set Bitots up at a Mumbai hospital",
    lead: "Our team works on site across Mumbai, Navi Mumbai and Thane, from the first demo to go-live.",
    steps: [
      {
        title: "Demo at your hospital or on a call",
        body: "We walk through Bitots with your departments and tariffs — at your hospital in Mumbai, Navi Mumbai or Thane, or on a video call.",
      },
      {
        title: "Scope and go-live date",
        body: "We agree the modules, departments, users, payers and print formats, and fix a go-live date before work starts.",
      },
      {
        title: "Setup",
        body: "Departments, doctors, tariffs, the bed master, lab tests and pharmacy items are configured, and receipts are set up on your 80mm and A5/A4 printers.",
      },
      {
        title: "Training at the hospital",
        body: "Reception, nursing, billing, lab and pharmacy teams are trained on site, shift by shift where the hospital runs round the clock.",
      },
      {
        title: "Go-live and support",
        body: "We support your staff through go-live and afterwards on phone and WhatsApp, with visits when needed.",
      },
    ],
  },
  faqs: [
    {
      q: "Do you provide on-site implementation in Mumbai?",
      a: "Yes. Our team installs and configures Bitots and trains staff at hospitals in Mumbai, Navi Mumbai and Thane, and supports you after go-live on phone, WhatsApp and visits when needed.",
    },
    {
      q: "Can Bitots handle billing for trust and charitable hospitals?",
      a: "Yes. Concessions and discounts are recorded with a reason, the user and the approver, and appear in reports by day and by user — the record a trust's management asks for.",
    },
    {
      q: "Can we bill TPA, cash and Ayushman Bharat patients in the same system?",
      a: "Yes. Each patient is billed according to their payer — self-pay, TPA or PM-JAY — in the same billing system, and the case documents for TPA and PM-JAY patients stay with the admission record.",
    },
    {
      q: "How soon can a Mumbai hospital go live?",
      a: "It depends on the number of departments and how much data has to come across. We agree the scope and a go-live date with you before work starts.",
    },
    {
      q: "Can we see a demo at our hospital?",
      a: "Yes. Book a demo below and tell us whether you prefer a visit or a video call; a product specialist will set it up around your departments.",
    },
  ],
};

const NOIDA = {
  slug: "noida",
  city: "Noida",
  formCity: "Noida",
  meta: {
    title: "Hospital Management Software in Noida, Greater Noida & Ghaziabad | Bitots",
    description:
      "HIMS, pharmacy, LIMS and ABHA software for specialty hospitals, multi-doctor clinics and diagnostic centres in Noida, Greater Noida and Ghaziabad. Owner dashboards, ABDM and NHCX readiness, and on-site setup from the Bitots team in Noida.",
    keywords: [
      "hospital management software Noida",
      "HIMS software Noida",
      "hospital software Greater Noida",
      "hospital software Ghaziabad",
      "clinic management software Noida",
      "pharmacy software Noida",
      "ABHA software Noida",
      "hospital software Delhi NCR",
    ],
  },
  hero: {
    eyebrow: "Noida · Greater Noida · Ghaziabad",
    title: "Hospital software for Noida and NCR hospitals that are adding specialties fast",
    lead: "Hospitals and clinics in Noida often grow faster than their systems — a new specialty, another doctor on the roster, a diagnostic centre next door. Bitots gives them one system for OPD, IPD, billing, lab and pharmacy, an owner's dashboard for every counter, and a team in Noida for on-site setup.",
    facts: [
      { label: "Areas covered on site", value: "Noida · Greater Noida · Ghaziabad" },
      { label: "We work with", value: "Specialty hospitals, multi-doctor clinics, diagnostic centres" },
      { label: "On the ground", value: "Implementation, staff training and support" },
    ],
  },
  areaServed: [
    { "@type": "City", name: "Noida", containedInPlace: { "@type": "State", name: "Uttar Pradesh" } },
    { "@type": "City", name: "Greater Noida", containedInPlace: { "@type": "State", name: "Uttar Pradesh" } },
    { "@type": "City", name: "Ghaziabad", containedInPlace: { "@type": "State", name: "Uttar Pradesh" } },
  ],
  challenges: {
    eyebrow: "Noida and NCR",
    title: "What growing hospitals in Noida ask us to fix",
    lead: "Growth adds counters, doctors and departments. Without one system, it also adds reconciliation, phone calls and blind spots for the owner.",
    rows: [
      {
        before: "Every new specialty or doctor brings another counter and another reconciliation.",
        after: "New departments and doctors are added to the same system, and collections reconcile by counter and by user.",
      },
      {
        before: "Multi-doctor clinics juggle separate queues on paper or WhatsApp.",
        after: "Each doctor has a token queue, and reception manages all of them from the same desk.",
      },
      {
        before: "Owners rely on end-of-day calls to know collections and dues.",
        after: "The admin dashboard shows registrations, collections and pending payments for any date range.",
      },
      {
        before: "Diagnostic centres type reports and send them out by hand.",
        after: "Barcoded samples, pathologist approval and WhatsApp reports in LIMS.",
      },
      {
        before: "ABDM and NHCX requirements arrive with no plan for the front desk.",
        after: "ABHA and Scan & Share are part of registration, and claim data is kept structured for NHCX.",
      },
    ],
  },
  modules: [
    {
      name: "HIMS",
      href: "/products/hims",
      body: "Specialty OPD queues, IPD and one billing ledger that keeps up as new departments are added.",
    },
    {
      name: "Pharmacy",
      href: "/products/pharmacy",
      body: "GST billing, batch and expiry tracking, and ward indents for admitted patients.",
    },
    {
      name: "LIMS",
      href: "/products/lims",
      body: "For hospital labs and diagnostic centres: barcodes, pathologist approval and WhatsApp reports.",
    },
    {
      name: "RIS",
      href: "/products/ris",
      body: "Radiology for specialty hospitals and imaging centres: a worklist per machine, radiologist sign-off and scan-to-report time tracked for every study.",
    },
    {
      name: "ABDM & ABHA",
      href: "/solutions/abdm-integration",
      body: "ABHA at registration and Scan & Share tokens for faster OPD check-in, with M2 and M3 workflows.",
    },
    {
      name: "Ayushman Bharat",
      href: "/solutions/ayushman-bharat",
      body: "PM-JAY package billing and case documents, with claim data ready for NHCX.",
    },
  ],
  onboarding: {
    eyebrow: "Onboarding in Noida",
    title: "How we set Bitots up in Noida and NCR",
    lead: "Our Noida team covers Noida, Greater Noida and Ghaziabad on site, and stays with you as you add departments.",
    steps: [
      {
        title: "Demo around your specialties",
        body: "We show Bitots with your departments and doctors — at your hospital or clinic, or on a video call.",
      },
      {
        title: "Scope",
        body: "We agree the modules, departments, doctors, user roles and print formats, and fix a go-live date.",
      },
      {
        title: "Setup and the owner's view",
        body: "Tariffs, doctors, lab tests and pharmacy items are configured, and the owner's dashboard is set up for collections, dues and registrations.",
      },
      {
        title: "Training on site",
        body: "Each team — reception, doctors, nursing, billing, lab, pharmacy — is trained at your premises.",
      },
      {
        title: "Growing with you",
        body: "When you add a specialty or a doctor, administrators can add users and roles, and our team helps configure what's new.",
      },
    ],
  },
  faqs: [
    {
      q: "Do you have a team in Noida for on-site work?",
      a: "Yes. Installation, configuration and staff training are done on site in Noida, Greater Noida and Ghaziabad, with support on phone and WhatsApp after go-live.",
    },
    {
      q: "Can we add new departments and doctors as we grow?",
      a: "Yes. Administrators add users and set their roles, and new departments, doctors and tariffs can be added as you grow. Our team helps when you need it.",
    },
    {
      q: "Does Bitots work for multi-doctor clinics without beds?",
      a: "Yes. Clinics use OPD registration, doctor-wise tokens and billing — and, if needed, the lab and pharmacy — without the IPD module.",
    },
    {
      q: "Is Bitots ready for ABDM and NHCX?",
      a: "Bitots supports the ABDM M1, M2 and M3 workflows — ABHA, record linking and consented access — and keeps PM-JAY claim data structured for NHCX.",
    },
    {
      q: "We run more than one centre. Can Bitots handle that?",
      a: "Tell us how your centres are organised when you book the demo, and we will show you how Bitots would be set up for them.",
    },
  ],
};

const BIHAR = {
  slug: "bihar",
  city: "Bihar",
  formCity: "Bihar",
  meta: {
    title: "Hospital & Nursing Home Software in Bihar — Patna, Muzaffarpur, Gaya | Bitots",
    description:
      "HIMS, nursing home, lab and Ayushman Bharat software for hospitals across Bihar — Patna, Muzaffarpur, Gaya, Bhagalpur and Vaishali. Move from paper registers to digital billing, with on-site training in Hindi and English.",
    keywords: [
      "hospital management software Bihar",
      "hospital software Patna",
      "nursing home software Patna",
      "hospital software Muzaffarpur",
      "hospital software Gaya",
      "hospital software Bhagalpur",
      "Ayushman Bharat software Bihar",
      "pathology lab software Patna",
      "hospital billing software Hindi",
    ],
  },
  hero: {
    eyebrow: "Patna · Muzaffarpur · Gaya · Bhagalpur · Vaishali",
    title: "Hospital and nursing home software for Bihar, with training in Hindi and English",
    lead: "Many hospitals and nursing homes in Bihar still run on registers and a billing program at the counter. Bitots moves registration, billing, lab and pharmacy onto one system step by step, sets up PM-JAY and ABHA at the desk, and trains your staff at the hospital — in Hindi or English.",
    facts: [
      { label: "Areas covered on site", value: "Patna and districts across Bihar" },
      { label: "We work with", value: "Nursing homes, private hospitals, labs, pharmacies" },
      { label: "Training", value: "On site, in Hindi or English" },
    ],
  },
  areaServed: [
    { "@type": "State", name: "Bihar" },
    ...["Patna", "Muzaffarpur", "Gaya", "Bhagalpur", "Vaishali"].map((name) => ({
      "@type": "City",
      name,
      containedInPlace: { "@type": "State", name: "Bihar" },
    })),
  ],
  challenges: {
    eyebrow: "Bihar hospitals",
    title: "From paper registers to a system the whole hospital uses",
    lead: "The problems are practical ones: money that is collected but not recorded, medicines issued but not billed, and scheme paperwork that takes longer than the treatment.",
    rows: [
      {
        before: "Registers for OPD, admissions and payments that don't add up at day end.",
        after: "Registration, admissions and every payment are entered once and totalled by counter and user.",
      },
      {
        before: "Lab tests and medicines issued to patients but never billed.",
        after: "Lab, ward and pharmacy charges post to the patient's bill as they happen, so nothing leaves unbilled unnoticed.",
      },
      {
        before: "PM-JAY cases with paperwork spread across files and folders.",
        after: "Beneficiary verification, package billing and the document checklist sit in one case record.",
      },
      {
        before: "Patients without ABHA, and no time to make one at a busy counter.",
        after: "ABHA creation with Aadhaar OTP from the registration form, and Scan & Share for patients who already have one.",
      },
      {
        before: "Staff who are new to software and worried about changing how they work.",
        after: "Short forms, familiar 80mm and A5 printouts, and training at the hospital in Hindi or English.",
      },
    ],
  },
  modules: [
    {
      name: "HIMS",
      href: "/products/hims",
      body: "Start with registration and billing, then add IPD, beds and discharge summaries when the team is ready.",
    },
    {
      name: "Ayushman Bharat",
      href: "/solutions/ayushman-bharat",
      body: "PM-JAY verification, package billing and document checklists for empanelled hospitals and nursing homes.",
    },
    {
      name: "Pharmacy",
      href: "/products/pharmacy",
      body: "Batch, expiry and GST billing — and ward issues posted to the IPD bill so medicines aren't given away unbilled.",
    },
    {
      name: "LIMS",
      href: "/products/lims",
      body: "Barcoded samples and WhatsApp reports for hospital labs and pathology centres.",
    },
    {
      name: "RIS",
      href: "/products/ris",
      body: "X-ray and ultrasound rooms on one worklist, with reports printed with a QR code or sent on WhatsApp instead of written into registers.",
    },
    {
      name: "ABDM & ABHA",
      href: "/solutions/abdm-integration",
      body: "ABHA creation and verification at the desk, with Scan & Share tokens for patients who have the app.",
    },
  ],
  onboarding: {
    eyebrow: "Onboarding in Bihar",
    title: "How we move a Bihar hospital from registers to Bitots",
    lead: "Our team works with hospitals in Patna and across the state. The change happens in stages, so the hospital never stops.",
    steps: [
      {
        title: "Visit and demo",
        body: "We visit your hospital in Patna or your district, see how registration and billing run today, and show Bitots with your own departments.",
      },
      {
        title: "A plan in stages",
        body: "Start with registration and billing, then add IPD, lab and pharmacy — so each team learns one part at a time.",
      },
      {
        title: "Setup and printers",
        body: "Tariffs, doctors and print formats are set up; receipts print on 80mm thermal and bills on A5 with your hospital's name.",
      },
      {
        title: "Training in Hindi or English",
        body: "Each team is trained at the hospital in the language it is comfortable with, at the counter where they work.",
      },
      {
        title: "Registers alongside, then retired",
        body: "You can keep the registers running alongside for the first days. Once the team is confident, the registers stop.",
      },
      {
        title: "Support after go-live",
        body: "Phone and WhatsApp support after go-live, with visits when needed.",
      },
    ],
  },
  faqs: [
    {
      q: "Do you provide on-site installation outside Patna?",
      a: "Yes. Our team installs Bitots and trains staff at hospitals across Bihar — including Muzaffarpur, Gaya, Bhagalpur and Vaishali — not only in Patna.",
    },
    {
      q: "Is training available in Hindi?",
      a: "Yes. Staff training is done in Hindi or English, at the hospital, for reception, nursing, billing, lab and pharmacy teams.",
    },
    {
      q: "We use registers today. How do we move to Bitots?",
      a: "Step by step. You can start with registration and billing, then add IPD, lab and pharmacy. Registers can run alongside for the first days until staff are confident.",
    },
    {
      q: "Can Bitots handle Ayushman Bharat PM-JAY cases?",
      a: "Yes. Beneficiary verification, package billing and the document checklist for each case are kept together, and claim data is structured for NHCX.",
    },
    {
      q: "What hardware do we need?",
      a: "A computer at each counter with a modern web browser, an 80mm thermal printer for receipts, and an A4 or A5 printer for bills and reports. We check what you already have during the visit.",
    },
  ],
};

export const LOCATIONS = [MUMBAI, NOIDA, BIHAR];

export function getLocation(slug) {
  return LOCATIONS.find((l) => l.slug === slug) ?? null;
}
