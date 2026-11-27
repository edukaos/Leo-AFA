// Datos generales del taller. En la fase 2 salen del documento "Ajustes del sitio" de Sanity.
// Todo lo que está entre corchetes es un dato pendiente que tiene que pasar Leo.

export interface SiteSettings {
  name: string;
  url: string;
  tagline: string;
  phoneDisplay: string;
  phoneE164: string;
  whatsappE164: string;
  whatsappGreeting: string;
  address: string;
  locality: string;
  region: string;
  postalCode: string;
  hours: string[];
  socials: { name: string; url: string }[];
}

export const site: SiteSettings = {
  name: 'Leo AFA',
  url: 'https://leoafa.com.ar',
  tagline: 'Corte, grabado y tallado láser y CNC en Monte Grande',
  phoneDisplay: '11 XXXX-XXXX',
  phoneE164: '+5491100000000',
  whatsappE164: '+5491100000000',
  whatsappGreeting: '¡Hola Leo! Te escribo desde la web.',
  address: '[Dirección del taller]',
  locality: 'Monte Grande',
  region: 'Buenos Aires',
  postalCode: '1842',
  hours: ['[Lunes a viernes, 9 a 18 h]', '[Sábados, 9 a 13 h]'],
  socials: [
    { name: 'Instagram', url: 'https://instagram.com/' },
    { name: 'Facebook', url: 'https://facebook.com/' },
    { name: 'TikTok', url: 'https://tiktok.com/' }
  ]
};
