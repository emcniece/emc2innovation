import { nanoid } from 'nanoid';

// HEAD DATA
export const headData = {
  title: 'Eric McNiece | DevOps Engineering', // e.g: 'Name | Developer'
  lang: 'en', // e.g: en, es, fr, jp
  description: 'Exploring IoT, DevOps and electronics', // e.g: Welcome to my website
};

// HERO DATA
export const heroData = {
  title: '',
  name: '',
  subtitle: '',
  cta: '',
};

// ABOUT DATA
export const aboutData = {
  img: 'portrait-bw.jpg',
  paragraphOne: '',
  paragraphTwo: '',
  paragraphThree: '',
  // resume: 'https://www.resumemaker.online/es.php', // if no resume, the button will not show up
};

// PROJECTS DATA
export const projectsData = [
  {
    id: nanoid(),
    img: 'minutes.jpg',
    title: 'minutes',
    info: 'Records public council meetings with no host needed: it finds meetings on municipal calendars, joins Zoom or YouTube streams, survives drops, and publishes one chaptered video with a searchable, speaker-labelled transcript the same night.',
    info2: 'TypeScript, Chromium, ffmpeg, WhisperX. Covers Langford, Colwood and Saanich councils.',
    url: 'https://minutes.opengovlangford.org',
    repo: 'https://github.com/LangfordOGSociety/minutes',
  },
  {
    id: nanoid(),
    img: 'android-trigger.jpg',
    title: 'Android Trigger',
    info: 'A native Android automation app that runs actions when OS events happen: for example, sending an HTTP request when an SMS matches a pattern. A free, open-source take on MacroDroid.',
    info2: 'Kotlin. Available on F-Droid and IzzyOnDroid.',
    url: 'https://github.com/emcniece/android-trigger',
    repo: '', // if no repo, the button will not show up
  },
  {
    id: nanoid(),
    img: 'ganttlet.jpg',
    title: 'Ganttlet',
    info: 'A free Gantt chart tool that runs entirely in the browser, no signup required. Drag-to-schedule, task dependencies, undo/redo, CSV and Google Sheets import, and PNG export.',
    info2: 'TypeScript, frappe-gantt. Optional accounts add cloud save and sharing.',
    url: 'https://ganttlet.emc2.build',
    repo: 'https://github.com/emcniece/ganttlet',
  },
  {
    id: nanoid(),
    img: 'marginalia.jpg',
    title: 'Marginalia',
    info: 'A Firefox extension that brings Claude into a docked sidebar: analyze a selection, a whole page, or a Reddit thread without leaving the tab, using custom analysis profiles.',
    info2: 'TypeScript, React, WebExtensions, Anthropic SDK',
    url: 'https://github.com/emcniece/Marginalia',
    repo: '',
  },
  {
    id: nanoid(),
    img: 's3-summary.jpg',
    title: 's3-summary',
    info: "A CLI for finding out where an AWS S3 bill is going. It tallies every bucket's sizes, storage classes and object ages, then recommends storage-class transitions based on AWS's cost breakpoints.",
    info2: 'Go, AWS SDK v2. Multi-arch Docker images on GHCR.',
    url: 'https://github.com/emcniece/s3-summary',
    repo: '',
  },
  {
    id: nanoid(),
    img: 'bchydro.jpg',
    title: 'BCHydro API',
    info: 'A Python library for pulling electricity usage and cost data from a BC Hydro account, with a companion Home Assistant sensor for energy dashboards.',
    info2: 'Python, asyncio. Published on PyPI.',
    url: 'https://pypi.org/project/bchydro/',
    repo: 'https://github.com/emcniece/bchydro',
  },
];

// CONTACT DATA
export const contactData = {
  cta: "I'm always open to project questions and collaboration.",
  btn: 'Drop me a line',
  email: 'hello@emc2innovation.com',
};

// FOOTER DATA
export const footerData = {
  networks: [
    // {
    //   id: nanoid(),
    //   name: 'twitter',
    //   url: '',
    // },
    {
      id: nanoid(),
      name: 'github',
      url: 'https://github.com/emcniece',
    },
    {
      id: nanoid(),
      name: 'soundcloud',
      url: 'https://soundcloud.com/e_mcn',
    },
    {
      id: nanoid(),
      name: 'linkedin',
      url: 'https://www.linkedin.com/in/eric-mcniece/',
    },
  ],
};

// Github start/fork buttons
export const githubButtons = {
  isEnabled: false, // set to false to disable the GitHub stars/fork buttons
};
