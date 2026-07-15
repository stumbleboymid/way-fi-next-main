const { chromium } = require('@playwright/test');
const path = require('path');

const userDataDir = path.resolve(__dirname, '../../../../04_Recursos/playwright_cli/session_data');

(async () => {
  const context = await chromium.launchPersistentContext(userDataDir, {
    headless: true,
    args: ['--disable-blink-features=AutomationControlled', '--no-sandbox'],
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36'
  });

  const page = await context.newPage();
  await page.addInitScript(() => { Object.defineProperty(navigator, 'webdriver', { get: () => undefined }); });

  console.log('Navegando a Google Labs...');
  await page.goto('https://labs.google/fx/es/tools/flow', { waitUntil: 'networkidle' });
  await page.waitForTimeout(5000);

  console.log('Extrayendo estructura HTML del cuerpo...');
  // Extraemos una versión simplificada del HTML para no saturar la consola
  const html = await page.evaluate(() => {
    // Eliminar SVGs, scripts y estilos para limpiar
    document.querySelectorAll('svg, script, style, noscript, iframe').forEach(el => el.remove());
    return document.body.innerHTML;
  });

  // Guardamos el HTML en un archivo temporal para analizarlo
  const fs = require('fs');
  fs.writeFileSync('google_labs_dom.html', html);
  console.log('HTML guardado en google_labs_dom.html');

  await context.close();
})();
