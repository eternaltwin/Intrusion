import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const repoRoot = path.resolve(__dirname, '../../..');

/** Load the `.env` files. Variables already set in the environment keep their value. */
export function loadEnvFiles(): void {
  const envCandidates = [
    process.env.ENV_FILE,
    path.resolve(process.cwd(), '.env'),
    path.join(repoRoot, '.env'),
  ].filter((p): p is string => Boolean(p));

  if (typeof process.loadEnvFile === 'function') {
    const seen = new Set<string>();
    for (const candidate of envCandidates) {
      const resolved = path.resolve(candidate);
      if (!seen.has(resolved) && fs.existsSync(resolved)) {
        seen.add(resolved);
        process.loadEnvFile(resolved);
      }
    }
  }
}
