import type { IconType } from 'react-icons';
import { FaReact, FaNodeJs, FaPython, FaJava, FaGithub, FaLinkedin, FaDatabase } from 'react-icons/fa';
import {
  SiTypescript,
  SiTailwindcss,
  SiFlask,
  SiPostgresql,
  SiMysql,
  SiFirebase,
  SiRubyonrails,
  SiSharp,
  SiAngular,
  SiJavascript,
} from 'react-icons/si';

export interface SocialLink {
  label: string;
  href: string;
  Icon: IconType;
  hoverClass: string;
}

export interface TechStackItem {
  label: string;
  Icon: IconType;
  colorClass: string;
}

export interface Education {
  degree: string;
  graduated: string;
  details: string[];
}

export const profile = {
  name: 'Navi Rosca',
  nickname: 'Navi',
  title: 'Technical Consultant II · NetSuite',
  email: 'icprosca@gmail.com',
  location: 'Philippines',
};

export const home = {
  summary:
    'I work at CloudTech as a techno-functional NetSuite consultant: I write SuiteScript and handle functional work such as data imports. In my own time I build personal projects.',
};

export const about = {
  intro:
    "I'm a Technical Consultant II at CloudTech, working as a techno-functional NetSuite consultant. I write SuiteScript and also handle functional work such as data imports. Outside work, I build personal projects, from web apps to a Windows download manager.",
  vision:
    'I want to keep growing on both sides of NetSuite, the technical and the functional, and keep building personal projects that teach me new tools.',
  coreValues: ['Continuous Learning', 'Building Efficient Solutions', 'Team Collaboration', 'User-Centered Design'],
  hobbies: [
    'Learn new concepts and reinvent my approach to development',
    'Reading about tech trends and software engineering',
    'Writing small projects to test new tools',
    'Listening to music while coding',
    'Restoring and repairing vintage gaming consoles',
    'Diagnosing and fixing issues in phones, laptops, and PCs',
  ],
};

export const education: Education = {
  degree: 'B.S. in Information Technology',
  graduated: 'May 2024',
  details: [
    'I completed a four-year degree program with a focus on software development and IT systems.',
    'Focused on full-stack development including frontend and backend technologies.',
    'Gained hands-on experience in Agile development, system design, and project-based implementation.',
    'Coursework included Web Technologies, Desktop Application Development, and Database Management.',
  ],
};

export const socialLinks: SocialLink[] = [
  { label: 'GitHub', href: 'https://github.com/Nines-kyu', Icon: FaGithub, hoverClass: 'hover:text-gray-400' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/navi-rosca/', Icon: FaLinkedin, hoverClass: 'hover:text-blue-600' },
];

export const techStack: TechStackItem[] = [
  { label: 'React', Icon: FaReact, colorClass: 'text-blue-500' },
  { label: 'Angular', Icon: SiAngular, colorClass: 'text-red-600' },
  { label: 'TypeScript', Icon: SiTypescript, colorClass: 'text-blue-600' },
  { label: 'JavaScript', Icon: SiJavascript, colorClass: 'text-yellow-400' },
  { label: 'Tailwind CSS', Icon: SiTailwindcss, colorClass: 'text-cyan-500' },
  { label: 'Node.js', Icon: FaNodeJs, colorClass: 'text-green-600' },
  { label: 'Python', Icon: FaPython, colorClass: 'text-yellow-500' },
  { label: 'Flask', Icon: SiFlask, colorClass: 'text-gray-400' },
  { label: 'Java', Icon: FaJava, colorClass: 'text-red-500' },
  { label: 'C#', Icon: SiSharp, colorClass: 'text-purple-600' },
  { label: 'Ruby on Rails', Icon: SiRubyonrails, colorClass: 'text-red-700' },
  { label: 'PostgreSQL', Icon: SiPostgresql, colorClass: 'text-blue-500' },
  { label: 'MySQL', Icon: SiMysql, colorClass: 'text-blue-400' },
  { label: 'Firebase', Icon: SiFirebase, colorClass: 'text-yellow-500' },
  { label: 'MS SQL Server', Icon: FaDatabase, colorClass: 'text-red-500' },
];
