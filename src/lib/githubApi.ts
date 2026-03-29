/**
 * githubApi.ts
 * Browser-side GitHub REST API v3 helper functions.
 * All requests use the OAuth access token obtained at GitHub login.
 */

const GH_API = 'https://api.github.com';

/** ---------- Types ---------- */
export interface GHUser {
  login: string;
  name: string;
  avatar_url: string;
}

export interface GHRepo {
  full_name: string;
  html_url: string;
  clone_url: string;
  default_branch: string;
}

/** ---------- Helpers ---------- */
function headers(token: string) {
  return {
    Authorization: `Bearer ${token}`,
    Accept: 'application/vnd.github+json',
    'Content-Type': 'application/json',
    'X-GitHub-Api-Version': '2022-11-28',
  };
}

async function ghFetch<T>(token: string, path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${GH_API}${path}`, {
    ...init,
    headers: { ...headers(token), ...(init?.headers ?? {}) },
  });
  if (!res.ok) {
    const body = await res.text();
    throw new Error(`GitHub API error ${res.status}: ${body}`);
  }
  return res.json() as Promise<T>;
}

/** Encode string to base64 safely for unicode content */
function toBase64(str: string): string {
  return btoa(unescape(encodeURIComponent(str)));
}

/** ---------- Public API ---------- */

/** Fetch the authenticated user's profile */
export async function getGitHubUser(token: string): Promise<GHUser> {
  return ghFetch<GHUser>(token, '/user');
}

/**
 * Create a new repository under the authenticated user.
 * Uses auto_init=true so GitHub creates the first commit — this is required
 * before the Git blobs/trees API can be used.
 */
export async function createRepo(
  token: string,
  name: string,
  description: string,
  isPrivate: boolean,
): Promise<GHRepo> {
  return ghFetch<GHRepo>(token, '/user/repos', {
    method: 'POST',
    body: JSON.stringify({
      name,
      description,
      private: isPrivate,
      auto_init: true,       // Creates the initial 'main' branch with a commit
      default_branch: 'main',
    }),
  });
}

/**
 * Push multiple files to an auto-initialized repo as a SINGLE commit.
 *
 * Flow:
 *  1. Get the HEAD commit SHA of the default branch (created by auto_init)
 *  2. Create blobs for each file
 *  3. Create a tree that overrides those paths
 *  4. Create a commit whose parent is the HEAD commit
 *  5. Fast-forward the branch ref to the new commit
 */
export async function pushPortfolioFiles(
  token: string,
  owner: string,
  repo: string,
  files: { path: string; content: string }[],
): Promise<string> {
  const base = `/repos/${owner}/${repo}`;

  // 1. Get HEAD commit SHA of default branch
  const refData = await ghFetch<{ object: { sha: string } }>(
    token, `${base}/git/ref/heads/main`,
  );
  const parentSha = refData.object.sha;

  // Get the tree SHA of the HEAD commit
  const commitData = await ghFetch<{ tree: { sha: string } }>(
    token, `${base}/git/commits/${parentSha}`,
  );
  const baseTreeSha = commitData.tree.sha;

  // 2. Create blobs for each file
  const blobs = await Promise.all(
    files.map(f =>
      ghFetch<{ sha: string }>(token, `${base}/git/blobs`, {
        method: 'POST',
        body: JSON.stringify({ content: toBase64(f.content), encoding: 'base64' }),
      }),
    ),
  );

  // 3. Create a tree based on the existing tree (so auto-init files are preserved)
  const treeItems = files.map((f, i) => ({
    path: f.path,
    mode: '100644' as const,
    type: 'blob' as const,
    sha: blobs[i].sha,
  }));

  const tree = await ghFetch<{ sha: string }>(token, `${base}/git/trees`, {
    method: 'POST',
    body: JSON.stringify({ base_tree: baseTreeSha, tree: treeItems }),
  });

  // 4. Create a commit with the HEAD commit as parent
  const commit = await ghFetch<{ sha: string }>(token, `${base}/git/commits`, {
    method: 'POST',
    body: JSON.stringify({
      message: '🚀 Initial portfolio commit via PortfoliAI',
      tree: tree.sha,
      parents: [parentSha],
    }),
  });

  // 5. Fast-forward the main branch to the new commit
  await ghFetch(token, `${base}/git/refs/heads/main`, {
    method: 'PATCH',
    body: JSON.stringify({ sha: commit.sha, force: false }),
  });

  return commit.sha;
}

/** Build the README.md content for the portfolio repo */
export function buildReadme(name: string, repoFullName: string, description: string): string {
  const [ghLogin, repoSlug] = repoFullName.split('/');
  const pagesUrl = `https://${ghLogin}.github.io/${repoSlug}`;
  return `# ${name}'s Portfolio

> ${description || 'A professional portfolio built with PortfoliAI.'}

## 🌐 Live Site

View the live portfolio at **[${pagesUrl}](${pagesUrl})** (after enabling GitHub Pages).

## 📦 Contents

| File | Description |
|------|-------------|
| \`index.html\` | The complete, standalone portfolio page |
| \`portfolio-data.json\` | The raw data used to generate this portfolio |
| \`README.md\` | This file |

## 🚀 Enable GitHub Pages

1. Go to **Settings → Pages** in this repository.
2. Set **Source** to \`Deploy from a branch\` and select **main / (root)**.
3. Your portfolio will be live in ~30 seconds!

---
*Generated by [PortfoliAI](https://github.com) · ${new Date().toLocaleDateString('en-GB', { year: 'numeric', month: 'long', day: 'numeric' })}*
`;
}
