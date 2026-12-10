export type SkillGroups = Record<string, string[]>;

export const toolsAndTechnologies: SkillGroups = {
  'Frontend Development': ['React (TypeScript)', 'Angular', 'Tailwind CSS', 'HTML5 & CSS3'],
  'Backend Development': ['Python (Flask, FastAPI)', 'Ruby on Rails', 'Node.js (basic)'],
  Databases: ['PostgreSQL', 'Informix', 'SQLite', 'MSSQL', 'MySQL', 'Firebase'],
  'Programming Languages': ['Python', 'C++', 'Java', 'C#', 'JavaScript / TypeScript'],
  'Desktop & Packaging': ['PySide6', 'asyncio', 'Nuitka', 'Inno Setup'],
  'Browser Extensions': ['Manifest V3', 'Native messaging'],
  'Version Control': ['Git', 'GitHub'],
  'Other Skills': ['Agile Project Management', 'Rapid Application Development (RAD)', 'Technical Troubleshooting'],
};

export const netSuiteSkills: SkillGroups = {
  SuiteScript: [
    'SuiteScript 2.1',
    'User Event (UE)',
    'Client Script (CS)',
    'Map/Reduce (MR)',
    'Suitelet (SL)',
    'Scheduled Script (SS)',
  ],
  Customization: ['SuiteBuilder', 'Custom Records, Fields & Forms'],
  Templating: ['Advanced PDF/HTML Templates (FreeMarker)'],
  Tooling: ['SDF / SuiteCloud CLI'],
  Integrations: ['N/llm Module'],
  Functional: ['Data imports (CSV Import)'],
};
