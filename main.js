// =============================================================================
// Personal Portfolio — main.js
// Vanilla JavaScript: data constants, utilities, and section initialisers
// Loaded with `defer` in index.html — executes after DOM is ready.
// =============================================================================

// ---------------------------------------------------------------------------
// Data Constants
// ---------------------------------------------------------------------------

/**
 * SKILLS_DATA — skill categories rendered by renderSkills().
 * Each category: { label: string (≤50 chars), skills: SkillEntry[] }
 * Each SkillEntry: { name: string (≤60 chars), indicator: { type, value } }
 * Categories with empty skills arrays are filtered before rendering (Req 4.3).
 */
const SKILLS_DATA = [
  // TODO: Add skill categories, e.g.:
  // {
  //   label: "Frontend",
  //   skills: [
  //     { name: "HTML5", indicator: { type: "badge", value: "HTML5" } },
  //   ]
  // }
];

/**
 * PROJECTS_DATA — project cards rendered by renderProjects().
 * Each project: { title (≤80 chars), description (≤60 words), tags (1–8),
 *                 thumbnail, liveUrl?, repoUrl? }
 * Must contain between 3 and 12 items (Req 5.1).
 */
const PROJECTS_DATA = [
  // TODO: Add project objects, e.g.:
  // {
  //   title: "My Project",
  //   description: "A short description of what this project does.",
  //   tags: ["HTML", "CSS", "JavaScript"],
  //   thumbnail: "assets/images/projects/my-project.webp",
  //   liveUrl: "https://example.com",
  //   repoUrl: "https://github.com/username/my-project",
  // }
];

/**
 * Formspree endpoint for the contact form (Req 6.4).
 * Replace {YOUR_FORM_ID} with the ID from your Formspree dashboard.
 */
const FORMSPREE_ENDPOINT = 'https://formspree.io/f/{YOUR_FORM_ID}';

// ---------------------------------------------------------------------------
// Shared Utilities
// ---------------------------------------------------------------------------

/**
 * Smooth-scrolls to the element matching `selector`.
 * Respects the user's `prefers-reduced-motion` setting (Req 8).
 *
 * @param {string} selector — CSS selector for the target element (e.g. '#projects')
 */
function smoothScrollTo(selector) {
  // TODO: implement smooth scroll
  // const el = document.querySelector(selector);
  // if (!el) return;
  // const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
  console.log('TODO: smoothScrollTo', selector);
}

/**
 * Attaches an onerror handler that swaps a broken image src with a fallback.
 * Also ensures a non-empty alt text is present on failure (Req 2.6, 5.4).
 *
 * @param {HTMLImageElement} imgEl     — the <img> element to guard
 * @param {string}           fallbackSrc — path to the fallback image
 */
function initImageFallback(imgEl, fallbackSrc) {
  // TODO: implement image fallback
  // imgEl.addEventListener('error', () => {
  //   imgEl.src = fallbackSrc;
  //   imgEl.alt = imgEl.alt || 'Image unavailable';
  // });
  console.log('TODO: initImageFallback', imgEl, fallbackSrc);
}

// ---------------------------------------------------------------------------
// Validation Utilities (used by tests and initialisers)
// ---------------------------------------------------------------------------

/**
 * Validates that the word count of `str` falls within [min, max] inclusive.
 * Words are defined as whitespace-delimited, non-empty tokens.
 * Used for tagline (1–20 words, Req 2.1) and biography (50–300 words, Req 3.1).
 *
 * @param {string} str
 * @param {number} min
 * @param {number} max
 * @returns {{ valid: boolean, wordCount: number }}
 */
function validateWordCount(str, min, max) {
  const tokens = (str || '').trim().split(/\s+/).filter(Boolean);
  const wordCount = tokens.length;
  return { valid: wordCount >= min && wordCount <= max, wordCount };
}

/**
 * Validates a SkillCategory label (non-empty, ≤50 chars, Req 4.1).
 *
 * @param {string} label
 * @returns {{ valid: boolean }}
 */
function validateCategoryLabel(label) {
  return { valid: typeof label === 'string' && label.length > 0 && label.length <= 50 };
}

/**
 * Filters out SkillCategory objects whose `skills` array is empty (Req 4.3).
 *
 * @param {Array<{ label: string, skills: Array }>} categories
 * @returns {Array}
 */
function filterEmptyCategories(categories) {
  return categories.filter((cat) => Array.isArray(cat.skills) && cat.skills.length > 0);
}

