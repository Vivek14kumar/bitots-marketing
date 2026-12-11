import { CalendarClock, FileCheck2, ListChecks, MonitorSmartphone, ScanLine, Timer } from "lucide-react";

export const risPage = {
  path: "/products/ris",
  crumb: "RIS",
  meta: {
    title: "Radiology Information System (RIS) for Hospitals & Imaging Centres | Bitots",
    description:
      "Bitots RIS runs radiology from request to signed report: modality worklists and scheduling for X-ray, USG, CT and MRI, structured report templates, radiologist sign-off, scan-to-report TAT tracking, and branded reports on WhatsApp with a QR link — billed through Bitots HIMS.",
    keywords: [
      "radiology information system",
      "RIS software India",
      "radiology software for hospitals",
      "imaging centre software",
      "diagnostic centre software X-ray CT MRI",
      "radiology reporting software",
      "modality worklist software",
      "PACS RIS integration",
      "radiology report WhatsApp",
      "ultrasound reporting software",
    ],
  },
  hero: {
    eyebrow: "Product · RIS",
    title: "Radiology software from the scan request to the signed report",
    lead: "Bitots RIS gives your imaging department one worklist for X-ray, USG, CT and MRI, report templates your radiologists can finish in minutes, a recorded sign-off on every report, and delivery on WhatsApp with a QR link. Orders and charges come from the same patient record and bill as Bitots HIMS.",
    facts: [
      { label: "Built for", value: "Hospital radiology, imaging and diagnostic centres" },
      { label: "Modalities", value: "X-Ray · USG · CT · MRI" },
      { label: "Connected to", value: "HIMS billing · LIMS · OPD and IPD orders" },
    ],
  },
  workflow: {
    eyebrow: "How it runs",
    title: "One study, tracked from the request slip to the patient's phone",
    lead: "Every study carries the patient's UHID and an accession number from the moment it is ordered, so the front desk, the technician and the radiologist are always looking at the same case.",
    steps: [
      {
        icon: CalendarClock,
        title: "Order, bill and schedule",
        body: "The study is booked at the radiology counter, or ordered by a doctor for an OPD or admitted patient. The charge is created with the order, and the slot is placed on the right machine's schedule.",
        detail: "Walk-in · OPD · IPD · slot booking",
      },
      {
        icon: ListChecks,
        title: "Modality worklist",
        body: "Technicians see the day's list for their own room — X-ray, USG, CT or MRI — with the patient, the study and any preparation notes, and mark each study as arrived, scanning and completed.",
        detail: "Per-modality worklists",
      },
      {
        icon: ScanLine,
        title: "PACS-ready study matching",
        body: "The UHID and accession number travel with the study, so the images in your PACS and the report in Bitots belong to the same patient and visit. Bitots works alongside the PACS and viewer you already use.",
        detail: "UHID · accession number · PACS",
      },
      {
        icon: FileCheck2,
        title: "Structured report and sign-off",
        body: "Radiologists report from templates for each study type — findings and impression — edit what they need, and sign. Nothing reaches the patient until it is signed, and the sign-off is recorded with name and time.",
        detail: "Templates · radiologist sign-off",
      },
      {
        icon: Timer,
        title: "Scan-to-report TAT",
        body: "The time from scan to signed report is tracked for every study, so pending reports are visible by modality and by radiologist before patients start calling the front desk.",
        detail: "TAT by modality and radiologist",
      },
      {
        icon: MonitorSmartphone,
        title: "Report delivery",
        body: "Signed reports go out as branded PDFs on WhatsApp and print on A4 or A5 with a QR code that opens the digital copy, so patients don't have to carry paper between doctors. The report also appears in the doctor's view of the patient's record.",
        detail: "PDF · WhatsApp · QR · print",
      },
    ],
  },
  specs: {
    eyebrow: "What's included",
    title: "What a radiology department runs on",
    groups: [
      {
        title: "Worklists & scheduling",
        items: ["Slot booking per machine", "Separate worklists for X-ray, USG, CT and MRI", "Arrived, scanning and completed status"],
      },
      {
        title: "Studies & modalities",
        items: [
          "Study master with rates and preparation notes",
          "Accession number on every study",
          "Works alongside your existing PACS",
        ],
      },
      {
        title: "Reporting",
        items: [
          "Report templates for each study type",
          "Findings and impression sections",
          "Previous reports of the same patient to hand",
        ],
      },
      {
        title: "Sign-off & audit",
        items: [
          "Radiologist sign-off before release",
          "Sign-off recorded with name and time",
          "Amendments kept with their history",
        ],
      },
      {
        title: "Delivery",
        items: [
          "Branded PDF with your centre's header",
          "Delivery on WhatsApp",
          "QR code on printed reports",
          "A4 and A5 printing",
        ],
      },
      {
        title: "Billing, HIMS & LIMS",
        items: [
          "Study charges on the patient's UHID",
          "Imaging charges on the running IPD bill",
          "Lab and imaging reports on one patient record",
          "Daily collection reports by modality",
        ],
      },
    ],
  },
  beforeAfter: {
    eyebrow: "What changes",
    title: "What an imaging department stops doing by hand",
    rows: [
      {
        before: "Request slips pile up at the counter and studies are scanned before anyone makes a bill.",
        after: "The order creates the charge, and the study appears on the right machine's worklist.",
      },
      {
        before: "Technicians retype patient names at every machine, and spellings stop matching the images.",
        after: "The UHID and accession number follow the study, so images and report stay matched to one patient.",
      },
      {
        before: "Radiologists type each report from scratch in a word processor.",
        after: "Templates for each study type leave only the findings and the impression to write.",
      },
      {
        before: "Nobody knows which reports are late until patients start calling.",
        after: "Scan-to-report time is tracked for every study, and pending reports are listed by modality.",
      },
      {
        before: "Patients carry films and paper reports from one doctor to the next.",
        after: "The signed report reaches the patient's WhatsApp, and a QR on the print opens the digital copy.",
      },
    ],
  },
  faqs: [
    {
      q: "Does Bitots RIS replace our PACS?",
      a: "No. Bitots RIS handles orders, worklists, reporting, sign-off, delivery and billing, and works alongside the PACS and image viewer you already use. Each study carries the patient's UHID and an accession number so images and reports stay matched.",
    },
    {
      q: "Which modalities does Bitots RIS cover?",
      a: "X-ray, ultrasound (USG), CT and MRI each get their own worklist and report templates. Other study types can be added to the study master during setup.",
    },
    {
      q: "Can an imaging centre use Bitots RIS on its own?",
      a: "Yes. Standalone imaging and diagnostic centres use Bitots RIS with its own registration and billing counter. In a hospital, it shares the patient record and the bill with Bitots HIMS and LIMS.",
    },
    {
      q: "How do patients receive their reports?",
      a: "Once a radiologist signs a report, it can be sent as a branded PDF on WhatsApp and printed on A4 or A5 with a QR code that opens the digital copy. The report also appears in the doctor's view of the patient.",
    },
    {
      q: "Do imaging charges reach the IPD bill?",
      a: "Yes. Studies ordered for an admitted patient post to their running IPD bill, so the scan is part of the final settlement at discharge — the same way lab tests and medicines are.",
    },
  ],
  related: ["/products/hims", "/products/lims", "/products/pharmacy", "/solutions/abdm-integration"],
  demo: {
    module: "RIS",
    title: "See Bitots RIS with your study list",
    lead: "A 30-minute walkthrough on a call, or at your hospital or imaging centre in Mumbai, Noida or Bihar. No obligation.",
    agenda: [
      "Your modalities, study list and rates set up",
      "Booking, the per-machine worklists and study status",
      "Report templates and radiologist sign-off",
      "Your report format as a PDF, on WhatsApp and with a QR code",
      "Imaging billing, standalone or with Bitots HIMS and LIMS",
    ],
  },
  schema: {
    name: "Bitots RIS",
    subCategory: "Radiology Information System",
    features: [
      "Modality worklists and scheduling for X-ray, USG, CT and MRI",
      "Accession numbers for PACS study matching",
      "Structured report templates",
      "Radiologist sign-off with audit trail",
      "Scan-to-report turnaround time tracking",
      "Branded PDF and WhatsApp report delivery with QR code",
      "Billing linked to Bitots HIMS and LIMS",
    ],
  },
};
