import { describe, expect, it } from 'vitest'
import {
  CANADA_LTT_PROVINCE_CODES,
  LTT_YEAR,
  NS_DEFAULT_RATE,
  LTT_WORKED_EXAMPLE,
  calculateLandTransferTax
} from './landTransferTax.js'

function expectClose (actual, expected, digits = 2) {
  expect(Number(Number(actual).toFixed(digits))).toBe(expected)
}

function calc (overrides = {}) {
  const input = { ...LTT_WORKED_EXAMPLE, ...overrides }
  if (overrides.purchasePrice != null && overrides.fairMarketValue == null) {
    input.fairMarketValue = overrides.purchasePrice
  }
  return calculateLandTransferTax(input)
}

describe('land transfer tax calculator coverage', () => {
  it('is built for 2026 and all 13 provinces and territories', () => {
    expect(LTT_YEAR).toBe(2026)
    expect(CANADA_LTT_PROVINCE_CODES).toHaveLength(13)
    for (const code of CANADA_LTT_PROVINCE_CODES) {
      const r = calc({ province: code, firstTimeBuyer: false })
      expect(r.province).toBe(code)
      expect(r.totalPayable).toBeGreaterThan(0)
    }
  })
})

describe('British Columbia PTT, FTHB and newly built home exemption', () => {
  it('matches the official $750,000 FTHB example: $13,000 PTT minus $8,000 = $5,000', () => {
    // gov.bc.ca FTHB amounts table: FMV $750,000 → PTT $13,000, exemption $8,000, payable $5,000
    const r = calc({ province: 'BC', purchasePrice: 750000, fairMarketValue: 750000, firstTimeBuyer: true, newlyBuilt: false })
    expectClose(r.taxBeforeRelief, 13000)
    expectClose(r.relief, 8000)
    expectClose(r.taxPayable, 5000)
    expectClose(r.totalPayable, 5000)
  })

  it('charges full PTT on a $750,000 resale with no exemption', () => {
    const r = calc({ province: 'BC', firstTimeBuyer: false, newlyBuilt: false })
    expectClose(r.taxPayable, 13000)
  })

  it('fully exempts a qualifying newly built home at $750,000', () => {
    const r = calc({ province: 'BC', firstTimeBuyer: false, newlyBuilt: true })
    expectClose(r.taxBeforeRelief, 13000)
    expectClose(r.relief, 13000)
    expectClose(r.taxPayable, 0)
  })

  it('uses the larger of FTHB and newly built when both qualify, and does not stack them', () => {
    const r = calc({ province: 'BC', firstTimeBuyer: true, newlyBuilt: true })
    expectClose(r.relief, 13000)
    expectClose(r.taxPayable, 0)
    expect(r.reliefRows.some((row) => /newly built/i.test(row.label) && row.amount === 13000)).toBe(true)
  })

  it('fully exempts FTHB at $500,000 and caps the exemption at $8,000 up to $835,000', () => {
    expectClose(calc({ province: 'BC', purchasePrice: 500000, fairMarketValue: 500000 }).taxPayable, 0)
    const at835 = calc({ province: 'BC', purchasePrice: 835000, fairMarketValue: 835000 })
    expectClose(at835.taxBeforeRelief, 14700)
    expectClose(at835.relief, 8000)
    expectClose(at835.taxPayable, 6700)
  })

  it('phases the FTHB exemption out between $835,000 and $860,000', () => {
    // Table: $850,000 → exemption $3,200, payable $11,800; $860,000 → $0 exemption
    const at850 = calc({ province: 'BC', purchasePrice: 850000, fairMarketValue: 850000 })
    expectClose(at850.relief, 3200)
    expectClose(at850.taxPayable, 11800)
    const at860 = calc({ province: 'BC', purchasePrice: 860000, fairMarketValue: 860000 })
    expectClose(at860.relief, 0)
    expectClose(at860.taxPayable, 15200)
  })

  it('fully exempts a newly built home at $1,100,000 and phases out to $1,150,000', () => {
    const full = calc({
      province: 'BC',
      purchasePrice: 1100000,
      fairMarketValue: 1100000,
      firstTimeBuyer: false,
      newlyBuilt: true
    })
    expectClose(full.taxBeforeRelief, 20000)
    expectClose(full.taxPayable, 0)

    const mid = calc({
      province: 'BC',
      purchasePrice: 1120000,
      fairMarketValue: 1120000,
      firstTimeBuyer: false,
      newlyBuilt: true
    })
    expectClose(mid.taxBeforeRelief, 20400)
    expectClose(mid.relief, 12240)
    expectClose(mid.taxPayable, 8160)
  })

  it('adds the further 2% on residential value over $3,000,000', () => {
    const r = calc({
      province: 'BC',
      purchasePrice: 3500000,
      fairMarketValue: 3500000,
      firstTimeBuyer: false,
      newlyBuilt: false
    })
    // 1%×200k + 2%×1.8M + 3%×1.5M + extra 2%×500k = 2,000 + 36,000 + 45,000 + 10,000
    expectClose(r.taxPayable, 93000)
  })

  it('adds 20% additional PTT for a foreign buyer in a specified area and blocks FTHB', () => {
    const r = calc({
      province: 'BC',
      firstTimeBuyer: true,
      isForeignBuyer: true,
      inSpecifiedArea: true
    })
    expectClose(r.taxPayable, 13000)
    expectClose(r.additionalTax, 150000)
    expectClose(r.totalPayable, 163000)
    expect(r.relief).toBe(0)
  })
})

