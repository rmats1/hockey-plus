# Importador de datos AAHBA

El comando `scrape:ahba` lee la API pública utilizada por [AAHBA TournamentTracker](https://tournamenttracker.buenosaireshockey.ar/) y genera un snapshot JSON local. No modifica la fuente ni necesita una cuenta de usuario.

## Uso

Desde la raíz de `hockey-plus`:

```bash
# Metadatos de clubes y todos los torneos de la temporada actual
npm run scrape:ahba

# Una prueba acotada con fixture, posiciones y goleadores
npm run scrape:ahba -- --branch F --category 001 --details --limit 1

# Todas las competencias de Primera Masculino de 2026, con detalle
npm run scrape:ahba -- --season 2026 --branch M --category 011 --details

# Elegir otra salida
npm run scrape:ahba -- --branch F --category 001 --output data/ahba/primera-femenina.json
```

La salida predeterminada es `data/ahba/latest.json`. El directorio está excluido de Git porque los snapshots son datos regenerables, no código fuente.

## Opciones

| Opción | Descripción |
| --- | --- |
| `--season <id\|año>` | Temporada; por defecto, la marcada como actual por AAHBA |
| `--federation <id>` | Federación; por defecto, la primera disponible |
| `--branch <F\|M\|all>` | Rama; por defecto, todas |
| `--category <id\|all>` | Categoría; por defecto, todas las que tienen torneos |
| `--details` | Agrega fixture, posiciones, fair play y goleadores de cada torneo |
| `--limit <n>` | Limita la cantidad de torneos para pruebas controladas |
| `--output <ruta>` | Cambia el archivo de salida |

## Comportamiento

- Descubre la URL del bundle vigente y la configuración pública del cliente para tolerar cambios de despliegue de AAHBA.
- Usa la API estructurada en vez de selectores HTML.
- Reintenta errores de red, límites de frecuencia y respuestas del servidor.
- Descarga detalles con concurrencia limitada a tres solicitudes.
- Escribe el snapshot de forma atómica para no dejar archivos incompletos.
- Falla sin publicar un snapshot si alguna descarga solicitada no se completa.

Las variables `AHBA_SOURCE_URL`, `AHBA_API_URL` y `AHBA_API_PASSPHRASE` permiten sobrescribir la configuración descubierta. No se guardan credenciales en el repositorio ni se exponen valores en los logs.

## Pruebas

```bash
npm run test:ahba
```

Las pruebas unitarias no acceden a la red.

## Persistencia en Firestore

El proyecto usa la base Enterprise Native Mode `hockey-plus-native` en `southamerica-east1`. Los documentos se organizan así:

- `clubs/{clubId}`: datos públicos del club.
- `tournaments/{tournamentId}`: resumen y, cuando se solicitó `--details`, fases, partidos, posiciones y goleadores.
- `importRuns/{importId}`: estado, fecha, filtros y cantidades de cada importación.

Los IDs son estables, por lo que repetir una importación actualiza los mismos documentos en vez de duplicarlos. No se eliminan documentos que dejen de aparecer en una fuente. Cada documento se valida antes de escribir y se rechaza si supera los 900 KB.

### Validación local sin credenciales

```bash
npm run import:ahba -- --input data/ahba/smoke.json --dry-run
```

### Importación real

Con Application Default Credentials configuradas:

```bash
npm run import:ahba -- --input data/ahba/smoke.json
```

O con una clave de cuenta de servicio almacenada fuera del repositorio:

```bash
npm run import:ahba -- --input data/ahba/smoke.json --service-account "C:\ruta\privada\service-account.json"
```

También se pueden definir `FIREBASE_PROJECT_ID`, `FIRESTORE_DATABASE_ID` y `FIREBASE_SERVICE_ACCOUNT_PATH` en `.env.local`. Los archivos `.env*` y las claves locales de cuentas de servicio están excluidos de Git.

La importación registra una ejecución, escribe en lotes de hasta 400 documentos, verifica una lectura de muestra y marca la ejecución como completada o fallida. Las reglas de cliente permiten únicamente lectura de los datos deportivos públicos; las escrituras se realizan exclusivamente con Admin SDK.

### Verificación realizada

El 19 de noviembre de 2026 se importó `data/ahba/smoke.json` a `hockey-plus-native` con Application Default Credentials. Se verificaron en Firestore:

- 141 documentos en `clubs`.
- `tournaments/00000329` correspondiente a Damas A.
- 182 partidos y 144 goleadores en el detalle del torneo.
- La ejecución `u5fHaw7giStueMuoxJ7u` con estado `completed` y 142 documentos escritos.

Después se importó el resumen de los 239 torneos de 2026 y el detalle completo de **Primera Femenino** (`primera-femenina.json`):

- 33 torneos con detalle: 4.254 partidos, 594 filas de posiciones y 4.043 goleadores.
- Ejecución `7CHl6EsTmIT4g8V4voLI` con 174 documentos escritos.

La sección pública `/torneos` se verificó en Chrome de escritorio y en viewport móvil de 390 px: listado, fixture, posiciones y goleadores sin errores de consola.
