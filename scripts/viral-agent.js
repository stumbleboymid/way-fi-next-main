const { chromium } = require('@playwright/test');
const path = require('path');
const fs = require('fs');

// Rutas críticas
const userDataDir = path.resolve(__dirname, '../../../../04_Recursos/playwright_cli/session_data');
const downloadsDir = path.resolve(__dirname, '../public/images/way-fi');
const logoPath = path.resolve(__dirname, '../public/images/way-fi/logo.png');

// Asegurar que la carpeta de descargas existe
if (!fs.existsSync(downloadsDir)) {
  fs.mkdirSync(downloadsDir, { recursive: true });
}

(async () => {
  // Los parámetros que enviará n8n o que se definen por defecto
  const promptText = process.argv[2] || "Un video promocional épico y profesional sobre automatización con IA";
  console.log(`=== INICIANDO AGENTE 016: GENERACIÓN Y PUBLICACIÓN ===`);
  console.log(`Prompt: "${promptText}"`);

  // 1. Iniciar Navegador con la sesión guardada
  const context = await chromium.launchPersistentContext(userDataDir, {
    headless: true, // Invisible en producción
    args: ['--disable-blink-features=AutomationControlled', '--no-sandbox'],
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
    acceptDownloads: true
  });

  const page = await context.newPage();
  await page.addInitScript(() => { Object.defineProperty(navigator, 'webdriver', { get: () => undefined }); });

  try {
    // ==========================================
    // FASE 1: GOOGLE LABS (FLOW / VEO 3.1)
    // ==========================================
    console.log('-> Accediendo a Google Labs (Flow)...');
    await page.goto('https://labs.google/fx/es/tools/flow', { waitUntil: 'networkidle' });

    console.log('-> Esperando que cargue la interfaz principal...');
    await page.waitForTimeout(5000);

    console.log('-> Entrando a la sección de Videos...');
    await page.getByText('videocamVer vídeosVídeos').click().catch(() => console.log('El botón de Ver videos no apareció, asumiendo vista actual.'));
    await page.waitForTimeout(2000);

    console.log('-> Ingresando el Prompt...');
    // Damos click en el área de creación para activar la caja
    await page.getByRole('paragraph').filter({ hasText: '¿Qué quieres crear?' }).click().catch(() => {});
    
    // Escribimos en el textbox principal
    const textbox = page.getByRole('textbox').first();
    await textbox.waitFor({ state: 'visible' });
    await textbox.fill(''); // Limpiar si hay algo
    await textbox.type(promptText, { delay: 30 });

    console.log('-> Adjuntando Logo de WayFi...');
    try {
      await page.getByRole('button', { name: /add.*Crear/i }).first().click();
      await page.waitForTimeout(1000);
      
      // Buscar el logo en la librería de Google Labs (asumimos que ya está subido basado en la grabación)
      // Si quieres subirlo localmente en el futuro, usaríamos un waitForEvent('filechooser')
      await page.locator('text=logo.png').first().click();
      await page.getByRole('button', { name: 'Añadir a la petición' }).click();
      console.log('Logo adjuntado al prompt.');
    } catch (e) {
      console.log('No se pudo adjuntar el logo automáticamente (quizás no está en la librería reciente de Vids). Omitiendo este paso.');
    }

    console.log('-> Configurando Calidad (Veo 3.1)...');
    // Seleccionar Modelo (Si el botón existe, a veces lo recuerda por defecto)
    try {
      await page.locator('button:has-text("arrow_drop_down")').last().click();
      await page.getByRole('button', { name: /Veo/i }).click(); // Usamos regex para atrapar "Veo 3.1"
      await page.waitForTimeout(1000);
    } catch (e) {
      console.log('Configuración de modelo omitida o ya estaba seleccionada.');
    }

    console.log('-> Solicitando Generación (Crear)...');
    await page.getByRole('button', { name: 'arrow_forward Crear' }).click();

    console.log('-> Esperando a que el motor de IA (Veo) termine (esto toma varios minutos)...');
    // Esperamos hasta que el botón de 'Más' del primer video generado aparezca
    const optionsMenuButton = page.getByTestId('virtuoso-item-list').getByRole('button', { name: 'more_vert Más' }).first();
    await optionsMenuButton.waitFor({ state: 'visible', timeout: 400000 }); // Hasta 6.5 minutos de espera para video HD
    
    console.log('-> Video generado. Solicitando versión 1080p...');
    await optionsMenuButton.click();
    
    // Configurar la interceptación de descarga antes de hacer clic
    const downloadPromise = page.waitForEvent('download', { timeout: 120000 }); 
    
    // Hacer clic en '1080p Mejora de resolución' (o descargar si ya está)
    try {
        await page.getByRole('menuitem', { name: '1080p Mejora de resolución' }).click();
    } catch (e) {
        console.log('Botón de mejora 1080p no encontrado, intentando descarga directa...');
        await page.getByText('downloadDescargar').click().catch(() => page.getByRole('menuitem', { name: /Descargar/i }).click());
    }

    const download = await downloadPromise;
    const fileName = `google_vids_${Date.now()}.mp4`;
    const finalPath = path.join(downloadsDir, fileName);
    
    console.log(`-> Guardando video en: ${finalPath}`);
    await download.saveAs(finalPath);
    console.log('✅ Video descargado con éxito.');

    // ==========================================
    // FASE 2: FACEBOOK (PUBLICACIÓN)
    // ==========================================
    console.log('-> Navegando a Facebook para publicar...');
    const fbPage = await context.newPage();
    await fbPage.goto('https://facebook.com', { waitUntil: 'domcontentloaded' });

    // Clic en el área de "¿Qué estás pensando?"
    console.log('-> Abriendo creador de posts...');
    await fbPage.locator('div[role="button"]:has-text("¿Qué estás pensando")').first().click();
    
    // Escribir el texto/caption del post
    await fbPage.waitForSelector('div[aria-label="¿Qué estás pensando?"]', { state: 'visible' });
    const caption = `Descubre el poder de la automatización con WayFi. 🚀🤖\n#WayFi #InteligenciaArtificial #ConsultoriaTI\n\nPrompt: ${promptText}`;
    await fbPage.keyboard.type(caption, { delay: 50 });

    // Subir el video
    console.log('-> Subiendo el archivo MP4...');
    // Facebook tiene un input invisible tipo 'file'
    const [fileChooser] = await Promise.all([
      fbPage.waitForEvent('filechooser'),
      fbPage.locator('div[aria-label="Foto/video"]').click()
    ]);
    await fileChooser.setFiles(finalPath);

    // Esperar a que el botón "Publicar" esté habilitado (cuando termina de subir)
    console.log('-> Esperando carga de Facebook...');
    await fbPage.waitForTimeout(5000); // Darle tiempo a FB para procesar el archivo localmente

    console.log('-> Publicando (Simulado)...');
    // NOTA: Para seguridad y pruebas, comentaré el clic final de publicar. 
    // Descomenta la línea de abajo para publicar realmente.
    // await fbPage.locator('div[aria-label="Publicar"]').click();
    
    console.log('✅ Proceso de automatización viral completado exitosamente.');
    await fbPage.close();

  } catch (error) {
    console.error('❌ ERROR DURANTE LA AUTOMATIZACIÓN:', error.message);
  } finally {
    await context.close();
  }
})();