describe('Ontario LTT, FTHB refund and Toronto MLTT', () => {
  it('matches the official $400,000 Ontario example of $4,475 before any refund', () => {
    const r = calc({
      province: 'ON',
      purchasePrice: 400000,
      firstTimeBuyer: false,
      inToronto: false
    })
    expectClose(r.taxBeforeRelief, 4475)
    expectClose(r.taxPayable, 4475)
  })

  it('refunds a first-time buyer up to $4,000 of Ontario LTT', () => {
    const at368 = calc({ province: 'ON', purchasePrice: 368000, firstTimeBuyer: true, inToronto: false })
    expectClose(at368.taxBeforeRelief, 3995)
    expectClose(at368.relief, 3995)
    expectClose(at368.taxPayable, 0)

    const at750 = calc({ province: 'ON', purchasePrice: 750000, firstTimeBuyer: true, inToronto: false })
    // (750,000 × 2%) − $3,525 = $11,475; refund $4,000 → $7,475
    expectClose(at750.taxBeforeRelief, 11475)
    expectClose(at750.relief, 4000)
    expectClose(at750.taxPayable, 7475)
  })

  it('adds Toronto MLTT and its $4,475 first-time rebate on a $750,000 condo', () => {
    const r = calc({ province: 'ON', purchasePrice: 750000, firstTimeBuyer: true, inToronto: true })
    // Ontario $11,475 − $4,000 = $7,475
    // Toronto MLTT on $750k (same first four brackets): $11,475 − $4,475 rebate = $7,000
    expectClose(r.taxBeforeRelief, 22950)
    expectClose(r.relief, 8475)
    expectClose(r.taxPayable, 14475)
    expectClose(r.totalPayable, 14475)
  })

  it('applies Ontario NRST at 25% and Toronto MNRST at 10% for a foreign buyer', () => {
    const r = calc({
      province: 'ON',
      purchasePrice: 750000,
      firstTimeBuyer: true,
      inToronto: true,
      isForeignBuyer: true
    })
    expect(r.relief).toBe(0)
    expectClose(r.taxPayable, 22950)
    expectClose(r.additionalTax, 750000 * 0.25 + 750000 * 0.10)
    expectClose(r.totalPayable, 22950 + 262500)
  })
})

describe('Alberta land titles fee (not a transfer tax)', () => {
  it('is $50 + $5 per $5,000 of value: $550 on $500,000 and $800 on $750,000', () => {
    const at500 = calc({ province: 'AB', purchasePrice: 500000, firstTimeBuyer: false })
    expect(at500.chargeKind).toBe('fee')
    expectClose(at500.taxPayable, 0)
    expectClose(at500.feeTotal, 550)
    expectClose(at500.totalPayable, 550)

    const at750 = calc({ province: 'AB', purchasePrice: 750000, firstTimeBuyer: false })
    expectClose(at750.feeTotal, 800)
    expectClose(at750.totalPayable, 800)
  })

  it('charges a portion of $5,000 as a full increment', () => {
    const r = calc({ province: 'AB', purchasePrice: 500001, firstTimeBuyer: false })
    expectClose(r.feeTotal, 555)
  })
})

