const { chromium } = require('@playwright/test');
const path = require('path');

const userDataDir = path.resolve(__dirname, '../../../../04_Recursos/playwright_cli/session_data');
const videoName = "WAYFI.COM.MX_commercial_phases_202605271713.mp4";
const videoContext = "Fases de la consultoría WayFi: Automatización de procesos, integración de IA y ecosistemas digitales inteligentes.";

(async () => {
  console.log('=== AGENTE ESTRATEGA: PREPARANDO TEXTOS PERSUASIVOS ===');
  
  // 1. GENERACIÓN DE COPYS CON GEMINI (Simulado para rapidez en demo, pero n8n lo hace real)
  const copys = {
    x: `¿Cansado de la complejidad técnica? 🤯 En WayFi transformamos tu empresa con IA en fases claras y rentables. \n\n¡Mira cómo lo hacemos! 👇\n#IA #Automation #WayFi`,
    tiktok: `¡La guía definitiva para automatizar tu negocio! 🚀🤖 #WayFi #IA #Emprendimiento #TechTips`,
    linkedin: `La transformación digital no es un destino, es un proceso. En WayFi hemos perfeccionado un modelo de consultoría por fases para integrar IA de forma orgánica en tu operación. 📈\n\n¿Quieres saber más? Escríbenos. #ConsultoriaTI #AIStrategy #WayFi`,
    meta: `¡Potencia tu negocio con WayFi! 🚀🤖 De la idea a la ejecución, te acompañamos en cada fase de integración de Inteligencia Artificial.\n\nContáctanos hoy mismo por WhatsApp. 📲`
  };

  const context = await chromium.launchPersistentContext(userDataDir, {
    headless: false,
    args: ['--disable-blink-features=AutomationControlled', '--no-sandbox'],
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36'
  });

  try {
    // X (Twitter) - Inyectar Texto
    console.log('-> Preparando X...');
    const xPage = await context.newPage();
    await xPage.goto('https://x.com/compose/post');
    try {
        await xPage.waitForSelector('div[data-testid="tweetTextarea_0"]', { timeout: 10000 });
        await xPage.locator('div[data-testid="tweetTextarea_0"]').fill(copys.x);
    } catch (e) { console.log('X tardó demasiado, por favor pega el texto manualmente.'); }

    // Meta Business Suite - Abrir para que el usuario suba y pegue
    console.log('-> Abriendo Meta Business Suite...');
    const metaPage = await context.newPage();
    await metaPage.goto('https://business.facebook.com/latest/composer');

    // TikTok - Abrir para que el usuario suba y pegue
    console.log('-> Abriendo TikTok...');
    const ttPage = await context.newPage();
    await ttPage.goto('https://www.tiktok.com/creator-center/upload?from=upload');

    // LinkedIn - Abrir para que el usuario suba y pegue
    console.log('-> Abriendo LinkedIn...');
    const liPage = await context.newPage();
    await liPage.goto('https://www.linkedin.com/feed/');

    console.log('\n=== COPYS LISTOS PARA COPIAR Y PEGAR ===');
    console.log('----------------------------------------');
    console.log('LINKEDIN:\n' + copys.linkedin);
    console.log('----------------------------------------');
    console.log('TIKTOK (Usa hashtags virales):\n' + copys.tiktok);
    console.log('----------------------------------------');
    console.log('META (Facebook/Instagram):\n' + copys.meta);
    console.log('----------------------------------------');
    console.log('\nEl Agente te ha dejado los textos aquí en la consola y las pestañas abiertas.');
    console.log('Solo arrastra tu video y pega el texto correspondiente.');

  } catch (error) {
    console.error('❌ Error:', error.message);
  }
})();
