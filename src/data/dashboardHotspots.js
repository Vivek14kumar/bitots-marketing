/**
 * Four markers over the real admin dashboard screenshot (public/screenshots/dashboard.jpg, 1919 × 890).
 * Positions are percentages of that image, so they only line up at its natural aspect ratio — the hero
 * shows the image uncropped from `sm` up, which is where the markers render. Phones get the numbered list in Hero.jsx instead.
 */
export const DASHBOARD_HOTSPOTS = [
  {
    id: "menu",
    x: 12.5,
    y: 33.4,
    title: "Every department, one menu",
    body: "Registration, IPD, billing, OPD slips and MIS reports sit in one sidebar, and each user sees only what their role allows.",
  },
  {
    id: "dues",
    x: 72.5,
    y: 27,
    title: "Dues not yet collected",
    body: "Pending payments and the count of unpaid bills sit beside what was collected, so dues are followed up the same day.",
  },
  {
    id: "range",
    x: 88,
    y: 11,
    title: "Any date range",
    body: "Pick a day, a week or a quarter. Every figure and chart on the dashboard follows the range you choose.",
  },
  {
    id: "trend",
    x: 78,
    y: 66,
    title: "Day-wise revenue trend",
    body: "Collections by day show slow days and spikes at a glance, without waiting for the accounts desk.",
  },
];
