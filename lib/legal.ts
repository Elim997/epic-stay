// Shared text for the footer and the legal pages.
//
// EpicStay is a demo project, not a real business, so there is no legal entity,
// address or tax ID. If it ever becomes a real service, add those details here and
// have a lawyer review the legal pages (see docs/LAUNCH_COMPLIANCE_CHECKLIST.md).
export const LEGAL = {
  brand: "EpicStay",
  lastUpdated: "December 4, 2026",
  // Who to contact: there is no support inbox for a demo.
  contact: "the developer of this demo site",
  // Shown at the top of every legal page.
  demoNotice:
    "EpicStay is a demonstration project, not a real business. No real bookings are taken and payments run in Stripe’s test mode. These pages show the standards a real hotel-booking site would follow.",
} as const;
