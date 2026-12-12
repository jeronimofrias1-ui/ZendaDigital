# Zenda Digital — sitio web

Sitio estático (HTML + CSS + un poco de JavaScript). No necesita servidor ni base de datos, así que se puede publicar gratis con GitHub Pages.

## Archivos

| Archivo | Qué es |
|---|---|
| `index.html` | Página principal (versión 2, con inicio interactivo) |
| `motion.js` | Animaciones con Motion (motion.dev): entrada del inicio, tarjetas en cascada, respuesta al tocar botones. Se carga desde jsDelivr; si no carga, la página se ve igual |
| `inicio.js` | El teléfono del inicio: mensajes por rubro, caso real y números que cuentan |
| `libro.html`, `libro.css`, `libro.js` | Versión libro: la web como un libro de 8 dobles páginas en 3D que se pasan con flechas, arrastrando o con el teclado |
| `version-1.html` | Versión anterior de la página principal, para comparar |
| `inmobiliarias.html`, `salud.html`, `muebles.html` | Páginas por rubro |
| `style.css` | Todo el diseño: colores, tipografías, espacios |
| `script.js` | Número de WhatsApp, mensajes del teléfono, selector de casos y formulario |
| `assets/` | Logos de Zenda y fotos de los socios |
| `_generar_rubros.py` | Opcional: regenera las 3 páginas de rubro desde un solo lugar |

## Antes de publicar

1. **WhatsApp:** en `script.js`, reemplazá `[NÚMERO]` por el número con código de país, sin espacios ni signos (ej.: `5493871234567`). El formulario arma el mensaje y abre WhatsApp con esos datos.
2. **Costo por consulta de cada caso (opcional):** en `index.html`, dentro de cada tarjeta de Resultados, agregá `<p class="costo-linea">Cada consulta le costó USD 2,80</p>`.
3. **Mensajes de ejemplo del teléfono:** se editan al principio de `inicio.js`.

## Publicar en GitHub Pages

1. Creá un repositorio nuevo en GitHub (por ejemplo `zenda-web`).
2. Subí todos estos archivos a la raíz del repositorio (botón **Add file → Upload files**, arrastrás la carpeta y **Commit changes**).
3. Andá a **Settings → Pages**. En **Source** elegí **Deploy from a branch**, rama `main`, carpeta `/ (root)`, y guardá.
4. En uno o dos minutos la página queda en `https://TU-USUARIO.github.io/zenda-web/`.

### Dominio propio (opcional)

En **Settings → Pages → Custom domain** escribí el dominio (ej.: `zendadigital.com.ar`) y en el proveedor del dominio creá los registros DNS que GitHub indica. Después activá **Enforce HTTPS**.
