import { BedDouble, CalendarClock, ChartColumn, ShoppingCart, Truck, Undo2 } from "lucide-react";

export const pharmacyPage = {
  path: "/products/pharmacy",
  crumb: "Pharmacy",
  meta: {
    title: "Hospital & Retail Pharmacy Software with GST Billing | Bitots",
    description:
      "Bitots Pharmacy handles batch-wise stock, near-expiry and low-stock alerts, GST invoices with the CGST/SGST split, IPD ward indents posted to the patient's bill, and supplier purchase and return ledgers.",
    keywords: [
      "pharmacy management software",
      "hospital pharmacy software",
      "pharmacy GST billing software",
      "medical store billing software India",
      "near expiry alert pharmacy software",
      "batch tracking pharmacy software",
      "IPD indent software",
      "pharmacy stock management software",
    ],
  },
  hero: {
    eyebrow: "Product · Pharmacy",
    title: "Pharmacy software that tracks every batch from purchase to patient",
    lead: "Bitots Pharmacy runs the hospital pharmacy and the retail counter on batch-wise stock: GST invoices, near-expiry and low-stock alerts, ward indents for admitted patients posted straight to their IPD bill, and supplier purchase and return ledgers.",
    facts: [
      { label: "Built for", value: "Hospital pharmacies and retail counters" },
      { label: "Billing", value: "GST invoices with CGST / SGST split" },
      { label: "Connected to", value: "IPD bills · HIMS collection reports" },
    ],
  },
  workflow: {
    eyebrow: "How it runs",
    title: "Stock, sales and ward issues on one batch-wise ledger",
    lead: "Every movement of stock — purchase, sale, ward issue or return — is entered against a batch, so the stock ledger and the bills always agree.",
    steps: [
      {
        icon: Truck,
        title: "Purchase entry",
        body: "Enter supplier invoices with batch number, expiry date, MRP, purchase rate and GST, so stock is known batch by batch from the day it arrives.",
        detail: "Supplier invoice · batch · expiry",
      },
      {
        icon: ShoppingCart,
        title: "Counter sale",
        body: "Bill OPD and walk-in customers with batch selection. GST is applied per item and shown on the invoice as CGST and SGST.",
        detail: "GST invoice · 80mm / A5",
      },
      {
        icon: BedDouble,
        title: "Ward indent",
        body: "Nursing raises an indent for an admitted patient; the pharmacy issues against it, and the medicines post to that patient's IPD bill.",
        detail: "Indent · issue · IPD bill",
      },
      {
        icon: Undo2,
        title: "Returns",
        body: "Patient returns and supplier returns are entered against the original batch, keeping stock and the supplier ledger correct.",
        detail: "Patient and supplier returns",
      },
      {
        icon: CalendarClock,
        title: "Expiry and stock alerts",
        body: "Batches nearing expiry and items below their reorder level are listed before they turn into a write-off or a stock-out.",
        detail: "Near-expiry · low stock",
      },
      {
        icon: ChartColumn,
        title: "Ledgers and reports",
        body: "A stock ledger by item and batch, GST-wise sales and purchase summaries, and what each supplier is owed — ready for your accountant.",
        detail: "Stock ledger · supplier ledger",
      },
    ],
  },
  specs: {
    eyebrow: "What's included",
    title: "Pharmacy features, counter to store room",
    groups: [
      {
        title: "Stock",
        items: [
          "Batch and expiry on every item",
          "Stock ledger by item and batch",
          "Reorder levels with low-stock alerts",
          "Near-expiry list",
        ],
      },
      {
        title: "GST billing",
        items: [
          "GST applied per item",
          "CGST and SGST split on the invoice",
          "Batch selection at billing",
          "Invoices on 80mm thermal or A5",
        ],
      },
      {
        title: "IPD & wards",
        items: [
          "Ward indents raised by nursing",
          "Issue against the indent",
          "Issued items posted to the IPD bill",
          "Ward returns credited back",
        ],
      },
      {
        title: "Purchase",
        items: [
          "Supplier invoices with batch, expiry and rates",
          "Supplier returns against the batch",
          "Supplier ledger and balances",
        ],
      },
      {
        title: "Control",
        items: [
          "Discounts recorded with the user",
          "Role-based access for pharmacy staff",
          "Day-end collection by counter and user",
        ],
      },
      {
        title: "With Bitots HIMS",
        items: [
          "Same patient record (UHID)",
          "Pharmacy sales in hospital collection reports",
          "IPD issues on the final bill at discharge",
        ],
      },
    ],
  },
  beforeAfter: {
    eyebrow: "What changes",
    title: "Where pharmacy money leaks — and how it stops",
    rows: [
      {
        before: "Expired stock is found on the shelf after it can no longer be sold or returned.",
        after: "Near-expiry batches are listed early enough to sell first or return to the supplier.",
      },
      {
        before: "Medicines issued to wards are noted in a register and missed on the final bill.",
        after: "Every ward issue posts to the patient's IPD bill as it is made.",
      },
      {
        before: "GST is worked out by hand or in a separate accounting program.",
        after: "GST is applied per item and split into CGST and SGST on every invoice.",
      },
      {
        before: "Nobody knows what a supplier is owed until their statement arrives.",
        after: "Purchases and returns post to the supplier ledger as they are entered.",
      },
      {
        before: "A stock-out is noticed when a patient is already at the counter.",
        after: "Items below their reorder level appear on the low-stock list.",
      },
    ],
  },
  faqs: [
    {
      q: "Does Bitots Pharmacy produce GST invoices?",
      a: "Yes. GST is applied per item at its rate, and invoices show the taxable value with the CGST and SGST split. Invoices print on 80mm thermal or A5.",
    },
    {
      q: "How do near-expiry alerts work?",
      a: "Every batch is stored with its expiry date. The near-expiry list shows the batches that are close to expiring, so they can be sold first or returned to the supplier in time.",
    },
    {
      q: "Can ward indents post to the patient's IPD bill?",
      a: "Yes. Nursing raises an indent for an admitted patient, the pharmacy issues against it, and the issued items are added to that patient's IPD bill. Returns from the ward are credited back.",
    },
    {
      q: "Can we use it for a retail counter as well as the hospital pharmacy?",
      a: "Yes. The pharmacy module works for a hospital pharmacy, a retail counter, or both, with batch-wise stock and GST billing in each case.",
    },
    {
      q: "Does the pharmacy work with Bitots HIMS?",
      a: "Yes. It shares the same patient record (UHID) and billing ledger as Bitots HIMS, so ward issues reach the IPD bill and pharmacy sales appear in the hospital's collection reports.",
    },
  ],
  related: ["/products/hims", "/products/lims", "/solutions/ayushman-bharat", "/solutions/abdm-integration"],
  demo: {
    module: "Pharmacy",
    title: "See Bitots Pharmacy with your item list",
    lead: "A 30-minute walkthrough on a call, or at your hospital in Mumbai, Noida or Bihar. No obligation.",
    agenda: [
      "Purchase entry with batch, expiry and GST",
      "Counter billing with the CGST / SGST split",
      "A ward indent posted to an IPD bill",
      "Near-expiry and low-stock lists",
      "Stock and supplier ledgers for your accountant",
    ],
  },
  schema: {
    name: "Bitots Pharmacy",
    subCategory: "Pharmacy Management System",
    features: [
      "Batch and expiry tracking",
      "Near-expiry and low-stock alerts",
      "GST invoices with CGST/SGST split",
      "IPD ward indents posted to the patient bill",
      "Supplier purchase and return ledgers",
      "Stock ledger by item and batch",
    ],
  },
};
