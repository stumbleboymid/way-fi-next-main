## 🚀 Inicio Rápido

### 1. Configuración de Entorno
Copia el archivo de ejemplo y rellena tus credenciales:
```bash
cp .env.example .env.local
```

### 2. Instalación y Ejecución
```bash
npm install
npm run dev
```

## 🏗️ Arquitectura
Este sistema utiliza **Next.js 15** con App Router y **Supabase** como backend principal.
- **Backend:** Supabase Auth, Database y Storage.
- **Seguridad:** Todas las credenciales sensibles se gestionan mediante variables de entorno.
- **Integración:** Webhooks personalizados para notificaciones de WhatsApp.

## 🔒 Seguridad
Siguiendo los estándares de la **Consultoría TI**:
- Las claves públicas de Supabase se exponen solo con el prefijo `NEXT_PUBLIC_`.
- Las claves privadas y tokens de Vercel/Webhooks se mantienen estrictamente en el lado del servidor.
