// Tarifas del cotizador. VALORES DE EJEMPLO: en la fase 2 Leo los edita desde Sanity.
// Precios en pesos argentinos. "perCm2" se multiplica por el área (ancho × alto en cm).

export interface QuoteMaterial { name: string; perCm2: number }
export interface QuoteService {
  id: string;
  name: string;
  /** Tarifa de máquina por cm² antes del factor de detalle. */
  machinePerCm2: number;
  materials: QuoteMaterial[];
}
export interface QuoteOption { id: string; name: string; hint?: string }
export interface QuoteRates {
  services: QuoteService[];
  details: (QuoteOption & { factor: number })[];
  finishes: (QuoteOption & { perCm2: number; swatch: string })[];
  extras: (QuoteOption & { price: number; per: 'unit' | 'order' })[];
  deliveries: (QuoteOption & { price: number })[];
  /** Fracción de la tarifa de máquina que se cobra (ajuste fino). */
  machineFactor: number;
  minimumOrder: number;
  /** Escalones de descuento por cantidad, de mayor a menor. */
  volumeDiscounts: { minQty: number; rate: number }[];
}

export const quoteRates: QuoteRates = {
  services: [
    {
      id: 'corte-laser', name: 'Corte láser', machinePerCm2: 4,
      materials: [
        { name: 'MDF 3 mm', perCm2: 3 }, { name: 'MDF 5,5 mm', perCm2: 4.5 },
        { name: 'Fibrofácil crudo', perCm2: 2.5 }, { name: 'Acrílico 3 mm', perCm2: 9 },
        { name: 'Terciado 4 mm', perCm2: 5 }
      ]
    },
    {
      id: 'grabado-laser', name: 'Grabado láser', machinePerCm2: 7,
      materials: [
        { name: 'Madera (la traés vos)', perCm2: 0 }, { name: 'Cuero', perCm2: 0 },
        { name: 'Vidrio', perCm2: 0 }, { name: 'Mate o calabaza', perCm2: 0 },
        { name: 'Acero inoxidable', perCm2: 0 }
      ]
    },
    {
      id: 'corte-cnc', name: 'Corte CNC', machinePerCm2: 6,
      materials: [
        { name: 'MDF 18 mm', perCm2: 9 }, { name: 'Pino', perCm2: 8 },
        { name: 'Eucalipto', perCm2: 11 }, { name: 'PVC espumado', perCm2: 10 },
        { name: 'Aluminio', perCm2: 22 }
      ]
    },
    {
      id: 'tallado-cnc', name: 'Tallado CNC', machinePerCm2: 10,
      materials: [
        { name: 'Pino', perCm2: 8 }, { name: 'Eucalipto', perCm2: 11 },
        { name: 'Algarrobo', perCm2: 18 }, { name: 'MDF 18 mm', perCm2: 9 }
      ]
    }
  ],
  details: [
    { id: 'simple', name: 'Simple', hint: 'Formas y letras grandes', factor: 1 },
    { id: 'media', name: 'Media', hint: 'Logos y textos chicos', factor: 1.4 },
    { id: 'detallada', name: 'Detallada', hint: 'Calados finos y fotos', factor: 1.9 }
  ],
  finishes: [
    { id: 'natural', name: 'Natural', perCm2: 0, swatch: '#E2CBA8' },
    { id: 'barniz', name: 'Lijado y barniz', perCm2: 2, swatch: '#C99A66' },
    { id: 'encerado', name: 'Encerado', perCm2: 1.5, swatch: '#D2AE80' },
    { id: 'pintado-1', name: 'Pintado de un color', perCm2: 3, swatch: '#7E8F6C' },
    { id: 'pintado-multi', name: 'Pintado multicolor', perCm2: 5.5, swatch: '#B5653A' }
  ],
  extras: [
    { id: 'armado', name: 'Armado y pegado', price: 400, per: 'unit' },
    { id: 'diseno', name: 'Diseño desde cero', price: 15000, per: 'order' },
    { id: 'regalo', name: 'Packaging de regalo', price: 900, per: 'unit' }
  ],
  deliveries: [
    { id: 'retiro', name: 'Retiro en Monte Grande', price: 0 },
    { id: 'amba', name: 'Envío a CABA o AMBA', price: 7500 },
    { id: 'interior', name: 'Envío al interior', price: 14000 }
  ],
  machineFactor: 0.6,
  minimumOrder: 8000,
  volumeDiscounts: [{ minQty: 50, rate: 0.15 }, { minQty: 10, rate: 0.08 }]
};
