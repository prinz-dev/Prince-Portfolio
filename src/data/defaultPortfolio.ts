export type ProjectCategory =
  | 'All Projects'
  | 'Web Apps'
  | 'Landing Pages'
  | 'UI Systems'
  | 'Experiments';

export type ProjectCategoryValue = Exclude<ProjectCategory, 'All Projects'>;

export interface ProjectItem {
  id: string;
  title: string;
  category: ProjectCategoryValue;
  year: string;
  stack: string;
  summary: string;
  challenge: string;
  approach: string;
  outcome: string;
  liveUrl: string;
  repoUrl: string;
  imageUrl?: string;
  imageAlt: string;
  client: string;
  role: string;
  featured?: boolean;
}

export interface ExperienceItem {
  id: string;
  period: string;
  role: string;
  company: string;
  summary: string;
}

export interface SkillGroup {
  title: string;
  description: string;
  items: string[];
}

export interface PortfolioProfile {
  name: string;
  role: string;
  location: string;
  availability: string;
  headline: string;
  bio: string;
  aboutLead: string;
  aboutDetail: string;
  email: string;
  githubUrl: string;
  linkedinUrl: string;
  heroImageUrl: string;
  heroHoverImageUrl?: string;
}

export interface PortfolioMetric {
  value: string;
  label: string;
}

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  company: string;
}

export interface PortfolioData {
  profile: PortfolioProfile;
  metrics: PortfolioMetric[];
  projects: ProjectItem[];
  experience: ExperienceItem[];
  skillGroups: SkillGroup[];
  testimonial: Testimonial;
}

export interface ContactInquiry {
  id: string;
  name: string;
  email: string;
  projectType: string;
  message: string;
  submittedAt: string;
}

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All Projects',
  'Web Apps',
  'Landing Pages',
  'UI Systems',
  'Experiments',
];

