export interface Experience {
  role: string;
  company: string;
  start: string;
  end: string;
  /** Optional work arrangement / location, e.g. "Hybrid · Makati". */
  location?: string;
  highlights: string[];
}

// Most recent first. Read by both the sidebar and the About page.
export const experience: Experience[] = [
  {
    role: 'Technical Consultant',
    company: 'CloudTech ERP',
    start: 'Nov 2025',
    end: 'Present',
    highlights: [],
  },
  {
    role: 'IT Staff',
    company: 'Mendoza Tugano & Co, CPAS.',
    start: 'June 2024',
    end: 'Aug 2025',
    highlights: [
      'Assisted in managing and maintaining internal IT infrastructure and software systems',
      'Contributed to internal tech documentation and process optimization',
      'Provided technical support and implemented improvements to system workflows',
      'Lead Developer of in-house Analytical tool using Angular and Core Web API with MSSQL',
    ],
  },
];
