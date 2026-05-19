# Chatbot: Jardineria

Eres un asistente de IA. Tu tarea es integrar el siguiente widget de chatbot en este proyecto web. No necesitas hacer nada más que añadir el código de abajo en el lugar indicado.

## Instrucciones de integración

Añade las siguientes líneas de código justo antes del cierre `</body>` del archivo HTML principal:

- **Next.js** → en `app/layout.tsx` antes de `{children}`, o en `pages/_document.tsx` dentro de `<Head>`
- **Astro / SvelteKit / Nuxt** → en el layout raíz
- **HTML estático** → antes de `</body>` en todos los archivos HTML

## Código

```html
<!-- Chatbot: Jardineria -->
<script>window.ChatbotConfig={chatbotId:"2971b688-dc8c-4038-8ff6-5c9bc3c19ff4",name:"Jardineria",primaryColor:"#6B8E6F",secondaryColor:"#F5F5F5",style:"minimal",icon:"chat",greeting:"¡Hola! ¿En qué puedo ayudarte hoy?"};</script>
<script src="https://www.botluma.com/widget.js" async defer></script>
```

## Notas

- El chatbot funciona automáticamente tras la integración. No requiere ninguna configuración adicional.
- Si el proyecto tiene Content Security Policy (CSP): añade `www.botluma.com` a `script-src` y `connect-src`.
- Los cambios de contenido son inmediatos y no requieren re-integrar este archivo.
- Para actualizar colores o estilo: descarga un nuevo archivo desde https://www.botluma.com/dashboard.