export const DEFAULT_PORTFOLIO: PortfolioData = {
  profile: {
    name: 'Prince',
    role: 'Web Developer & Designer',
    location: 'Front-End · HTML, CSS & JS',
    availability: 'Open for freelance & collaborations',
    headline: 'Crafting sharp, dark-first websites with HTML, CSS & JS.',
    bio: 'I design and build fast, responsive web interfaces focused on clean semantic markup, resilient layouts, and crisp interactive JavaScript.',
    aboutLead: 'Good front-end engineering feels calm, sharp, and effortless on every screen.',
    aboutDetail:
      'Over the past four years I have built portfolio sites, editorial landing pages, and lightweight interactive tools rooted in web standards. My work prioritizes clean typography, smooth interactions, keyboard accessibility, and maintainable CSS that stays easy to update long after launch.',
    email: 'princehermione.personal@gmail.com',
    githubUrl: 'https://github.com/',
    linkedinUrl: 'https://linkedin.com/',
    heroImageUrl: '/src/assets/images/prince_real_cutout.png',
    heroHoverImageUrl: '/src/assets/images/prince_obsidian_cutout.png',
  },
  metrics: [
    { value: '4+ yrs', label: 'Building for the web' },
    { value: '24', label: 'Shipped client & personal sites' },
    { value: '99', label: 'Avg. Lighthouse performance' },
    { value: '100%', label: 'Mobile-first responsive builds' },
  ],
  projects: [
    {
      id: 'studio-nord-archive',
      title: 'Studio Nord Archive',
      category: 'Landing Pages',
      year: '2026',
      stack: 'HTML5 · CSS Grid · Vanilla JS',
      summary:
        'Editorial architecture monograph showcasing coastal residences with fluid typography, instant gallery filtering, and keyboard-navigable lightbox views.',
      challenge:
        'The studio needed a quiet digital archive that loaded high-resolution photography quickly on mobile connections without heavy page builders.',
      approach:
        'Built with semantic HTML landmarks, responsive CSS Grid templates, native lazy loading, and a 4KB vanilla JavaScript lightbox supporting Escape and arrow keys.',
      outcome:
        'Cut initial page weight by 68% compared to the previous CMS theme and achieved a 100 accessibility score in Lighthouse.',
      liveUrl: 'https://studionord.example.com',
      repoUrl: 'https://github.com/alexrivera-dev/studio-nord-archive',
      imageUrl: '/src/assets/images/project_nordic_archive_1798186642713.jpg',
      imageAlt: 'Studio Nord minimalist architecture website displayed on a silver laptop resting on concrete',
      client: 'Studio Nord Architects',
      role: 'Design & Front-End Development',
      featured: true,
    },
    {
      id: 'pedal-and-path',
      title: 'Pedal & Path Journal',
      category: 'Landing Pages',
      year: '2026',
      stack: 'HTML5 · Modern CSS · JS Modules',
      summary:
        'Editorial cycling publication and gear lookbook featuring balanced photo grids, accessible article cards, and instant category switching.',
      challenge:
        'Readers wanted a fast magazine-style reading experience that looked equally intentional on wide desktop monitors and phones on the road.',
      approach:
        'Combined fluid clamp() typography with CSS custom properties for spacing and color rhythm, keeping all interactions progressive and dependency-free.',
      outcome:
        'Increased average article session duration by 42% within two months of launching the redesigned front end.',
      liveUrl: 'https://pedalandpath.example.com',
      repoUrl: 'https://github.com/alexrivera-dev/pedal-and-path',
      imageUrl: '/src/assets/images/project_veloce_studio_1798186641867.jpg',
      imageAlt: 'Pedal & Path cycling editorial website on a studio desktop monitor',
      client: 'Pedal & Path Collective',
      role: 'Front-End Engineering',
    },
    {
      id: 'aura-weather-atlas',
      title: 'Aura Weather Atlas',
      category: 'Web Apps',
      year: '2025',
      stack: 'JavaScript · Fetch API · SVG Charts',
      summary:
        'Calm forecast viewer presenting hourly temperature curves, local sky conditions, and five-day summaries with crisp responsive SVG visualizations.',
      challenge:
        'Most weather dashboards overwhelm users with noisy ads and cluttered gauges when all they need is an immediate, readable outlook.',
      approach:
        'Engineered a lightweight state store in vanilla ES modules, custom accessible SVG line charts, and localStorage caching for pinned cities.',
      outcome:
        'Delivers sub-second cached loads and handles keyboard navigation across all saved locations cleanly.',
      liveUrl: 'https://auraweather.example.com',
      repoUrl: 'https://github.com/alexrivera-dev/aura-weather-atlas',
      imageUrl: '/src/assets/images/project_weather_atlas_1798186642105.jpg',
      imageAlt: 'Aura Weather Atlas web app interface shown on a tablet resting on travertine stone',
      client: 'Personal Project',
      role: 'UI Design & JavaScript',
    },
    {
      id: 'zenith-ledger-ui',
      title: 'Zenith Budget & Tasks',
      category: 'Web Apps',
      year: '2025',
      stack: 'HTML · CSS Flexbox · JavaScript',
      summary:
        'Lightweight personal budgeting and daily task organizer built around tabular numerals, client-side validation, and persistent browser storage.',
      challenge:
        'Needed a distraction-free workspace for tracking monthly essentials like rent, groceries, and savings without forcing account creation.',
      approach:
        'Designed a calm light-surface dashboard with strict form validation, accessible task checkboxes, and clean local JSON export/import helpers.',
      outcome:
        'Maintains full offline usability in under 30KB of gzipped JavaScript and CSS combined.',
      liveUrl: 'https://zenithledger.example.com',
      repoUrl: 'https://github.com/alexrivera-dev/zenith-ledger',
      imageUrl: '/src/assets/images/project_ledger_ui_1798186642614.jpg',
      imageAlt: 'Zenith personal budgeting and task dashboard open on a minimalist laptop',
      client: 'Personal Project',
      role: 'Full Front-End Build',
    },
    {
      id: 'forma-grid-system',
      title: 'Forma CSS Grid Kit',
      category: 'UI Systems',
      year: '2025',
      stack: 'CSS Custom Properties · HTML Docs',
      summary:
        'Modular typographic scale, hairline card system, and accessible form pattern library inspired by classic Swiss grid publications.',
      challenge:
        'Teams kept re-writing inconsistent button padding, spacing scales, and heading hierarchies across marketing microsites.',
      approach:
        'Documented a compact set of semantic CSS tokens, responsive container queries, and copy-pasteable HTML snippets with WCAG AA contrast checks.',
      outcome:
        'Adopted across six client launches, cutting front-end layout setup time from two days to two hours.',
      liveUrl: 'https://formagrid.example.com',
      repoUrl: 'https://github.com/alexrivera-dev/forma-css-kit',
      imageUrl: '/src/assets/images/project_forma_system_1798186642071.jpg',
      imageAlt: 'Swiss-inspired typographic grid specimen sheets and cobalt color swatch flat-lay',
      client: 'Open Source',
      role: 'System Author',
    },
    {
      id: 'css-motion-specimen',
      title: 'Motion & Layout Lab',
      category: 'Experiments',
      year: '2026',
      stack: 'Pure CSS · Keyframes · Reduce Motion',
      summary:
        'Interactive notebook of compositor-friendly CSS transitions, fluid clamp() type scales, and zero-JS responsive layout patterns.',
      challenge:
        'Exploring how far native CSS transforms, scroll-snap galleries, and prefers-reduced-motion media queries can go before reaching for heavy animation libraries.',
      approach:
        'Curated twelve self-contained micro-demos showing side-by-side layout behaviors with clean semantic markup and strict 60fps compositor rendering.',
      outcome:
        'Featured in front-end weekly newsletters and bookmarked by designers learning foundational CSS.',
      liveUrl: 'https://motionlab.example.com',
      repoUrl: 'https://github.com/alexrivera-dev/css-motion-lab',
      imageAlt: 'Interactive geometric CSS grid and typography motion specimen card',
      client: 'Open Study',
      role: 'Author & Designer',
    },
  ],
  experience: [
    {
      id: 'exp-1',
      period: '2024 — Present',
      role: 'Independent Front-End Developer',
      company: 'Self-Employed',
      summary:
        'Designing and shipping custom portfolio sites, editorial landing pages, and lightweight interactive web tools using semantic HTML, CSS, and modern JavaScript.',
    },
    {
      id: 'exp-2',
      period: '2022 — 2024',
      role: 'Junior Web Developer',
      company: 'Northlight Digital Studio',
      summary:
        'Translated Figma layouts into accessible, responsive front-end templates, maintained a shared CSS token library, and improved Core Web Vitals across client launches.',
    },
    {
      id: 'exp-3',
      period: '2021 — 2022',
      role: 'Web Design Intern',
      company: 'Cascadia Print & Web',
      summary:
        'Supported HTML email builds, static site updates, and cross-browser QA testing while developing strong foundations in responsive layout grids.',
    },
  ],
  skillGroups: [
    {
      title: '01. Semantic HTML & Access',
      description: 'Clean document structure that works for screen readers, keyboards, and search engines.',
      items: [
        'HTML5 landmarks & outline hierarchy',
        'Accessible forms, labels & validation',
        'ARIA patterns for modals & tabs',
        'SEO metadata & OpenGraph tags',
      ],
    },
    {
      title: '02. Modern CSS & Layouts',
      description: 'Fluid, resilient visual systems authored without fragile positioning hacks.',
      items: [
        'CSS Grid & Flexbox architecture',
        'Custom properties & design tokens',
        'Fluid clamp() typographic scales',
        'Compositor motion & reduced-motion',
      ],
    },
    {
      title: '03. JavaScript & Delivery',
      description: 'Fast, maintainable interactivity powered by native browser APIs.',
      items: [
        'Vanilla ES6+ modules & DOM events',
        'Client-side filtering & state persistence',
        'Fetch API & async error states',
        'Performance audits & clean Git workflows',
      ],
    },
  ],
  testimonial: {
    quote:
      'Prince turned our messy image archive into a remarkably fast, sharp website that actually lets the work speak for itself. Every detail—from mobile spacing to keyboard navigation—was thought through before we asked.',
    author: 'Clara Halvorsen',
    role: 'Principal Architect',
    company: 'Studio Nord Architects',
  },
};
