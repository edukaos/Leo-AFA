import type { ImageKey } from './images';
export interface Work { title: string; caption: string; image: ImageKey; alt: string }
export const works: Work[] = [
  { title: 'Lámpara Patagonia', caption: 'Corte láser en capas, con luz cálida', image: 'lampara', alt: 'Lámpara de madera con paisaje patagónico en capas iluminadas' },
  { title: 'Reloj tango', caption: 'Tallado CNC', image: 'reloj', alt: 'Reloj de madera tallado con pareja de tango y bandoneón' },
  { title: 'Agenda gaucha', caption: 'Grabado láser en cuero', image: 'agenda', alt: 'Agenda de cuero grabada con gaucho a caballo en la pampa' },
  { title: 'Picada argentina', caption: 'Tallado y grabado', image: 'picada', alt: 'Tabla de picada tallada con compartimentos y grabado' },
  { title: 'Buenos Aires', caption: 'Corte láser en capas', image: 'buenosAires', alt: 'Cuadro de Buenos Aires con Obelisco y edificios en capas de madera' }
];
