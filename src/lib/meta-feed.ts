// Feed de productos para el catálogo de Meta (Facebook/Instagram Shopping).
// Formato RSS 2.0 con el espacio de nombres g: que Meta acepta.

export interface FeedItem {
  id: string;
  title: string;
  description: string;
  link: string;
  imageLink: string;
  /** Precio en ARS; `null` = consultar (se excluye del feed). */
  price: number | null;
  inStock: boolean;
  brand: string;
  category: string;
}

export interface FeedChannel { title: string; link: string; description: string }

export function escapeXml(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');
}

export function buildMetaFeed(channel: FeedChannel, items: FeedItem[]): string {
  const e = escapeXml;
  const body = items
    .filter((i) => i.price !== null)
    .map((i) => `    <item>
      <g:id>${e(i.id)}</g:id>
      <g:title>${e(i.title)}</g:title>
      <g:description>${e(i.description)}</g:description>
      <g:link>${e(i.link)}</g:link>
      <g:image_link>${e(i.imageLink)}</g:image_link>
      <g:price>${(i.price as number).toFixed(2)} ARS</g:price>
      <g:availability>${i.inStock ? 'in stock' : 'out of stock'}</g:availability>
      <g:condition>new</g:condition>
      <g:brand>${e(i.brand)}</g:brand>
      <g:product_type>${e(i.category)}</g:product_type>
    </item>`)
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0">
  <channel>
    <title>${e(channel.title)}</title>
    <link>${e(channel.link)}</link>
    <description>${e(channel.description)}</description>
${body}
  </channel>
</rss>
`;
}
