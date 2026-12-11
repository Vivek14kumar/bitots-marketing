import { ClipboardList, FileCheck2, FileText, IdCard, ListChecks, Receipt } from "lucide-react";
import { BOOK_DEMO_HREF } from "@/lib/siteConfig";

export const ayushmanPage = {
  path: "/solutions/ayushman-bharat",
  attribution:
    "ABDM, ABHA, and Ayushman Bharat (PM-JAY) are initiatives of the National Health Authority (NHA), Government of India. Bitots provides compliant hospital management workflows.",
  theme: "pmjay",
  crumb: "Ayushman Bharat",
  meta: {
    title: "Ayushman Bharat PM-JAY Hospital Software & NHCX Claims | Bitots",
    description:
      "Run PM-JAY cases in Bitots: beneficiary verification tracking, package-based billing, document checklists for pre-auth and claims, organised clinical records, and claim data structured for the National Health Claims Exchange (NHCX).",
    keywords: [
      "PM-JAY hospital software",
      "Ayushman Bharat billing software",
      "NHCX claims software",
      "PM-JAY package billing",
      "Ayushman card hospital software",
      "PM-JAY empanelled hospital software",
      "pre-auth document checklist",
      "National Health Claims Exchange",
    ],
  },
  hero: {
    eyebrow: "Solution · Ayushman Bharat",
    title: "PM-JAY cases with the documents ready before the claim is filed",
    lead: "For PM-JAY empanelled hospitals and nursing homes, Bitots keeps each case's beneficiary verification, package and clinical documents in one place — built from the same admission record and bill — and structures the claim data for NHCX.",
    facts: [
      { label: "Built for", value: "PM-JAY empanelled hospitals and nursing homes" },
      { label: "Covers", value: "Verification · pre-auth · package billing · documents" },
      { label: "Claims", value: "Data structured for NHCX" },
    ],
  },
  workflow: {
    eyebrow: "How it runs",
    title: "A PM-JAY case, from admission to claim",
    lead: "Every step is recorded on the case, so the billing desk, the doctors and the owner see the same status.",
    steps: [
      {
        icon: IdCard,
        title: "Beneficiary verification",
        body: "At admission, the beneficiary's verification details and status are recorded against the patient, so the case starts with eligibility on file.",
        detail: "Beneficiary ID · verification status",
      },
      {
        icon: ClipboardList,
        title: "Package and pre-authorisation",
        body: "The package for the case is selected and the pre-authorisation tracked: documents sent, current status and the approved amount.",
        detail: "Package · pre-auth status",
      },
      {
        icon: FileText,
        title: "Treatment and documentation",
        body: "Admission notes, vitals, lab reports and procedure details build up in the admission record during the stay, instead of being collected at the end.",
        detail: "Notes · vitals · lab reports",
      },
      {
        icon: Receipt,
        title: "Package billing",
        body: "The bill is raised against the package, with items outside the package kept separate, so the claim amount and the hospital's bill agree.",
        detail: "Package bill",
      },
      {
        icon: FileCheck2,
        title: "Discharge and claim file",
        body: "The discharge summary, final bill and the document checklist are gathered for the claim. Anything missing is visible before submission, not after a query.",
        detail: "Checklist · discharge summary",
      },
      {
        icon: ListChecks,
        title: "Tracking",
        body: "Pre-auth and claim status are kept on each case, so pending cases are visible to the billing desk and the owner.",
        detail: "Status by case",
      },
    ],
  },
  specs: {
    eyebrow: "Document checklist",
    title: "What each PM-JAY case collects, stage by stage",
    itemNoun: "checklist items",
    note: "Exact document requirements vary by package and by State Health Agency.",
    groups: [
      {
        title: "At admission",
        items: ["Beneficiary verification details", "Admission note with provisional diagnosis", "Patient and scheme card details"],
      },
      {
        title: "Pre-authorisation",
        items: ["Selected package", "Clinical notes and investigations supporting it", "Pre-auth status and approved amount"],
      },
      {
        title: "During the stay",
        items: ["Vitals chart", "Lab reports", "Procedure or surgery details"],
      },
      {
        title: "At discharge",
        items: ["Discharge summary", "Final package bill", "Items outside the package billed separately"],
      },
      {
        title: "Claim",
        items: ["Checklist with missing items highlighted", "Claim status on the case", "Data structured for NHCX"],
      },
      {
        title: "For the owner",
        items: ["PM-JAY cases by status", "Pending pre-auths and claims", "PM-JAY and other payers in the same reports"],
      },
    ],
  },
  readiness: {
    eyebrow: "NHCX readiness",
    title: "Claims, ABHA and the bill, kept in step",
    lead: "PM-JAY is moving to digital claims. Bitots keeps each case's data structured so it is ready to move with it.",
    aside: {
      label: "things kept in step on every PM-JAY case: claim data, ABHA links and the IPD bill",
      links: [{ href: BOOK_DEMO_HREF, label: "Walk through a PM-JAY case live" }],
    },
    rows: [
      {
        key: "NHCX",
        title: "National Health Claims Exchange",
        body: "The National Health Authority's exchange for sending pre-auth requests, claims and documents between hospitals and payers in a standard digital format.",
        inBitots: "Clinical and billing data for each case is kept structured so it can be shared through NHCX.",
      },
      {
        key: "ABHA",
        title: "ABHA-linked records",
        body: "When the patient has an ABHA, the case's records can also be linked to it, so the same documents serve the claim and the patient's health record.",
        inBitots: "ABHA is captured at registration and linked from the case record.",
      },
      {
        key: "BILL",
        title: "One bill behind the claim",
        body: "A claim prepared from a separate register drifts from what the hospital actually billed.",
        inBitots: "The claim is prepared from the IPD bill, so approved package amounts and the bill stay in step.",
      },
    ],
  },
  beforeAfter: {
    eyebrow: "What changes",
    title: "Fewer claim queries, faster turnaround",
    rows: [
      {
        before: "Claims come back with queries because a document was missing.",
        after: "Missing documents show on the case checklist before the claim is filed.",
      },
      {
        before: "The package bill is made separately from the hospital bill.",
        after: "The package bill is raised from the same admission record and bill.",
      },
      {
        before: "Pre-auth status is followed up on paper and phone calls.",
        after: "Pre-auth status and the approved amount are recorded on the case.",
      },
      {
        before: "Notes, vitals and reports are gathered from different files at discharge.",
        after: "They build up in one admission record during the stay.",
      },
    ],
  },
  faqTitle: "PM-JAY and NHCX: common questions",
  faqs: [
    {
      q: "Which hospitals is this for?",
      a: "Hospitals and nursing homes empanelled under Ayushman Bharat PM-JAY that want each case's verification, package billing and documents handled in the same system as the rest of the hospital.",
    },
    {
      q: "How does Bitots help reduce claim rejections and queries?",
      a: "Many claim queries come from missing or inconsistent documents. Bitots keeps each case's verification, pre-auth, clinical notes, lab reports and discharge summary together, and the checklist shows what is still missing before the claim is filed.",
    },
    {
      q: "What is NHCX, and is Bitots ready for it?",
      a: "NHCX, the National Health Claims Exchange, is the National Health Authority's platform for exchanging claims between hospitals and payers in a standard digital format. Bitots keeps each case's clinical and billing data structured so it can be prepared for NHCX.",
    },
    {
      q: "Can PM-JAY and other patients be billed in the same system?",
      a: "Yes. PM-JAY cases are billed against their package, while self-paying and other patients are billed on your standard tariffs — in the same billing system and the same reports.",
    },
    {
      q: "Do you train staff on the PM-JAY workflow?",
      a: "Yes. Handling PM-JAY cases is part of staff training during onboarding — at the hospital in Mumbai, Noida and Bihar, and remotely elsewhere in India.",
    },
  ],
  related: ["/solutions/abdm-integration", "/products/hims", "/products/lims", "/locations/bihar"],
  demo: {
    module: "Ayushman Bharat",
    title: "See a PM-JAY case run end to end",
    lead: "A 30-minute walkthrough on a call, or at your hospital in Mumbai, Noida or Bihar. No obligation.",
    agenda: [
      "Beneficiary verification recorded at admission",
      "Package selection and pre-auth tracking",
      "The case record filling up during the stay",
      "Package bill and document checklist at discharge",
      "How the claim data is prepared for NHCX",
    ],
  },
  schema: {
    name: "Ayushman Bharat PM-JAY and NHCX workflows in Bitots HIMS",
    serviceType: "PM-JAY package billing and claim documentation software",
    audience: "PM-JAY empanelled hospitals and nursing homes in India",
  },
};
