import interactiveCV from '../assets/interactiveCV.png';
import ninesRecords from '../assets/ninesRecords.png';

export interface Project {
  title: string;
  description: string;
  /** Optional screenshot. A placeholder icon shows when empty. */
  image?: string;
  liveUrl?: string;
  githubUrl?: string;
  tags?: string[];
}

export const projects: Project[] = [
  {
    title: 'Interactive CV',
    description:
      "A personal portfolio site — the one you're looking at right now — built with React, TypeScript, and Tailwind CSS.",
    liveUrl: 'https://navi-interactivecv.netlify.app/',
    githubUrl: 'https://github.com/Nines-kyu/Interactive-CV',
    image: interactiveCV,
    tags: ['React', 'TypeScript', 'Tailwind'],
  },
  {
    title: 'Nines九 Portfolio',
    description:
      'Another personal portfolio site, with home page content (intro copy, stack icons, social links) served from Firebase Firestore so it can be updated without a redeploy. Features an animated hero with an interactive turntable.',
    githubUrl: 'https://github.com/Nines-kyu/Nines-Portfolio',
    tags: ['React', 'TypeScript', 'Vite', 'Tailwind', 'Firebase'],
  },
  {
    title: 'Nines九 Network',
    description:
      'A personal, self-hosted local AI assistant running on repurposed home-server hardware — Django + Channels on the backend, React/TypeScript on the frontend, with Ollama serving the model.',
    githubUrl: 'https://github.com/Nines-kyu/Nines-network',
    tags: ['Django', 'React', 'TypeScript', 'Ollama', 'WebSockets'],
  },
  {
    title: 'Nines九 Records',
    description:
      'A virtual record player / turntable UI that plays full songs through Spotify Premium — client-side only (PKCE auth), using the Spotify Web Playback SDK and Web API.',
    liveUrl: 'https://nines-records.netlify.app/',
    githubUrl: 'https://github.com/Nines-kyu/Nines-records',
    image: ninesRecords,
    tags: ['React', 'TypeScript', 'Vite', 'Tailwind', 'Framer Motion', 'Zustand'],
  },
];
