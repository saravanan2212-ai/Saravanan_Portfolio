import { createReadStream, existsSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { dirname, extname, join, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { ensureEnvLoaded, handleChatRequest, handleHealthRequest, resolveProviderConfig } from './lib/ai-assistant.mjs';

ensureEnvLoaded();

const ROOT_DIR = dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT) || 3000;
const HOST = process.env.HOST || '127.0.0.1';

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.pdf': 'application/pdf',
  '.txt': 'text/plain; charset=utf-8',
  '.ico': 'image/x-icon'
};

const BLOCKED_PREFIXES = ['.git', '.env', 'node_modules', 'lib', 'api', 'scripts', 'package.json', 'package-lock.json', 'server.mjs', 'vercel.json'];

function isBlockedPath(relPath) {
  const normalized = relPath.replace(/\\/g, '/').replace(/^\/+/, '');
  if (!normalized) return false;
  return BLOCKED_PREFIXES.some((prefix) => {
    const cleanPrefix = prefix.toLowerCase();
    const low = normalized.toLowerCase();
    return low === cleanPrefix || low.startsWith(cleanPrefix + '/') || low.startsWith('.env');
  });
}

function serveStatic(req, res, pathname) {
  let cleanPath;
  try {
    cleanPath = decodeURIComponent(pathname);
  } catch {
    res.writeHead(400);
    res.end('Bad request');
    return;
  }

  if (cleanPath === '/') cleanPath = '/index.html';
  const relative = cleanPath.replace(/^\/+/, '');
  if (isBlockedPath(relative)) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }

  const target = resolve(ROOT_DIR, relative);
  if (target !== ROOT_DIR && !target.startsWith(ROOT_DIR + sep)) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }

  if (!existsSync(target)) {
    res.writeHead(404);
    res.end('Not found');
    return;
  }

  const stat = statSync(target);
  const finalFile = stat.isDirectory() ? join(target, 'index.html') : target;
  if (!existsSync(finalFile) || statSync(finalFile).isDirectory()) {
    res.writeHead(404);
    res.end('Not found');
    return;
  }

  const ext = extname(finalFile).toLowerCase();
  res.writeHead(200, {
    'Content-Type': MIME_TYPES[ext] || 'application/octet-stream',
    'Cache-Control': ext === '.html' ? 'no-cache' : 'public, max-age=3600'
  });
  createReadStream(finalFile).pipe(res);
}

const server = createServer((req, res) => {
  const url = new URL(req.url || '/', `http://${req.headers.host || '127.0.0.1'}`);
  if (url.pathname === '/api/chat') {
    handleChatRequest(req, res);
    return;
  }
  if (url.pathname === '/api/health') {
    handleHealthRequest(req, res);
    return;
  }
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405);
    res.end('Method not allowed');
    return;
  }
  serveStatic(req, res, url.pathname);
});

server.listen(PORT, HOST, () => {
  const cfg = resolveProviderConfig();
  const status = cfg ? `AI ready (${cfg.name || cfg.provider}: ${cfg.model})` : 'AI key missing (set GEMINI_API_KEY in .env)';
  console.log(`Saravanan A. portfolio server listening on http://${HOST}:${PORT} — ${status}`);
});
