import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { copyFileSync } from 'node:fs';

// Zpráva o přístupnosti a README musí zůstat dostupná i po buildu do dist.
function copyDocs() {
  return {
    name: 'copy-docs',
    closeBundle() {
      for (const soubor of ['ACCESSIBILITY.md', 'README.md']) {
        copyFileSync(soubor, `dist/${soubor}`);
      }
    },
  };
}

export default defineConfig({
  base: '/osobni-stranka/',
  plugins: [react(), copyDocs()],
});
