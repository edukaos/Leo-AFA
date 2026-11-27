import type { APIRoute } from 'astro';
import { getImage } from 'astro:assets';
import { products } from '../../data/products';
import { img } from '../../data/images';
import { site } from '../../data/site';
import { buildMetaFeed } from '../../lib/meta-feed';

export const GET: APIRoute = async () => {
  const items = await Promise.all(
    products.map(async (p) => {
      const image = await getImage({ src: img[p.images[0]], width: 1080, format: 'jpg' });
      return {
        id: p.slug,
        title: p.name,
        description: p.description,
        link: `${site.url}/listos-para-llevar/${p.slug}`,
        imageLink: new URL(image.src, site.url).href,
        price: p.price,
        inStock: p.stock > 0,
        brand: site.name,
        category: p.category
      };
    })
  );
  const xml = buildMetaFeed({ title: site.name, link: site.url, description: site.tagline }, items);
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
