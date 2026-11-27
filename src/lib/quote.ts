import type { QuoteRates } from '../data/quote-rates';

export interface QuoteInput {
  serviceId: string;
  materialIndex: number;
  width: number;
  height: number;
  qty: number;
  detailIndex: number;
  finishIndex: number;
  extras: string[];
  deliveryIndex: number;
}

export interface QuoteResult {
  serviceName: string;
  materialName: string;
  detailName: string;
  finishName: string;
  deliveryName: string;
  extraNames: string[];
  width: number;
  height: number;
  qty: number;
  material: number;
  machine: number;
  finish: number;
  extras: number;
  discountRate: number;
  discount: number;
  delivery: number;
  total: number;
  perUnit: number;
}

/** Convierte cualquier entrada en un número entero ≥ 1 (vacío, 0, negativo o NaN → 1). */
export function positive(value: unknown): number {
  const n = Number(value);
  return Number.isFinite(n) && n >= 1 ? n : 1;
}

function pick<T>(list: T[], index: number): T {
  return list[index] ?? list[0];
}

export function computeQuote(input: QuoteInput, rates: QuoteRates): QuoteResult {
  const service = rates.services.find((s) => s.id === input.serviceId) ?? rates.services[0];
  const material = pick(service.materials, input.materialIndex);
  const detail = pick(rates.details, input.detailIndex);
  const finish = pick(rates.finishes, input.finishIndex);
  const delivery = pick(rates.deliveries, input.deliveryIndex);
  const chosenExtras = rates.extras.filter((e) => input.extras.includes(e.id));

  const width = positive(input.width);
  const height = positive(input.height);
  const qty = Math.round(positive(input.qty));
  const area = width * height;

  const materialCost = area * material.perCm2 * qty;
  const machineCost = area * service.machinePerCm2 * detail.factor * qty * rates.machineFactor;
  const finishCost = area * finish.perCm2 * qty;
  const extrasCost = chosenExtras.reduce((sum, e) => sum + (e.per === 'unit' ? e.price * qty : e.price), 0);

  const discountRate = rates.volumeDiscounts.find((d) => qty >= d.minQty)?.rate ?? 0;
  const discount = (materialCost + machineCost + finishCost) * discountRate;
  const production = Math.max(rates.minimumOrder, materialCost + machineCost + finishCost + extrasCost - discount);

  return {
    serviceName: service.name,
    materialName: material.name,
    detailName: detail.name,
    finishName: finish.name,
    deliveryName: delivery.name,
    extraNames: chosenExtras.map((e) => e.name),
    width,
    height,
    qty,
    material: materialCost,
    machine: machineCost,
    finish: finishCost,
    extras: extrasCost,
    discountRate,
    discount,
    delivery: delivery.price,
    total: production + delivery.price,
    perUnit: production / qty
  };
}

const ars = new Intl.NumberFormat('es-AR', { maximumFractionDigits: 0 });

export function formatARS(n: number): string {
  return '$ ' + ars.format(Math.round(n));
}

/** Mensaje de WhatsApp con el detalle de la cotización. */
export function quoteMessage(r: QuoteResult): string {
  const lines = [
    '¡Hola Leo! Hice una cotización en la web:',
    `• ${r.serviceName} en ${r.materialName}`,
    `• Medida: ${r.width} × ${r.height} cm, ${r.qty} ${r.qty === 1 ? 'unidad' : 'unidades'}`,
    `• Detalle: ${r.detailName}. Terminación: ${r.finishName}`
  ];
  if (r.extraNames.length) lines.push(`• Extras: ${r.extraNames.join(', ')}`);
  lines.push(`• Entrega: ${r.deliveryName}`);
  lines.push(`Estimado: ${formatARS(r.total)}`);
  lines.push('¿Me confirmás el precio y los plazos?');
  return lines.join('\n');
}
