import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Emit static copies for /nazirhost so the private host builder route works
// even on static hosts or Cloudflare Workers without SPA fallback configured.
const emitHostRoutePlugin = () => ({
  name: 'emit-nazirhost-route',
  closeBundle() {
    const distDir = fileURLToPath(new URL('./dist', import.meta.url));
    const indexFile = path.join(distDir, 'index.html');
    if (!fs.existsSync(indexFile)) return;
    const html = fs.readFileSync(indexFile, 'utf8');
    const hostDir = path.join(distDir, 'nazirhost');
    fs.mkdirSync(hostDir, { recursive: true });
    fs.writeFileSync(path.join(hostDir, 'index.html'), html);
    fs.writeFileSync(path.join(distDir, 'nazirhost.html'), html);
  },
});

export default defineConfig({
  plugins: [react(), emitHostRoutePlugin()],
  build: {
    target: 'esnext',
    cssCodeSplit: true,
  },
});
