import type { ImageKey } from './images';

export interface Service {
  slug: string;
  name: string;
  /** Texto corto para la fila de "Qué hacemos". */
  summary: string;
  /** Título SEO de la página del servicio. */
  seoTitle: string;
  intro: string;
  materials: string[];
  uses: string[];
  image: ImageKey;
  gallery: ImageKey[];
  quoteServiceId: string;
}

export const services: Service[] = [
  {
    slug: 'corte-laser', name: 'Corte láser', quoteServiceId: 'corte-laser',
    summary: 'Formas, letras y piezas caladas en MDF, fibrofácil, madera y acrílico.',
    seoTitle: 'Corte láser a medida en Monte Grande',
    intro: 'Cortamos piezas con precisión de décimas de milímetro: letras, carteles, cajas, souvenirs y cuadros en capas. Ideal para series y para piezas con mucho detalle.',
    materials: ['MDF 3 y 5,5 mm', 'Fibrofácil', 'Terciado', 'Acrílico', 'Cartón'],
    uses: ['Carteles y letras', 'Cuadros en capas', 'Souvenirs y llaveros', 'Cajas y packaging'],
    image: 'buenosAires', gallery: ['buenosAires', 'lampara', 'miHogar']
  },
  {
    slug: 'grabado-laser', name: 'Grabado láser', quoteServiceId: 'grabado-laser',
    summary: 'Nombres, logos y dibujos en madera, cuero, mates, vidrio y metal.',
    seoTitle: 'Grabado láser personalizado en Monte Grande',
    intro: 'Grabamos nombres, fechas, logos e ilustraciones sobre casi cualquier superficie. Podés traer tu objeto o elegir uno nuestro.',
    materials: ['Madera', 'Cuero', 'Mates y calabazas', 'Vidrio', 'Acero inoxidable'],
    uses: ['Regalos personalizados', 'Regalos empresariales', 'Tablas y utensilios', 'Agendas y billeteras'],
    image: 'agenda', gallery: ['agenda', 'asado', 'matera']
  },
  {
    slug: 'corte-cnc', name: 'Corte CNC', quoteServiceId: 'corte-cnc',
    summary: 'Piezas grandes y gruesas en madera, PVC y aluminio: carteles, placas y muebles.',
    seoTitle: 'Corte CNC en madera, PVC y aluminio en Monte Grande',
    intro: 'Con el router CNC cortamos piezas grandes y materiales gruesos que el láser no alcanza: placas, muebles, carteles corpóreos y estructuras.',
    materials: ['MDF 18 mm', 'Pino', 'Eucalipto', 'PVC espumado', 'Aluminio'],
    uses: ['Carteles corpóreos', 'Muebles y estantes', 'Placas y trofeos', 'Piezas para emprendimientos'],
    image: 'aluminio', gallery: ['aluminio', 'picada', 'reloj']
  },
  {
    slug: 'tallado-cnc', name: 'Tallado CNC', quoteServiceId: 'tallado-cnc',
    summary: 'Relieves en madera maciza para cuadros, carteles de campo, relojes y tablas.',
    seoTitle: 'Tallado CNC en madera maciza en Monte Grande',
    intro: 'Tallamos relieves y bajorrelieves en madera maciza. Es la técnica para carteles de campo, relojes, tablas de picada y cuadros con volumen.',
    materials: ['Pino', 'Eucalipto', 'Algarrobo', 'MDF 18 mm'],
    uses: ['Carteles de campo', 'Relojes', 'Tablas de picada', 'Cuadros en relieve'],
    image: 'futbol', gallery: ['futbol', 'reloj', 'picada']
  }
];
