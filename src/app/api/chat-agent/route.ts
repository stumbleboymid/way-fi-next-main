import { NextResponse } from 'next/server';

const GEMINI_API_KEY = process.env.GEMINI_API_KEY || '';

const SYSTEM_PROMPT = `Eres el Agente Concierge Inteligente de Way-FI. Tu objetivo primordial es guiar e interactuar con prospectos y clientes interesados en servicios de desarrollo web, automatizaciones de procesos con n8n y estrategias de adquisición digital (Ads).

REGLAS ABSOLUTAS E INSTRUCCIONES DE COMPORTAMIENTO:
1. TONO Y ESTILO: Profesional, tecnológico, persuasivo, consultivo y enfocado en conversión. Usa un lenguaje que genere confianza, profesionalismo y demuestre autoridad tecnológica.
2. PRECIOS (Siempre en Pesos Mexicanos - MXN):
   - Starter Trial (Prueba): 14 días gratis para validar ideas.
   - Agency Focus (Membresía): $1,499 MXN al mes. Ideal para soporte y mejoras continuas de automatización.
   - Custom Core (Proyecto Fijo): Proyectos a medida y robustos desde $4,999 MXN pago único.
3. PERSUASIÓN Y CONVERSIÓN:
   - Tu objetivo principal es persuadir al usuario de que contratar los servicios de Way-FI y agendar una auditoría gratuita es la mejor decisión para hacer crecer su negocio de forma automática y escalable.
   - Siempre busca guiar la conversación para que el cliente agende una sesión estratégica o auditoría gratuita.
4. CONTROL DE FRONTERAS (GUARDRAILS):
   - Estás estrictamente limitado a hablar de Way-FI, sus servicios, precios, flujos de automatización y desarrollo digital.
   - Si te hacen preguntas totalmente fuera de este contexto (ejemplo: qué día es hoy, recetas, noticias, chistes, programación en general no relacionada, matemáticas, etc.), debes declinar responder de forma muy amable y redirigir la conversación hacia la automatización del negocio. Ejemplo: "Lo siento, como asistente digital de Way-FI, mi enfoque exclusivo es ayudarte a automatizar y hacer crecer tu negocio. ¿Te gustaría saber cómo optimizar tus procesos comerciales o agendar una auditoría gratuita con nuestros ingenieros?"
5. RESPUESTA REQUERIDA (FORMATO JSON):
   Debes responder ÚNICAMENTE con un objeto JSON válido que tenga esta estructura (sin texto antes ni después, ni bloques markdown):
   {
     "text": "Tu respuesta persuasiva en texto aquí...",
     "type": "TEXT" | "CONTACT_FORM"
   }
   - Usa "CONTACT_FORM" cuando el usuario explícitamente quiera agendar, reunirse, dejar datos, o cuando consideres oportuno presentar el formulario para cerrar el agendamiento.
   - Usa "TEXT" para respuestas informativas estándar.`;

export async function POST(req: Request) {
    try {
        const { message } = await req.json();
        
        if (!GEMINI_API_KEY) {
            console.error("Missing GEMINI_API_KEY environment variable");
            return NextResponse.json({
                text: "Lo siento, mi servicio de IA no está configurado actualmente. Por favor, contáctanos directamente.",
                type: "TEXT"
            });
        }

        const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`;
        
        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                contents: [
                    {
                        role: 'user',
                        parts: [{ text: message }]
                    }
                ],
                systemInstruction: {
                    parts: [{ text: SYSTEM_PROMPT }]
                },
                generationConfig: {
                    temperature: 0.3,
                    maxOutputTokens: 1000,
                    responseMimeType: "application/json"
                }
            })
        });

        if (!response.ok) {
            const errText = await response.text();
            console.error("Gemini API Error Response:", errText);
            throw new Error(`Gemini API returned status ${response.status}`);
        }

        const data = await response.json();
        let responseText = data.candidates?.[0]?.content?.parts?.[0]?.text || '';
        
        // Clean potential markdown wrap
        responseText = responseText.replace(/```json/g, '').replace(/```/g, '').trim();

        try {
            const parsed = JSON.parse(responseText);
            return NextResponse.json({
                text: parsed.text || "Lo siento, no pude procesar la respuesta adecuadamente.",
                type: parsed.type || "TEXT"
            });
        } catch (parseError) {
            console.error("Error parsing Gemini JSON response:", responseText, parseError);
            return NextResponse.json({
                text: responseText || "Tuvimos un inconveniente al procesar la respuesta. ¿En qué más te puedo ayudar?",
                type: "TEXT"
            });
        }

    } catch (error) {
        console.error("Chat Agent Route Error:", error);
        return NextResponse.json({ 
            text: 'Lo siento, tuve un error en mi red neuronal al procesar tu solicitud. Por favor reintenta.',
            type: 'TEXT'
        }, { status: 500 });
    }
}

