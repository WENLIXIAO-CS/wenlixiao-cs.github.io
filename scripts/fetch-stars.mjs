import { existsSync, readFileSync, writeFileSync } from 'fs';

const PROJECTS_FILE = 'app/data/projects.ts';
const STARS_FILE = 'app/data/stars.json';

function extractGitHubRepos() {
  const source = readFileSync(PROJECTS_FILE, 'utf8');
  const matches = source.matchAll(/code:\s*["']https?:\/\/github\.com\/([^/"']+\/[^/"']+?)\/?["']/g);
  return [...new Set([...matches].map((m) => m[1]))];
}

function loadExistingStars() {
  if (!existsSync(STARS_FILE)) return {};
  try {
    return JSON.parse(readFileSync(STARS_FILE, 'utf8'));
  } catch {
    return {};
  }
}

async function fetchStars() {
  const repos = extractGitHubRepos();
  const existing = loadExistingStars();
  const stars = {};

  for (const repo of repos) {
    try {
      const res = await fetch(`https://api.github.com/repos/${repo}`, {
        headers: process.env.GITHUB_TOKEN
          ? { Authorization: `token ${process.env.GITHUB_TOKEN}` }
          : {},
      });
      if (res.ok) {
        const data = await res.json();
        stars[repo] = data.stargazers_count ?? existing[repo] ?? 0;
      } else {
        console.warn(`Failed to fetch ${repo}: ${res.status} (keeping cached value)`);
        stars[repo] = existing[repo] ?? 0;
      }
    } catch (err) {
      console.warn(`Error fetching ${repo}:`, err.message, '(keeping cached value)');
      stars[repo] = existing[repo] ?? 0;
    }
  }

  writeFileSync(STARS_FILE, JSON.stringify(stars, null, 2) + '\n');
  console.log('Wrote app/data/stars.json:', stars);
}

fetchStars();
