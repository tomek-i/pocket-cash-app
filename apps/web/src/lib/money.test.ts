import { describe, expect, it } from 'vitest'
import { formatMoney, formatMoneyTotals } from './money'

describe('formatMoneyTotals', () => {
  it('uses the plain symbol when everything is in the default currency', () => {
    const totals = [{ currency: 'AUD', amount: 1000 }]
    expect(formatMoneyTotals(totals, 'AUD')).toBe(formatMoney(1000, 'AUD'))
  })

  it('tells currencies that share a symbol apart', () => {
    const totals = [
      { currency: 'AUD', amount: 1000 },
      { currency: 'USD', amount: 500 },
    ]
    const [aud, usd] = formatMoneyTotals(totals, 'AUD').split(' + ')
    expect(aud).toContain('AUD')
    expect(usd).toContain('USD')
  })

  it('reads as zero without totals', () => {
    expect(formatMoneyTotals([], 'AUD')).toBe(formatMoney(0, 'AUD'))
  })

  it('names a single currency that is not the default', () => {
    expect(formatMoneyTotals([{ currency: 'USD', amount: 500 }], 'AUD')).toContain('USD')
  })
})
