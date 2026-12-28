# Íconos de la PWA (Hockey Plus)

Este carpeta contiene los íconos necesarios para que la web se pueda instalar como aplicación móvil (PWA).

## Archivos necesarios

| Archivo | Tamaño | Uso |
|---------|--------|-----|
| `icon.svg` | Plantilla SVG | Ícono base (vectorial, editable) |
| `icon-72.png` | 72×72 | Ícono pequeño |
| `icon-96.png` | 96×96 | Ícono de navegador |
| `icon-128.png` | 128×128 | Ícono de tienda |
| `icon-144.png` | 144×144 | Ícono de Android |
| `icon-152.png` | 152×152 | Ícono de iOS |
| `icon-192.png` | 192×192 | Ícono de instalación |
| `icon-384.png` | 384×384 | Ícono grande |
| `icon-512.png` | 512×512 | Ícono de pantalla de inicio |
| `og-image.png` | 1200×630 | Imagen para compartir en redes (Open Graph) |

## Cómo generar los PNG

Desde `icon.svg`, usá cualquier conversor SVG → PNG (ej. [svgtopng.com](https://svgtopng.com) o ImageMagick):

```bash
# Con ImageMagick (si lo tenés instalado)
convert -background none -resize 512x512 icon.svg icon-512.png
convert -background none -resize 192x192 icon.svg icon-192.png
# ... repetir para cada tamaño
```

O usá un editor gráfico (Figma, Illustrator, Inkscape) para exportar cada tamaño.

## Imagen Open Graph

`og-image.png` (1200×630 px) se usa cuando compartís el link en WhatsApp, Facebook o Twitter. Podés crear una imagen con el logo H+ y el texto "Resultados de hockey sobre césped en Argentina".
