import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

declare const process: { env: Record<string, string | undefined> };

// Page de test autonome (claude.ai bloque les fichiers externes) : toutes les images sont intégrées.
const testLink = process.env.VITE_TEST_LINK === '1';

export default defineConfig({
  plugins: [react()],
  build: testLink ? { assetsInlineLimit: 100_000_000 } : {},
});
