# Hockey Plus — Estado del proyecto (28/12/2026)

## Resumen
Sitio web independiente de comunidad de hockey sobre césped en Argentina. Funciona 100% local sin backend. Verificado con Playwright (35 pruebas pasando).

## Cómo ejecutar localmente
1. Abrir terminal en `C:\Users\RMATS\hockey-plus-proyecto`
2. Doble-clic en `iniciar.bat` (Windows) o `iniciar.ps1` (PowerShell)
   - O manualmente: `python -m http.server 8000` y abrir `http://localhost:8000`
3. El servidor levanta y abre el navegador automáticamente

## Estructura del proyecto
```
hockey-plus-proyecto/
├── index.html              # Resultados + selector de provincia
├── club.html               # Detalle de un club (?id=&provincia=) — NUEVO
├── division.html           # Detalle de una división (?provincia=&division=)
├── goleo.html              # Estadísticas de goleo por división — NUEVO
├── noticia.html            # Detalle de noticia (?id=&provincia=)
├── noticias.html           # Listado de noticias
├── buscador.html           # Buscar partidos por club
├── calendario.html         # Partidos agrupados por fecha
├── clubes.html             # Directorio de clubes
├── galeria.html            # Galería con filtros
├── sumate.html             # Inscripción a clubes (?club=)
├── contacto.html           # Formulario de contacto
├── sobre.html              # Sobre nosotros e independencia
├── iniciar.bat / iniciar.ps1  # Launchers Windows
├── DESPLIEGUE.md           # Cómo subir a hosting (GitHub Pages, Netlify, Vercel)
├── inject-seo.mjs          # Script SEO (ya ejecutado)
├── test-playwright.mjs     # 35 pruebas automatizadas
├── manifest.json           # PWA manifest
├── sw.js                   # Service Worker (offline)
├── sitemap.xml / robots.txt # SEO
├── css/style.css           # Estilos
├── js/app.js               # Lógica unificada (todas las páginas)
├── data/
│   ├── buenos-aires.json   # 8 divisiones
│   ├── cordoba.json        # 2 divisiones
│   ├── santa-fe.json       # 2 divisiones
│   ├── mendoza.json        # 2 divisiones — NUEVO
│   ├── clubes.json         # 11 clubes con contacto
│   └── noticias.json       # 5 noticias
├── icons/                  # PWA iconos: 8 PNG generados (72–512 px) + og-image.png ✅
├── screenshots/            # Capturas PWA: mobile-1.png + desktop-1.png generadas ✅
├── scripts/                # Scripts de generación de assets (gen-pwa-assets.mjs, gen-pwa-screenshots.mjs)
```

## Cómo probar con Playwright
```bash
cd C:\Users\RMATS\hockey-plus-proyecto
python -m http.server 8000 &
node test-playwright.mjs
```
Deben pasar 35/35 pruebas sin errores.

## Datos actuales
- **Provincias**: Buenos Aires, Córdoba, Santa Fe, Mendoza (4)
- **Divisiones**: 14 totales (8 en BA, 2 en Córdoba, 2 en Santa Fe, 2 en Mendoza)
- **Clubes**: 11 en `data/clubes.json`
- **Noticias**: 5 en `data/noticias.json`
- **Temporada**: 2026

## Qué falta por hacer (próximos pasos)

### ✅ Completado (esta sesión)
1. **Generar íconos PNG** para la PWA desde `icons/icon.svg` (72, 96, 128, 144, 152, 192, 384, 512 px) + `og-image.png` (1200×630)
2. **Capturas de pantalla PWA** (`screenshots/mobile-1.png` 390×844, `screenshots/desktop-1.png` 1280×720)
3. **Agregar provincia Mendoza**: `data/mendoza.json` con 2 divisiones, opción en `<select>` de los 11 HTMLs, registro en `PROVINCIAS` de `js/app.js`
4. **Página por club**: `club.html?id=...` con detalle completo y partidos del club
5. **Conectar formularios a backend real** (Formspree): `contacto.html` y `sumate.html` ya tienen `action` con endpoint de Formspree y `js/app.js` envía via `fetch`. **Pendiente:** crear cuenta en [formspree.io](https://formspree.io), obtener los IDs de endpoint y reemplazarlos en los HTML (`TU_ID_FORMULARIO_CONTACTO` y `TU_ID_FORMULARIO_SUMAte`).
6. **Estadísticas de goleo**: `goleo.html` con tabla de máximos anotadores por división (GF, GC, DG, promedio por partido). Funciones `calcularGoleadores()` y `renderGoleadores()` en `js/app.js`. Enlace en el nav de todas las páginas.

### Medio plazo
7. **Temporadas anteriores**: 2025, 2024 para comparar.

### Técnico / despliegue
8. **Subir a hosting**: GitHub Pages (gratis), Netlify o Vercel. Ver `DESPLIEGUE.md`
9. **Configurar dominio propio** (opcional): agregar archivo `CNAME` con `hockey-plus.com.ar`
10. **Exportar CSV/JSON**: que los usuarios descarguen los resultados.

## Comandos útiles
```bash
# Levantar servidor local
python -m http.server 8000

# Ejecutar pruebas Playwright
node test-playwright.mjs

# Generar assets PWA (íconos + capturas)
node scripts/gen-pwa-assets.mjs
node scripts/gen-pwa-screenshots.mjs

# Inyectar SEO (solo si se agregan páginas nuevas)
node inject-seo.mjs

# Validar JSON de datos
node -e "JSON.parse(require('fs').readFileSync('data/mendoza.json','utf8')); console.log('OK')"
```

## Notas de diseño
- Colores: verde cancha (`--accent: #0b7655`), modo oscuro soportado
- Tipografía: Barlow Condensed (títulos), DM Sans (cuerpo)
- Independiente: no afiliado a AHBA (se aclara en cada página)
- Formato de fecha en JSON: `"25 oct"` (día + mes abreviado)

## Archivos de memoria
- Este archivo: `hockey.md`
- Memoria del sistema: `C:\Users\RMATS\.claude\projects\C--Users-RMATS\memory\` (vacía, no se ha usado)

---

Última modificación: 28/12/2026. Todo verificado con Playwright ✅
