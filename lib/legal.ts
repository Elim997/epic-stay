// Business details shown in the footer and the legal pages.
//
// Every bracketed value is a PLACEHOLDER. Replace each one with your real details
// before launch (a lawyer should confirm the entity name, address and governing law).
// Search the repo for "[" in this file, and for LEGAL. to find where they are used.
export const LEGAL = {
  brand: "EpicStay",
  entityName: "[LEGAL ENTITY NAME]",
  registrationNumber: "[COMPANY REGISTRATION NUMBER]",
  address: "[REGISTERED ADDRESS]",
  contactEmail: "[CONTACT EMAIL]",
  privacyEmail: "[PRIVACY / DATA REQUESTS EMAIL]",
  taxId: "[VAT / TAX ID, IF REGISTERED]",
  governingLaw: "[GOVERNING LAW AND COURTS, e.g. the laws of ... and the courts of ...]",
  lastUpdated: "December 4, 2026 (draft)",
  // While true, every legal page shows a banner saying it is an unreviewed draft.
  // Set to false only after a lawyer has reviewed and approved the texts.
  showDraftNotice: true,
} as const;
