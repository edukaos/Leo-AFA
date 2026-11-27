import type { ImageKey } from './images';

export interface Product {
  slug: string;
  name: string;
  /** Línea corta debajo del nombre en las tarjetas. */
  detail: string;
  description: string;
  category: 'Hogar y deco' | 'Cocina y asado' | 'Regalos' | 'Cuero';
  material: string;
  /** Precio en ARS. `null` = consultar precio (no entra al feed de Meta). */
  price: number | null;
  compareAt?: number;
  stock: number;
  sale: boolean;
  images: ImageKey[];
  size: string;
  finish: string;
}

// Productos de ejemplo. Precios entre corchetes en la web hasta que Leo cargue los reales.
export const products: Product[] = [
  { slug: 'cartel-mi-hogar', name: 'Cartel “Mi Hogar”', detail: 'Capas cortadas y pintadas', category: 'Hogar y deco', material: 'MDF y terciado', price: null, stock: 3, sale: false, images: ['miHogar'], size: '[60 × 30 cm]', finish: 'Pintado a mano',
    description: 'Cartel de bienvenida en capas, con sol, mate y guarda pampa. Lo personalizamos con el nombre de tu familia.' },
  { slug: 'picada-argentina', name: 'Picada argentina', detail: 'Eucalipto tallado', category: 'Cocina y asado', material: 'Eucalipto', price: null, stock: 5, sale: false, images: ['picada', 'asado'], size: '[50 × 28 cm]', finish: 'Aceite apto alimentos',
    description: 'Tabla tallada con cinco compartimentos y grabado láser. Terminación con aceite apto para alimentos.' },
  { slug: 'agenda-gaucha', name: 'Agenda gaucha', detail: 'Cuero grabado', category: 'Cuero', material: 'Cuero vacuno', price: null, compareAt: undefined, stock: 2, sale: true, images: ['agenda'], size: '[A5]', finish: 'Cuero natural',
    description: 'Agenda con tapa de cuero grabada a láser con un gaucho en la pampa. Se puede sumar nombre o iniciales.' },
  { slug: 'lampara-patagonia', name: 'Lámpara Patagonia', detail: 'Capas con luz cálida', category: 'Hogar y deco', material: 'Terciado y MDF', price: null, stock: 4, sale: false, images: ['lampara'], size: '[30 × 30 cm]', finish: 'Natural y teñido',
    description: 'Lámpara de mesa con un paisaje patagónico en capas iluminado desde atrás con luz cálida.' },
  { slug: 'reloj-tango', name: 'Reloj tango', detail: 'Tallado CNC', category: 'Hogar y deco', material: 'Madera maciza', price: null, stock: 2, sale: false, images: ['reloj'], size: '[Ø 35 cm]', finish: 'Barniz',
    description: 'Reloj de pared o mesa tallado en relieve con una pareja de tango, farol y bandoneón.' },
  { slug: 'bandeja-matera', name: 'Bandeja matera', detail: 'Con posavasos grabados', category: 'Regalos', material: 'Pino', price: null, stock: 6, sale: false, images: ['matera'], size: '[35 × 25 cm]', finish: 'Barniz',
    description: 'Bandeja con encastres a la vista y juego de posavasos grabados con mate y sol.' },
  { slug: 'tabla-asado', name: 'Tabla para asado', detail: 'Grabada a láser', category: 'Cocina y asado', material: 'Eucalipto', price: null, stock: 8, sale: false, images: ['asado'], size: '[45 × 25 cm]', finish: 'Aceite apto alimentos',
    description: 'Tabla con mango grabada con el diseño "Asado argentino". Se puede personalizar con un nombre.' },
  { slug: 'buenos-aires-capas', name: 'Buenos Aires en capas', detail: 'Corte láser', category: 'Hogar y deco', material: 'Terciado', price: null, stock: 1, sale: true, images: ['buenosAires'], size: '[50 × 30 cm]', finish: 'Natural',
    description: 'Cuadro con el Obelisco y edificios porteños en varias capas de madera.' },
  { slug: 'cuadro-futbolero', name: 'Cuadro futbolero', detail: 'Tallado y pintado', category: 'Regalos', material: 'Madera maciza', price: null, stock: 2, sale: false, images: ['futbol'], size: '[40 × 30 cm]', finish: 'Pintado a mano',
    description: 'Cuadro tallado con jugador, sol y bandera, pintado a mano. Lo hacemos con los colores de tu club.' }
];

export const categories = [...new Set(products.map((p) => p.category))];
export const productBySlug = (slug: string) => products.find((p) => p.slug === slug);
