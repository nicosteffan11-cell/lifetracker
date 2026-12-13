// Kopiert Chart.js und die Inter-Schrift aus node_modules ins Repo (damit die App offline läuft).
import { copyFileSync, mkdirSync } from 'node:fs';

mkdirSync('vendor', { recursive: true });
mkdirSync('fonts', { recursive: true });
copyFileSync('node_modules/chart.js/dist/chart.umd.js', 'vendor/chart.umd.min.js');
for (const w of [400, 500, 600, 700, 800]) {
  copyFileSync(
    `node_modules/@fontsource/inter/files/inter-latin-${w}-normal.woff2`,
    `fonts/inter-latin-${w}.woff2`
  );
}
console.log('Vendor-Dateien kopiert.');
