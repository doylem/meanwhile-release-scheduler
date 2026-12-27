import { createHash } from 'crypto';
import { describe, expect, it } from 'vitest';
import { sha256Hex } from '../src/lib/passwordHash';

describe('sha256Hex', () => {
  it('matches the Node hash used at build time in next.config.js', async () => {
    for (const pw of ['', 'hunter2', 'correct horse battery staple', 'ünïcødé 🎵']) {
      expect(await sha256Hex(pw)).toBe(createHash('sha256').update(pw, 'utf8').digest('hex'));
    }
  });
});
