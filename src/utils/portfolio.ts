import {
  DEFAULT_PORTFOLIO,
  type ContactInquiry,
  type PortfolioData,
  type ProjectCategory,
  type ProjectItem,
} from '../data/defaultPortfolio';

export interface ContactFormInput {
  name: string;
  email: string;
  projectType: string;
  message: string;
}

export interface ValidationErrors {
  [field: string]: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function filterProjects(
  projects: ProjectItem[],
  category: ProjectCategory
): ProjectItem[] {
  if (category === 'All Projects') {
    return projects;
  }
  return projects.filter((project) => project.category === category);
}

export function validateContactForm(input: ContactFormInput): ValidationErrors {
  const errors: ValidationErrors = {};

  if (!input.name.trim() || input.name.trim().length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }

  if (!input.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(input.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!input.message.trim() || input.message.trim().length < 10) {
    errors.message = 'Please share a brief note (at least 10 characters).';
  }

  return errors;
}

export function validateProfileFields(profile: {
  name: string;
  email: string;
  headline: string;
}): ValidationErrors {
  const errors: ValidationErrors = {};

  if (!profile.name.trim()) {
    errors.name = 'Display name is required.';
  }

  if (!profile.headline.trim()) {
    errors.headline = 'Hero headline is required.';
  }

  if (!profile.email.trim() || !EMAIL_PATTERN.test(profile.email.trim())) {
    errors.email = 'Enter a valid contact email.';
  }

  return errors;
}

export function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function generateSafeUrl(url: string): string {
  const trimmed = url.trim();
  if (!trimmed) return '#';
  if (trimmed.startsWith('https://') || trimmed.startsWith('http://') || trimmed.startsWith('#')) {
    return escapeHtml(trimmed);
  }
  return '#';
}

export function generatePortfolioHtml(data: PortfolioData): string {
  const { profile, metrics, projects, experience, skillGroups } = data;
  const currentYear = new Date().getFullYear();

  const metricsHtml = metrics
    .map(
      (metric) => `        <div class="metric-item">
          <strong class="metric-value">${escapeHtml(metric.value)}</strong>
          <span class="metric-label">${escapeHtml(metric.label)}</span>
        </div>`
    )
    .join('\n');

  const projectsHtml = projects
    .map(
      (project) => `        <article class="project-card" data-category="${escapeHtml(project.category)}">
          <div class="project-media">
            <span class="project-fallback">${escapeHtml(project.title)}</span>
          </div>
          <div class="project-body">
            <p class="meta-line">${escapeHtml(project.category)} &middot; ${escapeHtml(project.year)} &middot; ${escapeHtml(project.stack)}</p>
            <h3>${escapeHtml(project.title)}</h3>
            <p>${escapeHtml(project.summary)}</p>
            <a class="text-link" href="${generateSafeUrl(project.liveUrl)}" target="_blank" rel="noreferrer">View project</a>
          </div>
        </article>`
    )
    .join('\n');

  const skillGroupsHtml = skillGroups
    .map(
      (group) => `        <div class="skill-group">
          <h3>${escapeHtml(group.title)}</h3>
          <p class="muted">${escapeHtml(group.description)}</p>
          <ul>
${group.items.map((item) => `            <li>${escapeHtml(item)}</li>`).join('\n')}
          </ul>
        </div>`
    )
    .join('\n');

  const experienceHtml = experience
    .map(
      (item) => `        <div class="timeline-row">
          <span class="timeline-period">${escapeHtml(item.period)}</span>
          <div>
            <h3>${escapeHtml(item.role)}</h3>
            <p class="muted">${escapeHtml(item.company)}</p>
            <p>${escapeHtml(item.summary)}</p>
          </div>
        </div>`
    )
    .join('\n');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(profile.name)} — ${escapeHtml(profile.role)}</title>
  <meta name="description" content="${escapeHtml(profile.bio)}" />
  <link rel="stylesheet" href="styles.css" />
</head>
<body>
  <header class="site-header">
    <div class="container nav-inner">
      <a class="brand" href="#top">${escapeHtml(profile.name)}</a>
      <nav aria-label="Primary">
        <a href="#work">Work</a>
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#contact">Contact</a>
      </nav>
      <a class="btn-primary" href="#contact">Get in Touch</a>
    </div>
  </header>

  <main id="top">
    <section class="hero container">
      <div class="hero-stage">
        <span class="hero-backdrop-name" aria-hidden="true">${escapeHtml(profile.name.toUpperCase())}</span>
        <div class="hero-copy">
          <p class="meta-line">${escapeHtml(profile.role)} &middot; ${escapeHtml(profile.location)}</p>
          <h1>${escapeHtml(profile.headline)}</h1>
          <p class="lead">${escapeHtml(profile.bio)}</p>
          <div class="hero-actions">
            <a class="btn-primary" href="#work">View Selected Work</a>
            <a class="text-link" href="#contact">Send a Message</a>
          </div>
        </div>
      </div>
      <div class="metrics-strip">
${metricsHtml}
      </div>
    </section>

    <section id="work" class="section container">
      <div class="section-head">
        <h2>Selected Work</h2>
        <div class="filter-bar" role="tablist" aria-label="Filter projects by category">
          <button type="button" class="filter-btn is-active" data-filter="All Projects">All Projects</button>
          <button type="button" class="filter-btn" data-filter="Web Apps">Web Apps</button>
          <button type="button" class="filter-btn" data-filter="Landing Pages">Landing Pages</button>
          <button type="button" class="filter-btn" data-filter="UI Systems">UI Systems</button>
          <button type="button" class="filter-btn" data-filter="Experiments">Experiments</button>
        </div>
      </div>
      <div class="projects-grid">
${projectsHtml}
      </div>
    </section>

    <section id="about" class="section container">
      <h2>About &amp; Experience</h2>
      <p class="lead">${escapeHtml(profile.aboutLead)}</p>
      <p class="about-detail">${escapeHtml(profile.aboutDetail)}</p>
      <div class="timeline">
${experienceHtml}
      </div>
    </section>

    <section id="skills" class="section container">
      <h2>Core Capabilities</h2>
      <div class="skills-grid">
${skillGroupsHtml}
      </div>
    </section>

    <section id="contact" class="section container contact-layout">
      <div>
        <h2>Let's work together</h2>
        <p class="lead">${escapeHtml(profile.availability)}.</p>
        <p><a class="text-link" href="mailto:${escapeHtml(profile.email)}">${escapeHtml(profile.email)}</a></p>
      </div>
      <form id="contact-form" class="contact-form" novalidate>
        <label>
          Name
          <input type="text" name="name" required placeholder="Your name" />
        </label>
        <label>
          Email
          <input type="email" name="email" required placeholder="you@example.com" />
        </label>
        <label>
          Message
          <textarea name="message" rows="4" required placeholder="Tell me about your project"></textarea>
        </label>
        <button type="submit" class="btn-primary">Send Message</button>
        <p id="form-status" class="form-status" aria-live="polite"></p>
      </form>
    </section>
  </main>

  <footer class="site-footer">
    <div class="container footer-inner">
      <span>&copy; ${currentYear} ${escapeHtml(profile.name)}</span>
      <a href="#top">Back to top</a>
    </div>
  </footer>

  <script src="script.js"></script>
</body>
</html>
`;
}

export function generatePortfolioCss(): string {
  return `:root {
  --bg: #0b0a10;
  --surface: #13121a;
  --surface-muted: #1b1926;
  --ink: #f5f4f9;
  --ink-secondary: #b8b4c6;
  --ink-muted: #948fa5;
  --border: #262433;
  --accent: #7c6cf6;
  --accent-hover: #6a5ae6;
  --radius: 14px;
}

* {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
  font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  background: var(--bg);
  color: var(--ink);
  line-height: 1.6;
  color-scheme: dark;
}

body {
  margin: 0;
}

.container {
  max-width: 1160px;
  margin: 0 auto;
  padding: 0 24px;
}

.site-header {
  position: sticky;
  top: 0;
  z-index: 20;
  background: rgba(11, 10, 16, 0.88);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid var(--border);
}

.nav-inner {
  height: 72px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
}

.brand {
  font-weight: 700;
  color: var(--ink);
  text-decoration: none;
  white-space: nowrap;
}

nav {
  display: flex;
  gap: 24px;
}

nav a {
  color: var(--ink-secondary);
  text-decoration: none;
  font-size: 0.95rem;
}

nav a:hover {
  color: var(--ink);
}

.btn-primary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 10px 18px;
  border-radius: 10px;
  border: 0;
  background: var(--accent);
  color: #ffffff;
  font-weight: 500;
  font-size: 0.92rem;
  text-decoration: none;
  cursor: pointer;
}

.btn-primary:hover {
  background: var(--accent-hover);
}

.text-link {
  color: var(--accent);
  font-weight: 500;
  text-decoration: underline;
  text-underline-offset: 4px;
}

.hero {
  padding: 72px 24px 64px;
}

.hero-stage {
  position: relative;
  overflow: hidden;
  padding: 72px 0 32px;
}

.hero-backdrop-name {
  display: block;
  font-size: clamp(4.2rem, 16vw, 13rem);
  font-weight: 800;
  line-height: 0.9;
  letter-spacing: -0.04em;
  color: rgba(245, 244, 249, 0.14);
  margin-bottom: -0.18em;
  user-select: none;
}

.hero h1 {
  font-size: clamp(2.3rem, 4.5vw, 3.8rem);
  line-height: 1.08;
  letter-spacing: -0.03em;
  max-width: 18ch;
  margin: 12px 0 20px;
}

.lead {
  max-width: 60ch;
  color: var(--ink-secondary);
  font-size: 1.1rem;
}

.meta-line {
  font-size: 0.85rem;
  color: var(--ink-muted);
  margin: 0;
}

.hero-actions {
  display: flex;
  align-items: center;
  gap: 20px;
  margin-top: 28px;
}

.metrics-strip {
  margin-top: 56px;
  padding-top: 28px;
  border-top: 1px solid var(--border);
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 24px;
}

.metric-value {
  display: block;
  font-size: 1.9rem;
  font-variant-numeric: tabular-nums;
}

.metric-label {
  color: var(--ink-muted);
  font-size: 0.9rem;
}

.section {
  padding: 72px 24px;
  border-top: 1px solid var(--border);
}

.section-head {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: flex-end;
  gap: 20px;
  margin-bottom: 32px;
}

.filter-bar {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  padding: 4px;
  background: var(--surface-muted);
  border: 1px solid var(--border);
  border-radius: 10px;
}

.filter-btn {
  border: 0;
  background: transparent;
  padding: 8px 12px;
  border-radius: 8px;
  color: var(--ink-secondary);
  cursor: pointer;
  font-size: 0.88rem;
}

.filter-btn.is-active {
  background: var(--surface);
  color: var(--ink);
  font-weight: 500;
}

.projects-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 28px;
}

