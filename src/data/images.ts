// Fotos de muestra (generadas con IA). Se reemplazan por fotos reales del taller.
import asado from '../assets/muestras/muestra-01.webp';
import matera from '../assets/muestras/muestra-02.webp';
import futbol from '../assets/muestras/muestra-03.webp';
import aluminio from '../assets/muestras/muestra-04.webp';
import buenosAires from '../assets/muestras/muestra-05.webp';
import reloj from '../assets/muestras/muestra-06.webp';
import lampara from '../assets/muestras/muestra-07.webp';
import picada from '../assets/muestras/muestra-08.webp';
import agenda from '../assets/muestras/muestra-09.webp';
import miHogar from '../assets/muestras/muestra-10.webp';

export const img = { asado, matera, futbol, aluminio, buenosAires, reloj, lampara, picada, agenda, miHogar };
export type ImageKey = keyof typeof img;
