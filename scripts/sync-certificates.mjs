import { readdirSync, writeFileSync } from 'node:fs';
import { dirname, extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const certDir = join(__dirname, '..', 'assets', 'certificates');
const ALLOWED = new Set(['.png', '.jpg', '.jpeg', '.webp', '.pdf']);

const files = readdirSync(certDir, { withFileTypes: true })
  .filter((entry) => entry.isFile() && ALLOWED.has(extname(entry.name).toLowerCase()))
  .map((entry) => entry.name)
  .sort((a, b) => a.localeCompare(b));

const manifestPath = join(certDir, 'manifest.json');
writeFileSync(manifestPath, JSON.stringify({ files }, null, 2) + '\n', 'utf8');
console.log(`Synced ${files.length} certificate(s) into assets/certificates/manifest.json`);
