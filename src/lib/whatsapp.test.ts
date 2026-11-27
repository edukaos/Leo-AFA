import { describe, expect, it } from 'vitest';
import { waLink } from './whatsapp';

describe('waLink', () => {
  it('deja solo los dígitos del teléfono', () => {
    expect(waLink('+54 9 11 0000-0000', 'Hola')).toBe('https://wa.me/5491100000000?text=Hola');
  });

  it('codifica acentos, saltos de línea y &', () => {
    const url = waLink('+5491100000000', 'Tabla “Picada” & mate\nañá');
    expect(url).toBe(
      'https://wa.me/5491100000000?text=' + encodeURIComponent('Tabla “Picada” & mate\nañá')
    );
    expect(url).not.toContain('&');
  });

  it('omite el texto si viene vacío', () => {
    expect(waLink('+5491100000000', '')).toBe('https://wa.me/5491100000000');
  });
});
