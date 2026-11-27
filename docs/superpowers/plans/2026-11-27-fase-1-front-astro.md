# Fase 1 — Front estático en Astro: plan de implementación

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Sitio estático en Astro, fiel al boceto v3, con cotizador funcional, catálogo, fichas, páginas de servicio, SEO local y feed de Meta.

**Architecture:** Astro genera HTML estático. El contenido vive en `src/data/*.ts` con tipos que replican los futuros esquemas de Sanity. La lógica pura (cotizador, enlaces de WhatsApp, feed) vive en `src/lib/` y se prueba con Vitest. El único JS del cliente es el cotizador (script vanilla).

**Tech Stack:** Astro 7, @astrojs/sitemap, Vitest, TypeScript, CSS propio (sin framework), fuentes autoalojadas (@fontsource).

**Spec:** `docs/superpowers/specs/2026-11-27-web-leo-afa-design.md`

## Global Constraints

- Español rioplatense con voseo; `lang="es-AR"`; precios `Intl.NumberFormat('es-AR')` con prefijo `$ `.
- Paleta y tipografías exactamente como en el spec (sección Sistema visual).
- Sin mayúsculas sostenidas, sin flechas en botones, sin mono.
- Imágenes con `astro:assets` (`<Image>`/`<Picture>`), formato WebP/AVIF, `width`/`height` siempre, `loading="lazy"` salvo la portada (`fetchpriority="high"`).
- Sin dependencias de UI en el cliente. JS total en `/` = 0 KB (excepto el sello CSS).
- Teléfono y WhatsApp salen de `src/data/site.ts` (un solo lugar).

## Review Focus

- Medidas vacías, cero o negativas en el cotizador: deben tratarse como 1, nunca `NaN` ni `$ NaN`.
- Cambio de técnica cuando el material elegido no existe en la nueva: vuelve al primer material.
- Texto con acentos, comillas o `&` en nombres de producto: el mensaje de WhatsApp va codificado y el feed XML escapado.
- Producto sin precio (a consultar): no entra al feed de Meta y la ficha muestra "Consultar precio".
- Celular de 360 px: sin scroll horizontal, barra fija de Llamar/WhatsApp sin tapar el pie.

---

### Task 1: Proyecto Astro, estilos base y layout

**Files:**
- Create: `package.json`, `astro.config.mjs`, `tsconfig.json`, `.gitignore`, `public/robots.txt`, `public/favicon.svg`
- Create: `src/styles/global.css` (tokens en `:root`, reset, tipografía, utilidades `.wrap`, `.btn`, `.btn--wa`)
- Create: `src/data/site.ts`, `src/layouts/Base.astro`, `src/components/{Header,Footer,Guarda,WhatsAppFab,MobileBar,Seo}.astro`

**Interfaces:**
- Produces: `site: { name, phoneDisplay, phoneE164, whatsappE164, address, locality, region, hours: string[], socials: {name,url}[], url }`
- Produces: `<Base title description image? schema?>` con slot; incluye Header, Footer, FAB y barra móvil.

- [ ] Step 1: `npm create astro` mínimo + `@astrojs/sitemap`, `@fontsource/caprasimo`, `@fontsource/figtree`, `vitest`.
- [ ] Step 2: Implementar layout y componentes según boceto.
- [ ] Step 3: `npm run build` → sin errores.
- [ ] Step 4: Commit `feat: base del sitio en Astro con layout y estilos`.

### Task 2: Lógica del cotizador (TDD)

**Files:**
- Create: `src/data/quote-rates.ts`, `src/lib/quote.ts`, `src/lib/whatsapp.ts`
- Test: `src/lib/quote.test.ts`, `src/lib/whatsapp.test.ts`

**Interfaces:**
- Produces: `computeQuote(input: QuoteInput, rates: QuoteRates): QuoteResult` con `QuoteInput = { serviceId, materialIndex, width, height, qty, detailIndex, finishIndex, extras: string[], deliveryIndex }` y `QuoteResult = { material, machine, finish, extras, discount, discountRate, delivery, total, perUnit, materialName, serviceName }`.
- Produces: `formatARS(n: number): string` → `"$ 12.345"`.
- Produces: `waLink(phoneE164: string, text: string): string` → `https://wa.me/<digits>?text=<encoded>`; `quoteMessage(input, result, rates): string`.

- [ ] Step 1: Tests: caso base 30×20, MDF 3 mm, 10 u., simple, natural, retiro → material 18000, máquina 14400, descuento 2592, total 29808. Ancho `''`/`0`/`-5` → tratado como 1. Mínimo 8000 aplica. q=50 → 15 %. Envío suma después del mínimo. `waLink` codifica `&` y acentos.
- [ ] Step 2: Correr `npx vitest run` → falla.
- [ ] Step 3: Implementar.
- [ ] Step 4: `npx vitest run` → pasa.
- [ ] Step 5: Commit `feat: lógica del cotizador y enlaces de WhatsApp`.

### Task 3: Inicio

**Files:** `src/pages/index.astro`, `src/data/{services,works,products,faqs,reviews}.ts`, `src/assets/muestras/*.webp`, `src/components/{ProductCard,Sello}.astro`

- [ ] Implementar todas las secciones del boceto v3 con imágenes optimizadas; JSON-LD `LocalBusiness`.
- [ ] Build y commit `feat: página de inicio`.

### Task 4: Cotizador (página)

**Files:** `src/pages/cotizador.astro`, `src/scripts/cotizador.ts`

- [ ] Formulario accesible (fieldset/legend, radios reales estilizados como pastillas, checkboxes para extras) que funciona sin JS como formulario de contacto; el script usa `computeQuote` y actualiza resumen, vista a escala y enlace de WhatsApp.
- [ ] Build y commit `feat: página del cotizador`.

### Task 5: Catálogo, fichas y servicios

**Files:** `src/pages/listos-para-llevar/index.astro`, `src/pages/listos-para-llevar/[slug].astro`, `src/pages/servicios/[slug].astro`

- [ ] Catálogo con filtros (`<details>` + checkboxes y script mínimo), ficha con JSON-LD `Product` y "Consultar precio" si `price` es `null`, páginas de servicio con sus trabajos y FAQ.
- [ ] Build y commit `feat: catálogo, fichas y servicios`.

### Task 6: Feed de Meta, SEO técnico y verificación

**Files:** `src/lib/meta-feed.ts`, `src/lib/meta-feed.test.ts`, `src/pages/feeds/meta.xml.ts`

- [ ] Test: producto sin precio excluido; `&` escapado; campos `g:id g:title g:description g:link g:image_link g:price ("12345.00 ARS") g:availability g:condition g:brand`.
- [ ] Implementar y probar; revisar sitemap y robots.
- [ ] Medir con Lighthouse (celular) en build local; objetivo 95+ en las 4 categorías.
- [ ] Commit `feat: feed de Meta y SEO técnico`, push a la rama.
