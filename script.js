// Week 2 — project data is the single source of truth for the cards.
const projects = [
  {
    "title": "Cloud-Based Biometric Voting System with Real-Time Analysis Using Aadhaar Verification",
    "description": "A cloud-based biometric voting system designed to ensure secure and transparent elections using Aadhaar-based voter verification.",
    "category": "Web Development",
    "technologies": [
      "cloud",
      "Python",
      "Flask",
      "JavaScript"
    ],
    "repository": null
  },
  {
    "title": "Stock Market Analysis And Prediction",
    "description": "Developed a Stock Market Analysis and Prediction system using Machine Learning to analyze historical stock data, identify market trends, and predict future stock prices.",
    "category": "Machine Learning",
    "technologies": [
      "Python",
      "HTML",
      "Machine Learning",
      "Matplotlib"
    ],
    "repository": null
  },
  {
    "title": "Smart Wireless Earhook: A Wearable Bluetooth Design to Support Communication for Individuals with Speech Disorders",
    "description": "Smart Wireless Earhook is an AI-powered wearable Bluetooth device designed to support communication for individuals with speech disorders.",
    "category": "IoT & AI",
    "technologies": [
      "Python",
      "C/C++",
      "Embedded AI",
      "IoT"
    ],
    "repository": null
  }
];

// Mobile navigation: toggle, close on selection, Escape or outside click.
const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.main-nav');
const header = document.querySelector('.site-header');
const desktop = window.matchMedia('(min-width: 801px)');
function setMenu(open) {
  navigation.classList.toggle('is-open', open);
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
}
menuToggle.addEventListener('click', () => {
  setMenu(menuToggle.getAttribute('aria-expanded') !== 'true');
});
navigation.addEventListener('click', event => {
  if (event.target.closest('a') && !desktop.matches) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menuToggle.focus();
  }
});
document.addEventListener('click', event => {
  if (!header.contains(event.target)) setMenu(false);
});
desktop.addEventListener('change', () => setMenu(false));
document.documentElement.classList.add('js-enabled');
menuToggle.hidden = false;

// Dynamic project cards: use DOM methods, not hard-coded HTML cards.
const projectGrid = document.querySelector('#projects-grid');
const filters = document.querySelector('.project-filters');
const status = document.querySelector('#project-status');
const filterButtons = [...filters.querySelectorAll('button[data-category]')];

function element(tag, className, text) {
  const node = document.createElement(tag);
  node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}
function createProjectCard(project) {
  const card = element('article', 'project-card');
  card.dataset.category = project.category;
  card.append(element('h3', 'project-title', project.title));
  card.append(element('p', 'project-description', project.description));
  const techList = element('ul', 'project-tech-list');
  techList.setAttribute('aria-label', 'Technologies used');
  project.technologies.forEach(tech => techList.append(element('li', 'tech-tag', tech)));
  card.append(techList);
  const links = element('div', 'project-links');
  if (project.repository) {
    const link = element('a', 'project-link', 'GitHub Repository');
    link.href = project.repository;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    links.append(link);
  } else {
    const placeholder = element('span', 'project-link', 'GitHub Repository (Placeholder)');
    placeholder.setAttribute('aria-disabled', 'true');
    links.append(placeholder);
  }
  card.append(links);
  return card;
}
function renderProjects(category = 'All') {
  const visible = projects.filter(project => category === 'All' || project.category === category);
  projectGrid.replaceChildren(...visible.map(createProjectCard));
  filterButtons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.category === category)));
  status.textContent = `Showing ${visible.length} of ${projects.length} projects`;
  if (!visible.length) projectGrid.append(element('p', 'empty-state', 'No projects in this category yet.'));
}
filters.addEventListener('click', event => {
  const button = event.target.closest('button[data-category]');
  if (button) renderProjects(button.dataset.category);
});
renderProjects();
filters.hidden = false;


// ========================================
// WEEK 3 FEATURE 1: Dark / Light Mode
// WEEK 3 FEATURE 2: Save theme with LocalStorage
// ========================================
const themeToggle = document.querySelector('#theme-toggle');
const themeIcon = document.querySelector('#theme-icon');
const themeLabel = document.querySelector('#theme-label');

