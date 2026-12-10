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
  title: 'Full-Stack Developer',
  email: 'icprosca@gmail.com',
  location: 'Philippines',
};

export const about = {
  intro:
    'A passionate developer exploring web and software projects. I enjoy building full-stack applications and continuously learning new technologies to improve my craft.',
  vision:
    'My goal is to transition fully into software development, focusing on creating efficient, scalable, and user-friendly applications. I want to contribute to impactful projects that solve real-world problems.',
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
