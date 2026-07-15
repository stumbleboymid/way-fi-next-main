const { createClient } = require('@supabase/supabase-js');
const { exec } = require('child_process');
const path = require('path');

// Usamos las variables de entorno de tu proyecto local
require('dotenv').config({ path: path.resolve(__dirname, '../.env.local') });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error("❌ Faltan credenciales de Supabase en .env.local");
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

console.log('📡 [Agente 016 - Listener] Conectado a Supabase. Esperando órdenes de trabajo...');

// 1. Verificar trabajos pendientes que se quedaron atorados (opcional)
async function checkPendingJobs() {
  const { data, error } = await supabase
    .from('agent_jobs')
    .select('*')
    .eq('status', 'PENDING');
  
  if (data && data.length > 0) {
    console.log(`Encontrados ${data.length} trabajos pendientes. Ejecutando el más antiguo...`);
    processJob(data[0]);
  }
}

// 2. Suscribirse a nuevos trabajos en tiempo real
supabase
  .channel('custom-all-channel')
  .on(
    'postgres_changes',
    { event: 'INSERT', schema: 'public', table: 'agent_jobs', filter: "status=eq.PENDING" },
    (payload) => {
      console.log('🚨 ¡NUEVA ORDEN DE TRABAJO RECIBIDA!');
      processJob(payload.new);
    }
  )
  .subscribe();

// 3. Procesar el trabajo
async function processJob(job) {
  console.log(`⚙️ Procesando trabajo ID: ${job.id}`);
  console.log(`Tipo: ${job.job_type} | Prompt: "${job.prompt}"`);

  // Marcar como "En proceso"
  await supabase.from('agent_jobs').update({ status: 'PROCESSING' }).eq('id', job.id);

  if (job.job_type === 'GENERATE_VIDEO') {
    const scriptPath = path.resolve(__dirname, 'viral-agent.js');
    
    // Ejecutar el Agente de Playwright con el prompt recibido
    const command = `node "${scriptPath}" "${job.prompt}"`;
    
    console.log(`🚀 Lanzando Playwright...`);
    exec(command, async (error, stdout, stderr) => {
      if (error) {
        console.error(`❌ Error en Playwright: ${error.message}`);
        await supabase.from('agent_jobs').update({ status: 'FAILED', result_metadata: { error: error.message, stderr } }).eq('id', job.id);
        return;
      }
      
      console.log(`✅ Playwright finalizado exitosamente.`);
      console.log(stdout);
      
      // Marcar como completado
      await supabase.from('agent_jobs').update({ status: 'COMPLETED' }).eq('id', job.id);
      
      // NOTA: Aquí podrías enviar un mensaje de vuelta a Evolution API avisando que el video está listo.
    });
  } else {
    console.log(`Tipo de trabajo desconocido: ${job.job_type}`);
    await supabase.from('agent_jobs').update({ status: 'FAILED', result_metadata: { error: 'Unknown job_type' } }).eq('id', job.id);
  }
}

// Arrancar
checkPendingJobs();