.project-card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.project-card[hidden] {
  display: none;
}

.project-media {
  aspect-ratio: 4 / 3;
  background: linear-gradient(135deg, #1b1926, #282342);
  display: grid;
  place-items: center;
  padding: 24px;
}

.project-fallback {
  font-weight: 600;
  color: var(--ink);
  text-align: center;
}

.project-body {
  padding: 20px;
}

.project-body h3 {
  margin: 8px 0;
}

.skills-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 28px;
  margin-top: 28px;
}

.skill-group {
  padding-top: 20px;
  border-top: 1px solid var(--border);
}

.skill-group ul {
  padding-left: 18px;
  color: var(--ink-secondary);
}

.timeline {
  margin-top: 32px;
}

.timeline-row {
  display: grid;
  grid-template-columns: 160px 1fr;
  gap: 24px;
  padding: 20px 0;
  border-top: 1px solid var(--border);
}

.timeline-period,
.muted {
  color: var(--ink-muted);
}

.contact-layout {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 48px;
}

.contact-form {
  display: grid;
  gap: 16px;
}

.contact-form label {
  display: grid;
  gap: 6px;
  font-size: 0.92rem;
  font-weight: 500;
}

.contact-form input,
.contact-form textarea {
  width: 100%;
  padding: 12px 14px;
  border-radius: 10px;
  border: 1px solid var(--border);
  background: var(--surface);
  color: var(--ink);
  font: inherit;
}

