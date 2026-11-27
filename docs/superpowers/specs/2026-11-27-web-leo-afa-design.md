# Web Leo AFA — Documento de diseño

Fecha: 2026-11-27 · Boceto aprobado: https://claude.ai/artifact/T3xgQRp9hGrSw6gUeNf8N4 (v3)

## Intención

Leo AFA es un taller familiar de corte y grabado láser y CNC en Monte Grande (Esteban Echeverría, Buenos Aires). La web existe para que un cliente con una idea **pida una pieza a medida** (foco principal) y, en segundo lugar, compre piezas de **stock y saldos**. El canal de cierre es WhatsApp (y teléfono).

## Objetivos

- Acción principal: cotizador interactivo → mensaje armado por WhatsApp.
- Botones de WhatsApp y teléfono siempre visibles (flotante en escritorio, barra fija en celular).
- PageSpeed 95+ en celular; SEO local (Monte Grande, zona sur, AMBA).
- Catálogo compatible con Meta (feed de productos + Pixel).
- Administrable por Leo sin tocar código (Sanity, fase 2).
- Escalable: pagos (Mercado Pago), blog, más secciones y productos.

## No objetivos (fase 1)

- Carrito y pagos online (fase 4; el botón queda marcado "fase 2" en la ficha).
- Cuentas de cliente.

## Anti‑objetivos

- Que se vea como plantilla o industrial.
- Que el toque argentino tape productos de otros estilos (debe servir para cualquier pieza).
- Páginas pesadas: nada de frameworks de UI en el cliente.

## Restricciones

- Stack elegido por el cliente: **Astro + Sanity, hosting en Cloudflare**.
- Español rioplatense con voseo. Moneda ARS, formato `es-AR`. Teléfonos +54 11.
- Imágenes de muestra (IA) en `muestras/`; se reemplazan por fotos reales.

## Enfoques considerados

1. **Astro + Sanity + Cloudflare (elegido por el cliente).** HTML estático, JS solo en el cotizador; panel Sanity gratuito; pagos se suman con funciones de Cloudflare.
2. Next.js + Sanity: más pesado para PageSpeed; útil sólo si fuera una tienda grande.
3. WordPress + WooCommerce: panel conocido, pero lento y con mantenimiento.

## Sistema visual (v3 aprobado)

- Colores: kraft `#E8D9BF` (fondo), hueso `#F6EEE1` (superficies), algarrobo `#2B1D14` (texto/oscuro), quemado `#6B3A1E` (acción), tierra `#4A3726` (texto secundario), arena `#D3BC98` / `#CDB38C` (fondos de foto, líneas), celeste `#A9C3D3` (un solo bloque: cotizador), oro viejo `#C9A77C` (guarda sobre oscuro). WhatsApp `#25D366` con texto `#0B1F12`.
- Tipografías: Caprasimo (títulos, peso único 400) + Figtree (texto 400/500/700, itálica 400). Autoalojadas.
- Firma: franja **guarda pampa** (SVG) como separador; sello circular "hecho a mano en Monte Grande" que gira lento (se detiene con `prefers-reduced-motion`); foto principal en arco con marco de madera.
- Sin mayúsculas sostenidas en etiquetas, sin flechas en botones, sin tipografía mono.

## Estructura del sitio

- `/` Inicio: portada, guarda, "Recién salido del taller" (collage), "Qué hacemos" (filas), bloque celeste del cotizador, "Conocé a Leo", reseñas, "De la idea a tu casa" (3 pasos), "Listos para llevar", preguntas, pie.
- `/cotizador` 7 pasos: técnica, material (depende de técnica), medida y cantidad, nivel de detalle, terminación, extras, entrega. Muestra desglose, descuento por cantidad, total, precio por unidad y vista a escala. Botón "Enviar por WhatsApp" arma el mensaje.
- `/servicios/[slug]` una página SEO por técnica (corte-laser, grabado-laser, corte-cnc, tallado-cnc).
- `/listos-para-llevar` catálogo con filtros por categoría y "solo saldos".
- `/listos-para-llevar/[slug]` ficha de producto con galería, pedir por WhatsApp, datos estructurados `Product`.
- `/feeds/meta.xml` feed RSS 2.0 con espacio de nombres `g:` para el catálogo de Meta.
- `sitemap`, `robots.txt`, datos estructurados `LocalBusiness` (Monte Grande).

## Lógica del cotizador (tarifas editables)

Total = máx(mínimo, material + máquina + terminación + extras − descuento) + envío, donde por cantidad `q` y área `a = ancho × alto` (cm²):
material = a × precioMaterial × q · máquina = a × tarifaTécnica × factorDetalle × q × 0,6 · terminación = a × precioTerminación × q · extras: por unidad o fijo · descuento = (material+máquina+terminación) × (15 % si q ≥ 50; 8 % si q ≥ 10). Valores de ejemplo hasta que Leo cargue los reales (fase 2 desde Sanity).

## Fases

1. **Front estático en Astro** con contenido en archivos locales (`src/data`), con la misma forma que tendrá en Sanity. ← este plan
2. Sanity: esquemas (producto, servicio, trabajo, reseña, tarifas, ajustes del sitio) y lectura en build; webhook de publicación → rebuild.
3. Cloudflare Pages + dominio + Search Console + Pixel de Meta.
4. Mercado Pago.

## Lo que queda a criterio del constructor

Nombres internos de componentes, estructura de CSS, detalles de accesibilidad y de responsive siguiendo el boceto.
