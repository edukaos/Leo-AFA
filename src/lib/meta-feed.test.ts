import { describe, expect, it } from 'vitest';
import { buildMetaFeed, type FeedItem } from './meta-feed';

const item: FeedItem = {
  id: 'tabla-asado', title: 'Tabla “Asado” & más', description: 'Grabada <a láser>',
  link: 'https://leoafa.com.ar/listos-para-llevar/tabla-asado', imageLink: 'https://leoafa.com.ar/_astro/a.jpg',
  price: 12345, inStock: true, brand: 'Leo AFA', category: 'Cocina y asado'
};

describe('buildMetaFeed', () => {
  const xml = buildMetaFeed({ title: 'Leo AFA', link: 'https://leoafa.com.ar', description: 'Catálogo' }, [
    item,
    { ...item, id: 'sin-precio', price: null },
    { ...item, id: 'agotado', inStock: false }
  ]);

  it('declara RSS 2.0 con el namespace de Google', () => {
    expect(xml).toMatch(/^<\?xml version="1.0" encoding="UTF-8"\?>/);
    expect(xml).toContain('xmlns:g="http://base.google.com/ns/1.0"');
  });

  it('incluye los campos obligatorios con precio en ARS', () => {
    expect(xml).toContain('<g:id>tabla-asado</g:id>');
    expect(xml).toContain('<g:price>12345.00 ARS</g:price>');
    expect(xml).toContain('<g:availability>in stock</g:availability>');
    expect(xml).toContain('<g:condition>new</g:condition>');
    expect(xml).toContain('<g:brand>Leo AFA</g:brand>');
    expect(xml).toContain('<g:image_link>https://leoafa.com.ar/_astro/a.jpg</g:image_link>');
  });

  it('escapa caracteres especiales', () => {
    expect(xml).toContain('<g:title>Tabla “Asado” &amp; más</g:title>');
    expect(xml).toContain('Grabada &lt;a láser&gt;');
  });

  it('excluye productos sin precio', () => {
    expect(xml).not.toContain('<g:id>sin-precio</g:id>');
  });

  it('marca los agotados como out of stock', () => {
    expect(xml).toMatch(/<g:id>agotado<\/g:id>[\s\S]*?<g:availability>out of stock<\/g:availability>/);
  });
});
