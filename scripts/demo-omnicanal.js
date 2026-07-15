const { chromium } = require('@playwright/test');
const path = require('path');

const userDataDir = path.resolve(__dirname, '../../../../04_Recursos/playwright_cli/session_data');
// Seleccionamos el video más reciente detectado
const videoPath = path.resolve(__dirname, '../public/images/way-fi/WAYFI.COM.MX_commercial_phases_202605271713.mp4');

(async () => {
  console.log('=== DEMOSTRACIÓN: PODER OMNICANAL DEL AGENTE 016 ===');
  console.log(`Video a procesar: ${path.basename(videoPath)}`);

  const context = await chromium.launchPersistentContext(userDataDir, {
    headless: false, // Lo ponemos en visible para que VEAS el poder del agente
    args: ['--disable-blink-features=AutomationControlled', '--no-sandbox'],
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36'
  });

  const caption = "Transformando la complejidad técnica en ecosistemas digitales inteligentes. 🚀🤖\nConoce las fases de nuestra consultoría. #WayFi #IA #Automatización #ConsultoriaTI";

  try {
    // 1. PREPARANDO X (TWITTER)
    console.log('-> Preparando publicación en X...');
    const xPage = await context.newPage();
    try {
      await xPage.goto('https://x.com/compose/post', { waitUntil: 'networkidle' });
      await xPage.waitForSelector('div[data-testid="tweetTextarea_0"]', { timeout: 15000 });
      await xPage.locator('div[data-testid="tweetTextarea_0"]').fill(caption);
      
      // Forma más robusta de subir archivos: buscar el input type="file" oculto
      const xFileInput = await xPage.locator('input[data-testid="fileInput"]');
      await xFileInput.setInputFiles(videoPath);
      console.log('✅ X: Post y Video preparados.');
    } catch (e) {
      console.error('⚠️ X: No se pudo preparar automáticamente (interfaz lenta o cambiada).', e.message);
    }

    // 2. PREPARANDO FACEBOOK / INSTAGRAM (Vía Business Suite)
    console.log('-> Abriendo Meta Business Suite...');
    const metaPage = await context.newPage();
    try {
      await metaPage.goto('https://business.facebook.com/latest/composer', { waitUntil: 'domcontentloaded' });
      console.log('✅ Meta: Compositor abierto.');
    } catch (e) {
      console.error('⚠️ Meta: Error al abrir.', e.message);
    }

    // 3. PREPARANDO TIKTOK
    console.log('-> Abriendo TikTok Creator Center...');
    const ttPage = await context.newPage();
    try {
      await ttPage.goto('https://www.tiktok.com/creator-center/upload?from=upload');
      console.log('✅ TikTok: Centro de carga abierto.');
    } catch (e) {
      console.error('⚠️ TikTok: Error al abrir.', e.message);
    }

    // 4. PREPARANDO LINKEDIN
    console.log('-> Abriendo LinkedIn...');
    const liPage = await context.newPage();
    try {
      await liPage.goto('https://www.linkedin.com/feed/');
      console.log('✅ LinkedIn: Feed abierto.');
    } catch (e) {
      console.error('⚠️ LinkedIn: Error al abrir.', e.message);
    }

    console.log('\n=== CONCLUSIÓN DE LA DEMOSTRACIÓN ===');
    console.log('El Agente 016 ha abierto tus frentes de batalla.');
    console.log('Revisa las pestañas del navegador para finalizar las publicaciones.');

  } catch (error) {
    console.error('❌ Error general en la demostración:', error.message);
  }
  
  // No cerramos el contexto para que el usuario pueda ver las pestañas abiertas
})();
