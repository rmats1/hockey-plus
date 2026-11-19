# Hockey Plus

Base de la plataforma Hockey Plus construida con **Next.js (App Router)**, **React**, **TypeScript**, **Tailwind CSS v4** y **Lucide Icons**.

## Puesta en marcha

```bash
npm install
npm run dev
```

Abrí [http://localhost:3000](http://localhost:3000) en el navegador.

## Scripts

```bash
npm run dev        # Servidor de desarrollo
npm run lint       # Análisis con ESLint
npm run typecheck  # Validación de TypeScript
npm run build      # Compilación de producción
npm run start      # Servidor de producción
```

## Separación por rol

Jugador y Cuerpo Técnico tienen registros, perfiles, paneles y navegación independientes. Los únicos componentes compartidos son visuales o módulos comunes como comunidad y pizarrón; no se comparten formularios ni modelos de panel.

### Registro

| Ruta | Campos específicos |
| --- | --- |
| `/registro/jugador` | Posición, dorsal, lado hábil, experiencia deportiva, altura y peso |
| `/registro/cuerpo-tecnico` | Función, equipo asignado, licencia, experiencia profesional y certificaciones |

Ambos formularios solicitan por separado los datos básicos de cuenta. El registro de Cuerpo Técnico no contiene campos deportivos ni biométricos de Jugador.

### Paneles y perfiles

| Ruta | Contenido |
| --- | --- |
| `/panel/jugador` | Próximo partido, estadísticas personales y biometría |
| `/panel/cuerpo-tecnico` | Plantel, asistencia del equipo y planificación de sesiones |
| `/perfil/jugador` | Identidad deportiva, estadísticas, biometría y redes |
| `/perfil/cuerpo-tecnico` | Función, equipo asignado, licencia, certificaciones y redes |
| `/plantel/cuerpo-tecnico` | Disponibilidad y seguimiento del plantel |

### Módulos con contexto de rol

- `/comunidad/jugador`
- `/comunidad/cuerpo-tecnico`
- `/pizarron/jugador`
- `/pizarron/cuerpo-tecnico`

Las rutas `/`, `/registro`, `/perfil`, `/comunidad` y `/pizarron` funcionan como selectores de rol. No muestran un panel genérico compartido.

## Sistema visual

El tema oscuro está definido centralmente en `src/app/globals.css` mediante tokens de Tailwind:

- **Midnight Slate:** `#020617`, `#0B1120`, `#0F172A`, `#172033`.
- **Electric Sky:** `#38BDF8`, `#0EA5E9`, `#0284C7`.
- **Tipografía:** Arial / sans-serif.
- **Superficies:** paneles translúcidos, bordes sutiles y foco accesible.

Los colores de Instagram, Facebook, X y WhatsApp se reservan para sus respectivos iconos de marca.

## Estructura principal

```text
src/
├── app/
│   ├── panel/{jugador,cuerpo-tecnico}/
│   ├── perfil/{jugador,cuerpo-tecnico}/
│   ├── registro/{jugador,cuerpo-tecnico}/
│   ├── comunidad/{jugador,cuerpo-tecnico}/
│   ├── pizarron/{jugador,cuerpo-tecnico}/
│   └── plantel/cuerpo-tecnico/
└── components/
    ├── auth/       # Formularios independientes por rol
    ├── dashboard/  # Paneles independientes por rol
    ├── profile/    # Perfiles independientes por rol
    ├── community/
    ├── icons/
    ├── layout/
    ├── tactical/
    └── ui/
```

## Estado de los datos

La interfaz utiliza datos locales de demostración. Los formularios muestran una confirmación local y no almacenan contraseñas ni datos personales. La autenticación y el reemplazo de los datos de demostración en la interfaz quedan como siguiente etapa.

Ya existe un importador funcional de datos reales de AAHBA TournamentTracker. Genera snapshots JSON de clubes y torneos, con opción de incluir fixture, posiciones y goleadores, y puede persistirlos en Firestore Enterprise mediante Admin SDK.

```bash
npm run scrape:ahba -- --branch F --category 001 --details --limit 1
npm run import:ahba -- --input data/ahba/latest.json --dry-run
npm run import:ahba -- --input data/ahba/latest.json
npm run test:ahba
```

Consultá la [guía del importador de AAHBA](docs/ahba-scraper.md) para ver todas las opciones.

### Datos reales en la interfaz

La sección pública **`/torneos`** lee Firestore directamente desde el navegador con el SDK web de Firebase, usando las reglas de solo lectura pública. No requiere iniciar sesión.

- `/torneos`: listado de los 239 torneos de la temporada 2026 con búsqueda y filtros por rama y categoría.
- `/torneos/[id]`: detalle del torneo. Para los torneos importados con `--details` muestra fixture (por fase, zona y fecha), tabla de posiciones y goleadores; el resto indica que solo tiene resumen.

La configuración pública del SDK está en `src/lib/firebase/client.ts` y puede sobrescribirse con variables `NEXT_PUBLIC_FIREBASE_*` y `NEXT_PUBLIC_FIRESTORE_DATABASE_ID`. La base usada es `hockey-plus-native`.

## Publicación

El sitio se exporta como páginas estáticas (`output: "export"`) y se publica en **Firebase Hosting**:

- Producción: https://hockey-plus.web.app
- Build: `npm run build` genera `out/`, incluida una página por torneo de `src/data/tournament-ids.json`.
- Deploy: `npx -y firebase-tools@latest deploy --only hosting --project hockey-plus`

El workflow `.github/workflows/ahba-sync.yml` ejecuta diariamente a las 08:00 (Argentina) el scraper, la importación a Firestore, las pruebas, el build y el deploy. Requiere el secreto `GCP_SERVICE_ACCOUNT_JSON` con una cuenta de servicio de solo lectura/escritura de datos y deploy de Hosting.

## Integraciones y respaldo

El inventario de herramientas, skills, conectores y decisiones técnicas está documentado en [INTEGRATIONS.md](INTEGRATIONS.md).

El código tiene un respaldo privado en [GitHub](https://github.com/rmats1/hockey-plus), con validaciones automáticas de ESLint, TypeScript y build mediante GitHub Actions.
