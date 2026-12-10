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
    role: 'Technical Consultant II',
    company: 'CloudTech',
    start: 'Nov 2026',
    end: 'Present',
    location: 'Hybrid · Makati',
    highlights: [
      'Techno-functional NetSuite consultant, covering both scripting and functional work',
      'SuiteScript 2.1 development: User Event, Client, Map/Reduce, Suitelet and Scheduled scripts',
      'Advanced PDF/HTML templates with FreeMarker',
      'SDF and SuiteCloud CLI',
      'Functional work such as data imports (CSV Import)',
    ],
  },
  {
    role: 'Technical Consultant',
    company: 'CloudTech',
    start: 'Nov 2025',
    end: 'Nov 2026',
    highlights: [
      'SuiteScript 2.1 development: User Event, Client, Map/Reduce, Suitelet and Scheduled scripts',
      'Advanced PDF/HTML templates with FreeMarker',
      'SDF and SuiteCloud CLI',
    ],
  },
  {
    role: 'IT Staff',
    company: 'Mendoza Tugano & Co., CPAs',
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
