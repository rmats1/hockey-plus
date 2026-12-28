# 🚀 Despliegue de Hockey Plus

Tu web está lista para subir a cualquier hosting estático (gratis o pago). No necesita backend ni base de datos.

## Opción A: GitHub Pages (gratis, recomendado)

1. Creá un repositorio en GitHub llamado `hockey-plus`
2. Subí todos los archivos de la carpeta `hockey-plus-proyecto/` (excepto `test-playwright.mjs`, `inject-seo.mjs`, `server.pid` y las carpetas `node_modules/` si las hay)
3. En el repo, ve a **Settings → Pages**
4. En **Build and deployment → Source**, seleccioná **Deploy from a branch** → `main` → carpeta `/ (root)`
5. Guardá y esperá ~1 minuto
6. Tu web estará en: `https://<tu-usuario>.github.io/hockey-plus/`

### Ajuste de rutas para GitHub Pages

Si el sitio se sirve en un subdirectorio (ej. `https://usuario.github.io/hockey-plus/`), los archivos `.json` y `.html` cargan bien porque usamos rutas relativas. El service worker y el manifest también funcionan con rutas relativas (`./`).

## Opción B: Netlify (gratis, muy rápido)

1. Ve a [netlify.com](https://netlify.com) y creá una cuenta
2. Arrástrá la carpeta `hockey-plus-proyecto/` al área de "Deploy" o conectá tu repo de GitHub
3. Netlify te da una URL tipo `https://hockey-plus.netlify.app`
4. Listo, tu sitio está online con HTTPS automático

## Opción C: Vercel (gratis)

1. Ve a [vercel.com](https://vercel.com) y conectá tu repo de GitHub
2. Importá el proyecto y desplegá
3. Tu sitio estará en `https://hockey-plus.vercel.app`

## Opción D: Cualquier hosting estático

Cualquier servicio que sirva archivos HTML estáticos funciona: Firebase Hosting, Cloudflare Pages, Surge.sh, etc.

## Configuración del dominio (opcional)

Si tenés un dominio propio (ej. `hockey-plus.com.ar`):

1. En el panel de tu hosting, agregá el dominio personalizado
2. Creá un archivo `CNAME` en la raíz del proyecto con el contenido:
   ```
   hockey-plus.com.ar
   ```
3. Configurá los registros DNS de tu dominio para que apunten al hosting

## ¿Qué funciona después del despliegue?

✅ Todas las páginas (resultados, divisiones, noticias, clubes, buscador, calendario, galería, sumate, contacto, sobre)  
✅ Selector de provincia (Buenos Aires, Córdoba, Santa Fe)  
✅ Modo claro/oscuro  
✅ Diseño responsive (móvil y escritorio)  
✅ PWA: se puede instalar como app en el celular  
✅ Funciona sin conexión (Service Worker cachea los datos)  
✅ SEO: meta tags, Open Graph, sitemap.xml, structured data  
✅ Formularios simulados (listos para conectar a un backend real)

## ¿Qué NO funciona sin backend?

- El formulario de contacto envía un mensaje simulado (guarda en localStorage del navegador, no llega a ningún email real)
- Para recibir mensajes reales, conectá el formulario a un servicio como [Formspree](https://formspree.io), [Getform](https://getform.io) o tu propio backend

## Archivos que NO subir (opcional)

```
test-playwright.mjs      # Solo para pruebas locales
inject-seo.mjs           # Script de utilidad ya ejecutado
server.pid               # Archivo temporal del servidor local
node_modules/            # Si instalaste dependencias
```

## Verificación post-despliegue

Una vez online, abrí tu URL en el navegador y verificá:

1. ✅ La página carga sin errores de consola
2. ✅ Se pueden cambiar de provincia (BA, Córdoba, Santa Fe)
3. ✅ El modo oscuro se activa y se recuerda
4. ✅ En Chrome móvil, aparece la opción "Instalar app" en la barra de direcciones
5. ✅ Funciona en modo avión (los datos cargan desde caché)
