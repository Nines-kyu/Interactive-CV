export interface Certification {
  name: string;
  issuer: string;
  /** Optional. Hidden in the UI when empty. */
  date?: string;
}

export const certifications: Certification[] = [];