describe('Quebec welcome tax, including Montréal', () => {
  it('uses 2026 statutory brackets outside Montréal on $750,000', () => {
    // 0.5% × 62,900 + 1% × 252,100 + 1.5% × 435,000 = 314.50 + 2,521 + 6,525
    const r = calc({ province: 'QC', purchasePrice: 750000, inMontreal: false, firstTimeBuyer: false })
    expectClose(r.taxPayable, 9360.5)
    expectClose(r.totalPayable, 9360.5)
  })

  it('uses Montréal’s 2026 higher brackets on $750,000', () => {
    // 314.50 + 2,521 + 1.5% × 237,300 + 2% × 197,700
    // = 314.50 + 2,521 + 3,559.50 + 3,954 = 10,349
    const r = calc({ province: 'QC', purchasePrice: 750000, inMontreal: true, firstTimeBuyer: false })
    expectClose(r.taxPayable, 10349)
  })

  it('taxes the higher of price and fair market value', () => {
    const r = calc({
      province: 'QC',
      purchasePrice: 700000,
      fairMarketValue: 750000,
      inMontreal: false,
      firstTimeBuyer: false
    })
    expectClose(r.taxableValue, 750000)
    expectClose(r.taxPayable, 9360.5)
  })
})

describe('worked Metro Vancouver vs Toronto vs Calgary comparison', () => {
  it('locks the $750,000 first-time-buyer numbers used on the companion post', () => {
    const vancouver = calc({
      province: 'BC',
      purchasePrice: 750000,
      fairMarketValue: 750000,
      firstTimeBuyer: true,
      newlyBuilt: false
    })
    const toronto = calc({
      province: 'ON',
      purchasePrice: 750000,
      firstTimeBuyer: true,
      inToronto: true
    })
    const calgary = calc({
      province: 'AB',
      purchasePrice: 750000,
      firstTimeBuyer: true
    })
    expectClose(vancouver.totalPayable, 5000)
    expectClose(toronto.totalPayable, 14475)
    expectClose(calgary.totalPayable, 800)
  })
})

describe('other provinces', () => {
  it('charges Manitoba 2% above $200,000 plus the 2026 electronic registration fee', () => {
    const r = calc({ province: 'MB', purchasePrice: 750000, firstTimeBuyer: false })
    expectClose(r.taxPayable, 12650)
    expectClose(r.feeTotal, 137)
    expectClose(r.totalPayable, 12787)
  })

  it('charges New Brunswick a flat 1% rounded to the nearest dollar', () => {
    const r = calc({ province: 'NB', purchasePrice: 750000, firstTimeBuyer: false })
    expectClose(r.taxPayable, 7500)
  })

  it('defaults Nova Scotia to Halifax’s 1.5% municipal deed transfer tax', () => {
    const r = calc({ province: 'NS', purchasePrice: 750000, firstTimeBuyer: false, nsRate: NS_DEFAULT_RATE })
    expectClose(r.taxPayable, 11250)
  })

  it('waives P.E.I. tax for a qualifying first-time buyer with no price cap', () => {
    const fthb = calc({ province: 'PE', purchasePrice: 750000, firstTimeBuyer: true })
    expectClose(fthb.taxPayable, 0)
    const other = calc({ province: 'PE', purchasePrice: 750000, firstTimeBuyer: false })
    expectClose(other.taxPayable, 7500)
  })

  it('computes the Newfoundland conveyance registration fee, not a transfer tax', () => {
    const r = calc({ province: 'NL', purchasePrice: 750000, firstTimeBuyer: false })
    expect(r.chargeKind).toBe('fee')
    expectClose(r.feeTotal, 3098)
  })

  it('computes Saskatchewan ISC title transfer at 0.4% of value', () => {
    const r = calc({ province: 'SK', purchasePrice: 750000, firstTimeBuyer: false })
    expect(r.chargeKind).toBe('fee')
    expectClose(r.feeTotal, 3000)
  })
})
