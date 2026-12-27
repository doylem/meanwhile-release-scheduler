/**
 * SHA-256 of a UTF-8 string as lowercase hex, via Web Crypto (available in
 * browsers on https/localhost and in Node 20+). Must match the build-time
 * hash in next.config.js.
 */
export async function sha256Hex(text: string): Promise<string> {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, '0')).join('');
}
