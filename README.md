# Leo AFA — web del taller

Web de Leo AFA, taller de corte y grabado láser y CNC en Monte Grande (Buenos Aires). Hecha con [Astro](https://astro.build); se publicará en Cloudflare Pages y el contenido pasará a Sanity en la fase 2.

## Comandos

| Comando | Qué hace |
| --- | --- |
| `npm install` | Instala dependencias |
| `npm run dev` | Servidor local en http://localhost:4321 |
| `npm run build` | Genera el sitio en `dist/` |
| `npm test` | Corre las pruebas (cotizador, WhatsApp, feed de Meta) |

## Dónde se edita cada cosa (hasta que esté Sanity)

- Teléfono, WhatsApp, dirección, horarios, redes: `src/data/site.ts`
- Tarifas del cotizador: `src/data/quote-rates.ts`
- Productos de "Listos para llevar": `src/data/products.ts` (con `price: null` muestra "Consultar" y no entra al feed de Meta)
- Servicios: `src/data/services.ts` · Trabajos de la portada: `src/data/works.ts` · Preguntas: `src/data/faqs.ts`
- Fotos: `src/assets/muestras/` (se optimizan solas al compilar)

## Documentación

- Diseño: `docs/superpowers/specs/2026-11-27-web-leo-afa-design.md`
- Plan fase 1: `docs/superpowers/plans/2026-11-27-fase-1-front-astro.md`
- Feed para el catálogo de Meta: `/feeds/meta.xml`