.form-status {
  margin: 0;
  font-size: 0.9rem;
  color: var(--ink-secondary);
}

.site-footer {
  border-top: 1px solid var(--border);
  padding: 28px 0;
  color: var(--ink-muted);
  font-size: 0.9rem;
}

.footer-inner {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

@media (max-width: 720px) {
  nav {
    display: none;
  }

  .timeline-row {
    grid-template-columns: 1fr;
    gap: 8px;
  }
}
`;
}

export function generatePortfolioJs(): string {
  return `document.addEventListener('DOMContentLoaded', () => {
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const selected = button.dataset.filter || 'All Projects';

      filterButtons.forEach((btn) => btn.classList.remove('is-active'));
      button.classList.add('is-active');

      projectCards.forEach((card) => {
        const matches =
          selected === 'All Projects' || card.dataset.category === selected;
        card.hidden = !matches;
      });
    });
  });

  const form = document.getElementById('contact-form');
  const status = document.getElementById('form-status');

  if (form && status) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const formData = new FormData(form);
      const name = String(formData.get('name') || '').trim();
      const email = String(formData.get('email') || '').trim();
      const message = String(formData.get('message') || '').trim();

      if (name.length < 2 || !email.includes('@') || message.length < 10) {
        status.textContent = 'Please fill in your name, a valid email, and a short message.';
        return;
      }

      status.textContent = \`Thanks, \${name}! Your message is ready to send.\`;
      form.reset();
    });
  }
});
`;
}

