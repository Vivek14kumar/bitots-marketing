import { Barcode, Microscope, Receipt, Send, TestTubes, TriangleAlert } from "lucide-react";

export const limsPage = {
  path: "/products/lims",
  crumb: "LIMS",
  meta: {
    title: "Pathology Lab Software (LIMS) with Barcoding & WhatsApp Reports | Bitots",
    description:
      "Bitots LIMS manages sample collection and barcoding, department-wise processing, pathologist approval, abnormal-value flags, and branded PDF and WhatsApp reports — billed through the same patient record as the hospital.",
    keywords: [
      "LIMS software India",
      "pathology lab software",
      "diagnostic lab management software",
      "lab report WhatsApp software",
      "sample barcode software",
      "pathology report software",
      "lab billing software",
      "hospital lab software",
    ],
  },
  hero: {
    eyebrow: "Product · LIMS",
    title: "Pathology lab software from sample collection to approved report",
    lead: "Bitots LIMS tracks every sample with a barcode, routes tests to the right department, holds results until a pathologist approves them, and delivers the report as a branded PDF or on WhatsApp. In a hospital, orders and billing come straight from Bitots HIMS.",
    facts: [
      { label: "Built for", value: "Hospital labs, pathology and diagnostic centres" },
      { label: "Reports", value: "Branded PDF · WhatsApp · A4 / A5 print" },
      { label: "Connected to", value: "HIMS billing · OPD and IPD orders" },
    ],
  },
  workflow: {
    eyebrow: "How it runs",
    title: "One sample, followed from the counter to the patient's phone",
    lead: "Each step is recorded against the sample's barcode, so the lab always knows where a test is and who handled it.",
    steps: [
      {
        icon: Receipt,
        title: "Order and bill",
        body: "Tests are ordered at the lab counter, or by a doctor for an OPD or admitted patient. The order and the charge are created together, so every test processed is on a bill.",
        detail: "Walk-in · OPD · IPD orders",
      },
      {
        icon: Barcode,
        title: "Collection and barcoding",
        body: "Each sample gets a barcode label at collection, tied to the patient, the tests and the container. The collection time and the staff member are recorded.",
        detail: "Barcode label · collection time",
      },
      {
        icon: TestTubes,
        title: "Department-wise processing",
        body: "Samples reach the worklist of the department that runs them — for example haematology, biochemistry or microbiology — where technicians enter results test by test.",
        detail: "Department worklists",
      },
      {
        icon: TriangleAlert,
        title: "Abnormal-value flags",
        body: "Results outside the reference range are flagged, so out-of-range values stand out to the technician and the pathologist before the report is approved.",
        detail: "Reference ranges · flags",
      },
      {
        icon: Microscope,
        title: "Pathologist approval",
        body: "A pathologist reviews and approves each report. Nothing reaches the patient before approval, and the approval is recorded with the name and time.",
        detail: "Review · approval",
      },
      {
        icon: Send,
        title: "Report delivery",
        body: "Approved reports go out as branded PDFs on WhatsApp, print at the counter on A4 or A5, and appear in the doctor's view of the patient's record.",
        detail: "PDF · WhatsApp · print",
      },
    ],
  },
  specs: {
    eyebrow: "What's included",
    title: "Everything a lab runs on, in one system",
    groups: [
      {
        title: "Sample handling",
        items: [
          "Barcode labels at collection",
          "Sample status from collection to report",
          "Collection time and staff recorded",
        ],
      },
      {
        title: "Tests & departments",
        items: [
          "Test and panel masters with reference ranges",
          "Department-wise worklists",
          "Test rates for billing",
        ],
      },
      {
        title: "Results & approval",
        items: [
          "Out-of-range results flagged",
          "Pathologist approval before release",
          "Approval recorded with name and time",
        ],
      },
      {
        title: "Reports",
        items: [
          "Branded PDF with your lab's header",
          "Delivery on WhatsApp",
          "A4 and A5 printing",
          "Report history for each patient",
        ],
      },
      {
        title: "Billing & HIMS",
        items: [
          "Test bills on the patient's UHID",
          "Orders from OPD and IPD",
          "Lab charges on the running IPD bill",
          "Daily collection reports",
        ],
      },
      {
        title: "Standalone labs",
        items: [
          "Own registration and billing counter",
          "Walk-in and referred patients",
          "Same reports and WhatsApp delivery",
        ],
      },
    ],
  },
  beforeAfter: {
    eyebrow: "What changes",
    title: "What a lab stops doing by hand",
    rows: [
      {
        before: "Samples are labelled by hand and get mixed up between collection and processing.",
        after: "A barcode ties each sample to the patient and the tests from the moment it is collected.",
      },
      {
        before: "Tests are run before a bill is made, and some charges are never collected.",
        after: "The order creates the charge, so every test the lab processes is on a bill.",
      },
      {
        before: "Results are typed again into a word processor to make the report.",
        after: "Results entered once become a branded PDF report.",
      },
      {
        before: "Patients call or come back to ask whether the report is ready.",
        after: "The report reaches the patient's WhatsApp once the pathologist approves it.",
      },
      {
        before: "Out-of-range values are easy to miss in a long report.",
        after: "Results outside the reference range are flagged before approval.",
      },
    ],
  },
  faqs: [
    {
      q: "Can Bitots LIMS run as a standalone lab system?",
      a: "Yes. Standalone pathology and diagnostic labs use Bitots LIMS with its own patient registration and billing. In a hospital, it works on the same patient record and bill as Bitots HIMS.",
    },
    {
      q: "How are reports sent to patients?",
      a: "Once a pathologist approves a report, it can be sent as a PDF on WhatsApp, printed at the counter on A4 or A5, or both. The PDF carries your lab's header and details.",
    },
    {
      q: "Does Bitots LIMS support barcode labels?",
      a: "Yes. Samples are labelled with barcodes at collection, linking each container to the patient and the tests ordered. You need a barcode label printer at the collection counter.",
    },
    {
      q: "Can a report be released without pathologist approval?",
      a: "No. Results stay in review until a pathologist approves them, and the approval is recorded with the name and the time.",
    },
    {
      q: "Do lab charges reach the IPD bill?",
      a: "Yes. Tests ordered for an admitted patient post to their running IPD bill, so the lab charge is part of the final settlement at discharge.",
    },
  ],
  related: ["/products/hims", "/products/ris", "/products/pharmacy", "/solutions/abdm-integration", "/solutions/ayushman-bharat"],
  demo: {
    module: "LIMS",
    title: "See Bitots LIMS with your test list",
    lead: "A 30-minute walkthrough on a call, or at your lab in Mumbai, Noida or Bihar. No obligation.",
    agenda: [
      "Your tests, panels and reference ranges set up",
      "Collection with barcode labels and the department worklists",
      "Result entry, abnormal flags and pathologist approval",
      "Your report format as a PDF and on WhatsApp",
      "Lab billing, standalone or with Bitots HIMS",
    ],
  },
  schema: {
    name: "Bitots LIMS",
    subCategory: "Laboratory Information Management System",
    features: [
      "Sample collection with barcode labels",
      "Department-wise test processing",
      "Pathologist approval workflow",
      "Abnormal value flagging against reference ranges",
      "Branded PDF and WhatsApp report delivery",
      "Billing linked to Bitots HIMS",
    ],
  },
};
