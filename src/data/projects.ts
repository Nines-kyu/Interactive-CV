import interactiveCV from '../assets/interactiveCV.png';
import ninesRecords from '../assets/ninesRecords.png';
import nivoraMain from '../assets/projects/nivora-main.webp';
import type { IconType } from 'react-icons';
import { FaKey, FaCloudDownloadAlt, FaFileArchive, FaPuzzlePiece, FaSyncAlt } from 'react-icons/fa';

export interface ProjectFeature {
  label: string;
  description: string;
  Icon: IconType;
}

export interface Project {
  title: string;
  description: string;
  /** Optional screenshot. A placeholder icon shows when empty. */
  image?: string;
  /** Alt text for the screenshot. Defaults to "<title> screenshot". */
  imageAlt?: string;
  /** Intrinsic size of the screenshot, so the browser can reserve space for it. */
  imageWidth?: number;
  imageHeight?: number;
  liveUrl?: string;
  githubUrl?: string;
  /** Public releases / download page. Rendered as "Download / Releases", never as source code. */
  releasesUrl?: string;
  tags?: string[];
  /** Featured projects span the full grid width at the top of the page. */
  featured?: boolean;
  features?: ProjectFeature[];
}

export const projects: Project[] = [
  {
    title: 'Nivora',
    description: 'A Windows download manager with browser integration.',
    releasesUrl: 'https://github.com/Nines-kyu/nivora-releases',
    image: nivoraMain,
    imageAlt: 'Nivora main window showing the download list',
    imageWidth: 1180,
    imageHeight: 400,
    featured: true,
    tags: ['Python 3.13', 'PySide6', 'asyncio', 'httpx', 'SQLite', 'Nuitka', 'Inno Setup'],
    features: [
      {
        label: 'Saved site logins',
        description: "Save a site's login once and Nivora uses it for that site's links. Logins are stored encrypted on the PC.",
        Icon: FaKey,
      },
      {
        label: 'Cloud share links',
        description: 'Paste a public Google Drive, Dropbox, OneDrive, MediaFire, Pixeldrain or MEGA link and it downloads like any other file.',
        Icon: FaCloudDownloadAlt,
      },
      {
        label: 'Auto-extract',
        description: 'Finished packages are extracted automatically: ZIP, 7z, RAR and multi-part archives.',
        Icon: FaFileArchive,
      },
      {
        label: 'Browser integration',
        description: 'Nivora Connect, a Manifest V3 extension for Chrome, Edge and Firefox (as a signed add-on), sends browser downloads to Nivora through native messaging.',
        Icon: FaPuzzlePiece,
      },
      {
        label: 'Signed auto-updates',
        description: 'The installed app updates from a signed feed. Nivora checks the signature and the SHA-256 before installing, and asks first.',
        Icon: FaSyncAlt,
      },
    ],
  },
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