export function normalizePortfolioData(raw: unknown): PortfolioData {
  if (!raw || typeof raw !== 'object') {
    return DEFAULT_PORTFOLIO;
  }

  const candidate = raw as Partial<PortfolioData>;
  const profile =
    candidate.profile && typeof candidate.profile === 'object'
      ? {
          ...DEFAULT_PORTFOLIO.profile,
          ...candidate.profile,
        }
      : DEFAULT_PORTFOLIO.profile;

  const projects =
    Array.isArray(candidate.projects)
      ? candidate.projects.filter(
          (item): item is ProjectItem =>
            Boolean(item && typeof item.id === 'string' && typeof item.title === 'string')
        )
      : DEFAULT_PORTFOLIO.projects;

  return {
    profile,
    metrics:
      Array.isArray(candidate.metrics) && candidate.metrics.length > 0
        ? candidate.metrics
        : DEFAULT_PORTFOLIO.metrics,
    projects,
    experience:
      Array.isArray(candidate.experience) && candidate.experience.length > 0
        ? candidate.experience
        : DEFAULT_PORTFOLIO.experience,
    skillGroups:
      Array.isArray(candidate.skillGroups) && candidate.skillGroups.length > 0
        ? candidate.skillGroups
        : DEFAULT_PORTFOLIO.skillGroups,
    testimonial:
      candidate.testimonial && typeof candidate.testimonial === 'object'
        ? { ...DEFAULT_PORTFOLIO.testimonial, ...candidate.testimonial }
        : DEFAULT_PORTFOLIO.testimonial,
  };
}

export function normalizeInquiries(raw: unknown): ContactInquiry[] {
  if (!Array.isArray(raw)) {
    return [];
  }

  return raw.filter(
    (item): item is ContactInquiry =>
      Boolean(
        item &&
          typeof item.id === 'string' &&
          typeof item.name === 'string' &&
          typeof item.email === 'string' &&
          typeof item.message === 'string'
      )
  );
}
