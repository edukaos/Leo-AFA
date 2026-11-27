import { describe, expect, it } from 'vitest';
import { computeQuote, formatARS, type QuoteInput } from './quote';
import { quoteRates } from '../data/quote-rates';

const base: QuoteInput = {
  serviceId: 'corte-laser',
  materialIndex: 0,
  width: 30,
  height: 20,
  qty: 10,
  detailIndex: 0,
  finishIndex: 0,
  extras: [],
  deliveryIndex: 0
};

describe('computeQuote', () => {
  it('calcula el caso base del boceto', () => {
    const r = computeQuote(base, quoteRates);
    expect(r.material).toBe(18000);
    expect(r.machine).toBe(14400);
    expect(r.finish).toBe(0);
    expect(r.discountRate).toBe(0.08);
    expect(r.discount).toBeCloseTo(2592);
    expect(r.total).toBeCloseTo(29808);
    expect(r.perUnit).toBeCloseTo(2980.8);
    expect(r.serviceName).toBe('Corte láser');
    expect(r.materialName).toBe('MDF 3 mm');
  });

  it.each([[''], [0], [-5], [Number.NaN]])('trata una medida inválida (%s) como 1', (bad) => {
    const r = computeQuote({ ...base, width: bad as number, height: bad as number, qty: bad as number }, quoteRates);
    expect(r.width).toBe(1);
    expect(r.height).toBe(1);
    expect(r.qty).toBe(1);
    expect(Number.isFinite(r.total)).toBe(true);
  });

  it('aplica el mínimo por pedido', () => {
    const r = computeQuote({ ...base, width: 5, height: 5, qty: 1 }, quoteRates);
    expect(r.total).toBe(quoteRates.minimumOrder);
  });

  it('suma el envío después del mínimo', () => {
    const r = computeQuote({ ...base, width: 5, height: 5, qty: 1, deliveryIndex: 1 }, quoteRates);
    expect(r.total).toBe(quoteRates.minimumOrder + quoteRates.deliveries[1].price);
    expect(r.perUnit).toBe(quoteRates.minimumOrder);
  });

  it('da 15 % de descuento desde 50 unidades', () => {
    expect(computeQuote({ ...base, qty: 50 }, quoteRates).discountRate).toBe(0.15);
    expect(computeQuote({ ...base, qty: 9 }, quoteRates).discountRate).toBe(0);
  });

  it('vuelve al primer material si el índice no existe en la técnica', () => {
    const r = computeQuote({ ...base, serviceId: 'grabado-laser', materialIndex: 99 }, quoteRates);
    expect(r.materialName).toBe(quoteRates.services[1].materials[0].name);
  });

  it('cobra extras por unidad y fijos', () => {
    const r = computeQuote({ ...base, extras: ['armado', 'diseno'] }, quoteRates);
    expect(r.extras).toBe(400 * 10 + 15000);
  });

  it('usa la primera técnica si el id no existe', () => {
    expect(computeQuote({ ...base, serviceId: 'nada' }, quoteRates).serviceName).toBe('Corte láser');
  });
});

describe('formatARS', () => {
  it('formatea en pesos argentinos sin decimales', () => {
    expect(formatARS(29808)).toBe('$ 29.808');
    expect(formatARS(2980.8)).toBe('$ 2.981');
  });
});