function applyTheme(theme) {
  const darkMode = theme === 'dark';
  document.body.classList.toggle('dark-theme', darkMode);
  themeIcon.textContent = darkMode ? '☀' : '☾';
  themeLabel.textContent = darkMode ? 'Light Mode' : 'Dark Mode';
  themeToggle.setAttribute('aria-label', darkMode ? 'Switch to light mode' : 'Switch to dark mode');
  themeToggle.setAttribute('aria-pressed', String(darkMode));
}

// Restore the saved theme; use the original Week 2 light theme for first-time visitors.
const savedTheme = localStorage.getItem('vallasaru-portfolio-theme') || 'light';
applyTheme(savedTheme);

themeToggle.addEventListener('click', () => {
  const nextTheme = document.body.classList.contains('dark-theme') ? 'light' : 'dark';
  localStorage.setItem('vallasaru-portfolio-theme', nextTheme);
  applyTheme(nextTheme);
});

// ========================================
// WEEK 3 FEATURE 3: GitHub REST API
// Loading, success, empty and error states
// ========================================
const githubUsername = 'vallarasu123pr-maker';
const githubApiUrl = `https://api.github.com/users/${githubUsername}/repos?sort=updated&per_page=6`;
const githubStatus = document.querySelector('#github-status');
const githubGrid = document.querySelector('#github-repositories');
const githubError = document.querySelector('#github-error');
const githubErrorMessage = document.querySelector('#github-error-message');
const githubRetry = document.querySelector('#github-retry');

function showGitHubLoading() {
  githubStatus.hidden = false;
  githubStatus.innerHTML = '<span class="loading-spinner" aria-hidden="true"></span>Loading GitHub repositories...';
  githubGrid.replaceChildren();
  githubError.hidden = true;
}

function showGitHubError(message) {
  githubStatus.hidden = true;
  githubErrorMessage.textContent = message;
  githubError.hidden = false;
}

function makeGitHubRepoCard(repo) {
  const card = document.createElement('article');
  card.className = 'github-repo-card';

  const title = document.createElement('h4');
  title.textContent = repo.name;

  const description = document.createElement('p');
  description.textContent = repo.description || 'No description available for this repository.';

  const meta = document.createElement('div');
  meta.className = 'github-repo-meta';

  const language = document.createElement('span');
  language.textContent = `Language: ${repo.language || 'Not specified'}`;

  const stars = document.createElement('span');
  stars.textContent = `★ ${repo.stargazers_count}`;

  const link = document.createElement('a');
  link.className = 'github-repo-link';
  link.href = repo.html_url;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.textContent = 'View Repository ↗';

  meta.append(language, stars);
  card.append(title, description, meta, link);
  return card;
}

async function loadGitHubRepositories() {
  showGitHubLoading();

  try {
    const response = await fetch(githubApiUrl);

    // fetch() resolves even for HTTP errors, so check response.ok explicitly.
    if (!response.ok) {
      if (response.status === 404) {
        throw new Error('GitHub account not found. Please verify the username in script.js.');
      }
      if (response.status === 403) {
        throw new Error('GitHub API rate limit reached. Please try again later.');
      }
      throw new Error(`GitHub request failed (HTTP ${response.status}).`);
    }

    const repositories = await response.json();
    if (!Array.isArray(repositories) || repositories.length === 0) {
      githubStatus.hidden = false;
      githubStatus.textContent = 'No public repositories were found for this GitHub account.';
      return;
    }

    repositories.forEach(repo => githubGrid.append(makeGitHubRepoCard(repo)));
    githubStatus.hidden = false;
    githubStatus.textContent = `Successfully loaded ${repositories.length} public GitHub repositories.`;
  } catch (error) {
    console.error('GitHub API error:', error);
    showGitHubError(error.message || 'Unable to load repositories. Check your internet connection and try again.');
  }
}

githubRetry.addEventListener('click', loadGitHubRepositories);
loadGitHubRepositories();
