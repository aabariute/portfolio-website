export interface Project {
  name: string;
  summary: string;
  description: string;
  features: string[];
  technologies: string[];
  githubLink: string;
  demoLink: string;
  backgroundPicture: string;
  desktopPicture: string;
  mobilePicture: string;
}

export const projects: Array<Project> = [
  {
    name: 'Pingguin',
    summary: 'Full-stack chat application',
    description:
      'Pingguin is a full-stack real-time chat application featuring secure authentication, image messaging, and responsive design. It delivers a seamless user experience with customizable themes, online presence indicators, and account management features.',
    githubLink: 'https://github.com/aabariute/pingguin',
    demoLink: 'https://pingguin.onrender.com/',
    features: [
      'Real-time messaging (Socket.IO)',
      'Image sharing with Cloudinary delivery',
      'Responsive UI (mobile-first, light/dark themes; DaisyUI)',
      'User discovery & presence: search and online-only filter',
      'Conversation list with last message preview',
      'Profile management: avatar upload & preview',
    ],
    technologies: [
      'React',
      'Tailwind CSS',
      'Typescript',
      'MongoDB',
      'ExpressJS',
      'NodeJS',
    ],
    backgroundPicture: 'pingguin-bg.PNG',
    desktopPicture: 'pingguin-desktop.png',
    mobilePicture: 'pingguin-mobile.png',
  },
  {
    name: 'Game Station',
    summary: 'Full-stack eCommerce platform',
    description:
      'Game Station is a full-stack eCommerce platform for video games, featuring secure payments with Stripe, user authentication, and an admin dashboard for managing products, orders, and users.',
    githubLink: 'https://github.com/aabariute/game-station',
    demoLink: 'https://game-station-kohl.vercel.app/',
    features: [
      'Authentication via NextAuth.js',
      'Admin dashboard with statistics & charts',
      'Order, product, and user management',
      'User profile and order history',
      'Secure payments with Stripe API',
      'Interactive multi-step checkout',
    ],
    technologies: ['React', 'Tailwind CSS', 'Next.js', 'Supabase'],
    backgroundPicture: 'game-station-bg.PNG',
    desktopPicture: 'game-station-desktop.png',
    mobilePicture: 'game-station-mobile.png',
  },
];
