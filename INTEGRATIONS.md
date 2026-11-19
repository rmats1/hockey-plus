# Herramientas, skills y conectores de Hockey Plus

Inventario revisado el 19 de noviembre de 2026. Las skills y los plugins de Antigravity ayudan al agente durante el desarrollo; no son dependencias que se ejecuten dentro de la aplicación.

## Stack integrado en la aplicación

| Herramienta | Estado | Uso |
| --- | --- | --- |
| Next.js 16 / App Router | Instalado y validado | Estructura y renderizado de la aplicación |
| React 19 | Instalado y validado | Componentes e interactividad |
| TypeScript | Instalado y validado | Tipado estático (`npm run typecheck`) |
| Tailwind CSS 4 | Instalado y validado | Estilos y diseño responsive |
| Lucide React | Instalado | Iconografía |
| ESLint | Instalado y validado | Calidad de código (`npm run lint`) |
| Firebase Authentication | Pendiente de proyecto | Registro e inicio de sesión |
| Cloud Firestore | Pendiente de proyecto | Persistencia de perfiles, plantel y comunidad |
| Firebase Hosting / App Hosting | Para la etapa de despliegue | Publicación de la aplicación |

La aplicación todavía utiliza datos locales de demostración. No se instaló el SDK de Firebase ni se declaró una conexión remota activa todavía.

## Skills incorporadas al proyecto

Las skills se encuentran en `.agents/skills/` y su procedencia quedó registrada en `skills-lock.json`. Así viajan junto al repositorio y están disponibles para el equipo.

### Firebase web y backend

- `firebase-basics`
- `firebase-auth-basics`
- `firebase-firestore`
- `firebase-hosting-basics`
- `firebase-app-hosting-basics`
- `firebase-security-rules-auditor`
- `firestore-rules-creation`

### Capacidades opcionales ya disponibles

- `firebase-ai-logic-basics`
- `firebase-analytics`
- `firebase-data-connect`
- `firebase-remote-config-basics`
- `extension-to-functions-codebase`

### Para otros tipos de aplicación, no necesarias ahora

- `firebase-crashlytics`: orientada principalmente a aplicaciones móviles nativas.
- `xcode-project-setup`: solo para proyectos iOS/Xcode.

Se consultó el catálogo oficial de Google. Las skills necesarias para el stack elegido ya estaban instaladas; no hizo falta agregar otro catálogo.

## Plugins de Antigravity instalados globalmente

Estos plugins están disponibles en la máquina, pero no todos deben utilizarse en Hockey Plus:

| Plugin | Decisión para este proyecto |
| --- | --- |
| `firebase` | Utilizar: coincide con el backend definido |
| `google-cloud-developer` | Disponible como documentación complementaria |
| `gemini-api` | Disponible; no integrar IA sin una funcionalidad definida |
| `coderabbit` | Opcional para revisión de PR; requiere configuración de servicio |
| `auth0` | No instalar en la app: duplicaría Firebase Auth |
| `base44` | No utilizar: duplicaría el backend elegido |
| `android-cli-plugin` | No necesario para esta aplicación web |
| `google-antigravity-sdk` | No necesario para la aplicación actual |
| `harness-antigravity` | No necesario; GitHub Actions cubre CI actualmente |

## Conectores MCP

| Conector | Situación comprobada |
| --- | --- |
| Gemini API Docs | Configurado por plugin y cargado en la sesión de auditoría; el servidor respondió |
| Firebase MCP | Configuración global válida (`npx -y firebase-tools@latest mcp`); requiere reiniciar Antigravity para cargarlo |
| Developer Knowledge | Declarado por plugins de Google; no estaba expuesto en la sesión |
| Harness | Declarado por su plugin; no estaba expuesto y no es necesario para el proyecto |
| Supabase | Existe en la configuración global, pero no estaba activo ni se utilizará como backend de Hockey Plus |

No se modificaron ni eliminaron conectores globales existentes.

## Otros enlaces externos

Instagram, Facebook, X y WhatsApp están integrados como enlaces externos. No existe una integración con sus APIs ni un conector MCP para esas redes.

## GitHub, backup y automatización

- Repositorio privado: https://github.com/rmats1/hockey-plus
- Rama principal: `main`
- Remoto local: `origin`
- CI: `.github/workflows/ci.yml` ejecuta instalación limpia, ESLint, TypeScript y build de producción.
- Dependabot: `.github/dependabot.yml` propone actualizaciones semanales de npm y GitHub Actions.
- Antes del primer commit se comprobó que no hubiera archivos de entorno, claves privadas ni credenciales con formatos conocidos.

## Decisiones pendientes

1. Reiniciar Antigravity para cargar Firebase MCP.
2. Elegir entre el proyecto Firebase existente `hockeybuenosaires-web` o crear uno exclusivo para Hockey Plus.
3. Identificar la edición y ubicación de Firestore antes de instalar dependencias o escribir reglas.
4. Integrar Firebase Auth y Firestore sin cambiar la separación entre los perfiles de Jugador y Cuerpo Técnico.
5. Elegir Firebase Hosting o App Hosting cuando se defina el despliegue y la necesidad de SSR.
