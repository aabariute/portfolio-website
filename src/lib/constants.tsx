import type React from 'react';
import { FaNodeJs, FaReact } from 'react-icons/fa';
import {
  RiNextjsFill,
  RiSupabaseFill,
  RiTailwindCssFill,
} from 'react-icons/ri';
import {
  SiExpress,
  SiJavascript,
  SiMongodb,
  SiTypescript,
} from 'react-icons/si';

const navLinks = [
  {
    href: '/',
    label: 'Home',
  },
  {
    href: '/about',
    label: 'About',
  },
  {
    href: '/projects',
    label: 'Projects',
  },
  {
    href: '/resume',
    label: 'Resume',
  },
];

const technologiesMap: Map<string, React.ReactNode> = new Map();

technologiesMap.set(
  'Tailwind CSS',
  <RiTailwindCssFill className="text-sky-400" />
);
technologiesMap.set('Javascript', <SiJavascript className="text-yellow-300" />);
technologiesMap.set('React', <FaReact className="text-cyan-300" />);
technologiesMap.set('Next.js', <RiNextjsFill className="text-white" />);
technologiesMap.set('Typescript', <SiTypescript className="text-sky-700" />);
technologiesMap.set('NodeJS', <FaNodeJs className="text-emerald-600" />);
technologiesMap.set('ExpressJS', <SiExpress className="text-zinc-300" />);
technologiesMap.set('MongoDB', <SiMongodb className="text-green-400" />);
technologiesMap.set(
  'Supabase',
  <RiSupabaseFill className="text-emerald-400" />
);

export { navLinks, technologiesMap };
