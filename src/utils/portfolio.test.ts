import test from 'node:test';
import assert from 'node:assert/strict';
import { DEFAULT_PORTFOLIO } from '../data/defaultPortfolio';
import {
  escapeHtml,
  filterProjects,
  generatePortfolioCss,
  generatePortfolioHtml,
  generatePortfolioJs,
  normalizePortfolioData,
  validateContactForm,
  validateProfileFields,
} from './portfolio';

test('filterProjects returns all items for All Projects and filters accurately', () => {
  const all = filterProjects(DEFAULT_PORTFOLIO.projects, 'All Projects');
  assert.equal(all.length, DEFAULT_PORTFOLIO.projects.length);

  const webApps = filterProjects(DEFAULT_PORTFOLIO.projects, 'Web Apps');
  assert.equal(webApps.length, 2);
  assert.ok(webApps.every((item) => item.category === 'Web Apps'));

  const landing = filterProjects(DEFAULT_PORTFOLIO.projects, 'Landing Pages');
  assert.equal(landing.length, 2);
  assert.ok(landing.every((item) => item.category === 'Landing Pages'));
});

test('validateContactForm catches empty and invalid values and accepts valid submissions', () => {
  const emptyErrors = validateContactForm({
    name: '',
    email: 'not-an-email',
    projectType: 'Website Build',
    message: 'Short',
  });

  assert.ok(emptyErrors.name);
  assert.ok(emptyErrors.email);
  assert.ok(emptyErrors.message);

  const validErrors = validateContactForm({
    name: 'Maya Chen',
    email: 'maya@studio.com',
    projectType: 'Landing Page',
    message: 'We would love to collaborate on a new portfolio website.',
  });

  assert.equal(Object.keys(validErrors).length, 0);
});

test('validateProfileFields requires non-empty name, headline, and valid email', () => {
  const bad = validateProfileFields({ name: ' ', email: 'invalid', headline: '' });
  assert.ok(bad.name);
  assert.ok(bad.email);
  assert.ok(bad.headline);

  const good = validateProfileFields({
    name: 'Maya Chen',
    email: 'maya@chen.dev',
    headline: 'Building crisp interfaces.',
  });
  assert.equal(Object.keys(good).length, 0);
});

test('escapeHtml neutralizes HTML injection characters', () => {
  const unsafe = '<script>alert("x")</script> & \'test\'';
  assert.equal(
    escapeHtml(unsafe),
    '&lt;script&gt;alert(&quot;x&quot;)&lt;/script&gt; &amp; &#39;test&#39;'
  );
});

test('generatePortfolioHtml injects customized profile safely and links css/js', () => {
  const custom = {
    ...DEFAULT_PORTFOLIO,
    profile: {
      ...DEFAULT_PORTFOLIO.profile,
      name: 'Maya <Chen>',
      headline: 'Accessible websites & systems',
    },
  };

  const html = generatePortfolioHtml(custom);
  assert.ok(html.includes('Maya &lt;Chen&gt;'));
  assert.ok(!html.includes('Maya <Chen>'));
  assert.ok(html.includes('href="styles.css"'));
  assert.ok(html.includes('src="script.js"'));
  assert.ok(html.includes('Studio Nord Archive'));

  const css = generatePortfolioCss();
  assert.ok(css.includes(':root'));
  assert.ok(css.includes('--accent: #7c6cf6;'));

  const js = generatePortfolioJs();
  assert.ok(js.includes('DOMContentLoaded'));
  assert.ok(js.includes('filter-btn'));
});

test('normalizePortfolioData preserves valid overrides and falls back on corrupted input', () => {
  const fallback = normalizePortfolioData(null);
  assert.equal(fallback.profile.name, DEFAULT_PORTFOLIO.profile.name);

  const merged = normalizePortfolioData({
    profile: { name: 'Jordan Lee' },
  });
  assert.equal(merged.profile.name, 'Jordan Lee');
  assert.equal(merged.profile.email, DEFAULT_PORTFOLIO.profile.email);
  assert.equal(merged.projects.length, DEFAULT_PORTFOLIO.projects.length);
});
