/**
 * Only NON-secret values belong here. Anything prefixed NEXT_PUBLIC_ is
 * baked into the static JS bundle and visible to anyone who opens the
 * page — repo owner/name are not secrets, so that's fine. Never add an
 * API key, PAT, or refresh token to this file or to any NEXT_PUBLIC_ var.
 */
export const GITHUB_OWNER = process.env.NEXT_PUBLIC_GITHUB_OWNER || '';
export const GITHUB_REPO = process.env.NEXT_PUBLIC_GITHUB_REPO || '';

/**
 * SHA-256 (hex) of the access password, computed at build time in
 * next.config.js from the non-public APP_PASSWORD env var. Only the hash is
 * baked into the bundle, so with a long random passphrase it can't be
 * recovered by reading the page source. This is still a deterrent gate, not
 * real auth — the static pages themselves are public. The actual access
 * control is the GitHub PAT (see components/GithubConnectGate.tsx and README
 * "Security model"). Leave APP_PASSWORD unset to disable the gate.
 */
export const APP_PASSWORD_HASH = process.env.NEXT_PUBLIC_APP_PASSWORD_HASH || '';
