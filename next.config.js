/** @type {import('next').NextConfig} */
const { createHash } = require('crypto');
const isGithubActions = process.env.GITHUB_ACTIONS === 'true';

// When building inside GitHub Actions for GitHub Pages, the site is served
// from https://<org>.github.io/<repo>/ — so we need a basePath/assetPrefix
// matching the repo name. Set REPO_NAME as an env var in the deploy workflow.
let repo = process.env.REPO_NAME || '';
let basePath = isGithubActions && repo ? `/${repo}` : '';

// The access password (APP_PASSWORD, deliberately NOT NEXT_PUBLIC_) is hashed
// here at build time so only its SHA-256 lands in the public bundle. Must match
// sha256Hex() in src/lib/passwordHash.ts.
const appPassword = process.env.APP_PASSWORD || '';
const appPasswordHash = appPassword
  ? createHash('sha256').update(appPassword, 'utf8').digest('hex')
  : '';

const nextConfig = {
  env: {
    NEXT_PUBLIC_APP_PASSWORD_HASH: appPasswordHash,
  },
  output: 'export',
  images: {
    unoptimized: true, // required for static export
  },
  basePath: basePath || undefined,
  assetPrefix: basePath ? `${basePath}/` : undefined,
  trailingSlash: true,
  reactStrictMode: true,
};

module.exports = nextConfig;
