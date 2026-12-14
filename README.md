# Página de propiedades de don César

Sitio estático (HTML, CSS y JavaScript, sin compilación) para mostrar casas, sitios, parcelas, departamentos y locales en venta y arriendo.

## Archivos

| Archivo | Qué es |
|---|---|
| `index.html` | El sitio: portada con buscador, listado con filtros, ficha de cada propiedad, sección para quienes quieren vender o arrendar, y contacto. |
| `js/config.js` | Nombre, teléfono, WhatsApp, correo y presentación del corredor. Los datos marcados `PENDIENTE` se muestran como "Por completar". |
| `js/propiedades.js` | La lista de propiedades. |
| `admin.html` | Editor para agregar o cambiar propiedades sin tocar código; genera un `propiedades.js` nuevo. |
| `fotos/` | Fotos de las propiedades, una carpeta por propiedad (ej. `fotos/casa-costanera/1.jpg`). |

## Agregar o cambiar una propiedad

1. Abrir `admin.html` en el sitio publicado (o en el computador).
2. Editar, guardar y tocar **Descargar archivo**.
3. Subir las fotos a `fotos/<código>/` y reemplazar `js/propiedades.js` en GitHub.
4. Vercel publica el cambio solo.

Si una propiedad no tiene fotos, el sitio muestra una ilustración según su tipo.

## Publicación

Pensado para Vercel como sitio estático, con un subdominio de solvea.cl apuntado por CNAME a `cname.vercel-dns.com` (el DNS de solvea.cl está en Cloudflare).
