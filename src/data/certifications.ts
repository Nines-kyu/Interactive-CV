export interface Certification {
  name: string;
  issuer: string;
  /** Optional. Hidden in the UI when empty. */
  date?: string;
}

export const certifications: Certification[] = [
  { name: 'NetSuite Certified SuiteFoundation Associate', issuer: 'Oracle NetSuite', date: 'Nov 2026' },
  { name: 'NetSuite Certified AI Foundations Associate', issuer: 'Oracle NetSuite', date: 'Dec 2025' },
];