/**
 * Validates the number of projects (must be 3–12 inclusive, Req 5.1).
 *
 * @param {Array} projects
 * @returns {{ valid: boolean }}
 */
function validateProjectCount(projects) {
  return { valid: Array.isArray(projects) && projects.length >= 3 && projects.length <= 12 };
}

/**
 * Validates a single Project object against field constraints (Req 5.2).
 *
 * @param {{ title: string, description: string, tags: string[], liveUrl?: string, repoUrl?: string }} project
 * @returns {{ valid: boolean, errors: Record<string, string> }}
 */
function validateProject(project) {
  const errors = {};

  if (!project.title || project.title.length === 0 || project.title.length > 80) {
    errors.title = 'Title must be 1–80 characters.';
  }

  const descWords = (project.description || '').trim().split(/\s+/).filter(Boolean);
  if (descWords.length > 60) {
    errors.description = 'Description must be at most 60 words.';
  }

  if (!Array.isArray(project.tags) || project.tags.length === 0 || project.tags.length > 8) {
    errors.tags = 'Tags must be an array of 1–8 items.';
  }

  const hasLink =
    (project.liveUrl && project.liveUrl.trim().length > 0) ||
    (project.repoUrl && project.repoUrl.trim().length > 0);
  if (!hasLink) {
    errors.link = 'At least one of liveUrl or repoUrl must be present.';
  }

  return { valid: Object.keys(errors).length === 0, errors };
}

/**
 * Validates the contact form fields (Req 6.5).
 *
 * @param {{ name: string, email: string, message: string }} fields
 * @returns {{ valid: boolean, errors: Record<string, string> }}
 */
function validateContactForm(fields) {
  const errors = {};

  if (!fields.name || fields.name.trim().length === 0) {
    errors.name = 'Name is required.';
  } else if (fields.name.length > 100) {
    errors.name = 'Name must be at most 100 characters.';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!fields.email || fields.email.trim().length === 0) {
    errors.email = 'Email address is required.';
  } else if (!emailPattern.test(fields.email)) {
    errors.email = 'Email address must be in the format local-part@domain.';
  } else if (fields.email.length > 254) {
    errors.email = 'Email address must be at most 254 characters.';
  }

  if (!fields.message || fields.message.trim().length === 0) {
    errors.message = 'Message is required.';
  } else if (fields.message.length > 2000) {
    errors.message = 'Message must be at most 2000 characters.';
  }

  return { valid: Object.keys(errors).length === 0, errors };
}

// ---------------------------------------------------------------------------
// Section Initialisers (stubs — wired up after sections are added to HTML)
// ---------------------------------------------------------------------------

/**
 * Initialises the navigation bar.
 * Validates nav links and wires the hamburger toggle (Req 1.4–1.7).
 */
function initNavbar() {
  console.log('TODO: initNavbar');
}

/**
 * Initialises the hero section CTA buttons (Req 2.3, 2.4).
 */
function initHero() {
  console.log('TODO: initHero');
}

/**
 * Initialises the about section resume download (Req 3.4, 3.5).
 */
function initAbout() {
  console.log('TODO: initAbout');
}

/**
 * Renders skill categories and entries from SKILLS_DATA into #skills-grid (Req 4.1–4.4).
 */
function renderSkills() {
  console.log('TODO: renderSkills');
}

/**
 * Renders project cards from PROJECTS_DATA into #projects-grid (Req 5.1–5.7).
 */
function renderProjects() {
  console.log('TODO: renderProjects');
}

/**
 * Initialises the contact form submission handler (Req 6.3–6.7).
 */
function initContactForm() {
  console.log('TODO: initContactForm');
}

// ---------------------------------------------------------------------------
// Bootstrap
// ---------------------------------------------------------------------------

document.addEventListener('DOMContentLoaded', () => {
  console.log('Portfolio initialized');

  initNavbar();
  initHero();
  initAbout();
  renderSkills();
  renderProjects();
  initContactForm();
});

// ---------------------------------------------------------------------------
// Exports (consumed by Vitest unit and property-based tests)
// ---------------------------------------------------------------------------

// Use `export` only when running in a module context (Node / Vitest).
// In-browser usage via a plain <script defer> tag does not require exports.
if (typeof module !== 'undefined') {
  module.exports = {
    SKILLS_DATA,
    PROJECTS_DATA,
    FORMSPREE_ENDPOINT,
    smoothScrollTo,
    initImageFallback,
    validateWordCount,
    validateCategoryLabel,
    filterEmptyCategories,
    validateProjectCount,
    validateProject,
    validateContactForm,
  };
}
