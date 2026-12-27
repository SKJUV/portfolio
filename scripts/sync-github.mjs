#!/usr/bin/env node
import { writeFileSync } from "node:fs";
import { resolve } from "node:path";

const USERNAME = process.env.GITHUB_USERNAME || "SKJUV";
const OUTPUT_PATH = resolve(process.cwd(), "src/data/github-repos.json");

async function main() {
  const headers = {
    Accept: "application/vnd.github+json",
    "User-Agent": "skjuv-portfolio-sync",
  };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  const res = await fetch(
    `https://api.github.com/users/${USERNAME}/repos?sort=pushed&per_page=100&type=owner`,
    { headers }
  );

  if (!res.ok) {
    throw new Error(`GitHub API error: ${res.status} ${res.statusText}`);
  }

  const repos = await res.json();
  const formatted = repos
    .filter((r) => !r.private)
    .map((r) => ({
      name: r.name,
      description: r.description || null,
      language: r.language || null,
      url: r.html_url,
      homepage: r.homepage || null,
      topics: r.topics || [],
      stars: r.stargazers_count || 0,
      forks: r.forks_count || 0,
      is_fork: Boolean(r.fork),
      created_at: r.created_at,
      updated_at: r.updated_at,
      pushed_at: r.pushed_at,
      default_branch: r.default_branch,
    }));

  writeFileSync(OUTPUT_PATH, JSON.stringify(formatted, null, 2) + "\n", "utf-8");
  console.log(`Synced ${formatted.length} public repos to ${OUTPUT_PATH}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
