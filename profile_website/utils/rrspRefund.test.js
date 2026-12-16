import { describe, expect, it } from 'vitest'
import { calculateTax, CANADA_PROVINCE_CODES, getTaxYearData } from './canadianTax.js'
import { CONTRIBUTION_LIMITS_2026 } from './registeredAccounts.js'
import {
  OVER_CONTRIBUTION_BUFFER,
  OVER_CONTRIBUTION_MONTHLY_RATE,
  RRSP_DEADLINE_2026,
  RRSP_DOLLAR_LIMIT_2026,
  RRSP_REFUND_PROVINCE,
  RRSP_REFUND_EXAMPLE,
  estimateRrspRefund,
  rrspSavingsRate
} from './rrspRefund.js'

const salaryOnly = (salary, extras = {}, province = 'BC') => ({
  province,
  salary,
  interest: 0,
  eligibleDividend: 0,
  nonEligibleDividend: 0,
  capitalGains: 0,
  rentalIncome: 0,
  rentalExpenses: 0,
  rrsp: 0,
  ...extras
})

describe('2026 RRSP rules (CRA)', () => {
  it('uses the published 2026 dollar limit, 18% rule, $2,000 buffer, and 1 March 2027 deadline', () => {
    expect(RRSP_DOLLAR_LIMIT_2026).toBe(33810)
    expect(CONTRIBUTION_LIMITS_2026.rrspEarnedIncomeRate).toBe(0.18)
    expect(OVER_CONTRIBUTION_BUFFER).toBe(2000)
    expect(OVER_CONTRIBUTION_MONTHLY_RATE).toBe(0.01)
    expect(RRSP_DEADLINE_2026.iso).toBe('2027-03-01')
    expect(RRSP_DEADLINE_2026.label).toBe('1 March 2027')
  })

  it('keeps 2026 federal and BC brackets and BPAs that match CRA / gov.bc.ca', () => {
    const data = getTaxYearData(2026)
    expect(data.federal.brackets).toEqual([
      [58523, 0.14],
      [117045, 0.205],
      [181440, 0.26],
      [258482, 0.29],
      [1e9, 0.33]
    ])
    expect(data.federal.bpaMax).toBe(16452)
    expect(data.provinces.BC.brackets).toEqual([
      [50363, 0.056],
      [100728, 0.077],
      [115648, 0.105],
      [140430, 0.1229],
      [190405, 0.147],
      [265545, 0.168],
      [1e9, 0.205]
    ])
    expect(data.provinces.BC.bpa).toBe(13216)
  })
})

describe('refund reuses the Canadian tax calculator', () => {
  it('equals the drop in federal + BC income tax from the deductible amount', () => {
    const without = calculateTax(salaryOnly(95000), 2026)
    const withRrsp = calculateTax(salaryOnly(95000, { rrsp: 10000 }), 2026)
    const result = estimateRrspRefund(RRSP_REFUND_EXAMPLE)
    expect(result.refund).toBeCloseTo(without.totalTax - withRrsp.totalTax, 2)
    expect(result.federalRefund).toBeCloseTo(without.federalTax - withRrsp.federalTax, 2)
    expect(result.provincialRefund).toBeCloseTo(without.provincialTax - withRrsp.provincialTax, 2)
    expect(result.federalRefund + result.provincialRefund).toBeCloseTo(result.refund, 2)
  })

  it('does not change CPP or EI', () => {
    const without = calculateTax(salaryOnly(95000), 2026)
    const result = estimateRrspRefund(RRSP_REFUND_EXAMPLE)
    expect(result.cpp).toBe(without.cpp)
    expect(result.ei).toBe(without.ei)
  })

  it('caps the 2026 deduction at available room; extra is unused, not this year’s refund', () => {
    const capped = estimateRrspRefund({
      ...RRSP_REFUND_EXAMPLE,
      contribution: 20000,
      deductionRoom: 8000
    })
    const atRoom = estimateRrspRefund({
      ...RRSP_REFUND_EXAMPLE,
      contribution: 8000,
      deductionRoom: 8000
    })
    expect(capped.deductible).toBe(8000)
    expect(capped.refund).toBeCloseTo(atRoom.refund, 2)
    expect(capped.unusedContributions).toBe(12000)
    expect(capped.overBuffer).toBe(10000)
    expect(capped.monthlyPenalty).toBe(100)
  })
})

describe('worked example: BC $95,000, $10,000 RRSP', () => {
  const result = estimateRrspRefund(RRSP_REFUND_EXAMPLE)

  it('saves $2,820 of 2026 federal + BC tax (28.2% of the contribution)', () => {
    expect(result.province).toBe(RRSP_REFUND_PROVINCE)
    expect(result.deductible).toBe(10000)
    expect(result.refund).toBe(2820)
    expect(result.federalRefund).toBe(2050)
    expect(result.provincialRefund).toBe(770)
    expect(result.effectiveRate).toBe(0.282)
    expect(result.netCost).toBe(7180)
  })

  it('stays in the 20.5% federal + 7.7% BC band, so extra dollars keep saving ~28.2%', () => {
    expect(result.statutoryFederal.rate).toBe(0.205)
    expect(result.statutoryProvincial.rate).toBe(0.077)
    expect(result.savingsRateBefore).toBeCloseTo(0.282, 3)
    expect(result.savingsRateAfter).toBeCloseTo(0.282, 3)
    expect(result.nearestCrossing.contributionToCross).toBeGreaterThan(10000)
    expect(result.nearestCrossing.withinRoom).toBe(false)
  })

  it('reinvesting the refund in a TFSA makes invested total contribution + refund', () => {
    expect(result.reinvest.into).toBe('tfsa')
    expect(result.reinvest.investedTotal).toBeCloseTo(result.contribution + result.refund, 2)
  })
})

describe('hand-checked cases', () => {
  it('BC $60,000 contributing $5,000 crosses the $58,523 federal 20.5% → 14% threshold', () => {
    const result = estimateRrspRefund({
      province: 'BC',
      income: 60000,
      contribution: 5000,
      deductionRoom: 10800,
      reinvestRefund: false
    })
    const without = calculateTax(salaryOnly(60000), 2026)
    const withRrsp = calculateTax(salaryOnly(60000, { rrsp: 5000 }), 2026)
    expect(result.refund).toBeCloseTo(without.totalTax - withRrsp.totalTax, 2)
    expect(result.refund).toBeCloseTo(1144.28, 2)
    expect(result.statutoryFederal.rate).toBe(0.205)
    expect(result.statutoryProvincial.rate).toBe(0.077)
    expect(result.nearestCrossing.jurisdiction).toBe('federal')
    expect(result.nearestCrossing.threshold).toBe(58523)
    expect(result.nearestCrossing.contributionToCross).toBe(912)
    expect(result.nearestCrossing.lowerRate).toBe(0.14)
    expect(result.savingsRateBefore).toBeCloseTo(0.282, 3)
    expect(result.savingsRateAfter).toBeCloseTo(0.217, 3)
  })

  it('BC $110,000 contributing $10,000 crosses the $100,728 BC 10.5% → 7.7% threshold', () => {
    const result = estimateRrspRefund({
      province: 'BC',
      income: 110000,
      contribution: 10000,
      deductionRoom: 19800,
      reinvestRefund: false
    })
    const without = calculateTax(salaryOnly(110000), 2026)
    const withRrsp = calculateTax(salaryOnly(110000, { rrsp: 10000 }), 2026)
    expect(result.refund).toBeCloseTo(without.totalTax - withRrsp.totalTax, 2)
    expect(result.statutoryProvincial.rate).toBe(0.105)
    expect(result.nearestCrossing.jurisdiction).toBe('provincial')
    expect(result.nearestCrossing.threshold).toBe(100728)
    expect(result.nearestCrossing.lowerRate).toBe(0.077)
    expect(result.nearestCrossing.contributionToCross).toBe(8145)
    expect(result.refund).toBeCloseTo(3048.06, 2)
    expect(result.savingsRateBefore).toBeCloseTo(0.31, 3)
    expect(result.savingsRateAfter).toBeCloseTo(0.282, 3)
  })

  it('Ontario $95,000 / $10,000 still matches calculateTax (all-province engine)', () => {
    const result = estimateRrspRefund({
      province: 'ON',
      income: 95000,
      contribution: 10000,
      deductionRoom: 17100,
      reinvestRefund: false
    })
    const without = calculateTax(salaryOnly(95000, {}, 'ON'), 2026)
    const withRrsp = calculateTax(salaryOnly(95000, { rrsp: 10000 }, 'ON'), 2026)
    expect(result.refund).toBeCloseTo(without.totalTax - withRrsp.totalTax, 2)
    expect(CANADA_PROVINCE_CODES).toContain('ON')
  })
})

describe('withholding and over-contribution', () => {
  it('turns optional tax withheld into an expected CRA refund cheque', () => {
    const result = estimateRrspRefund({
      ...RRSP_REFUND_EXAMPLE,
      taxWithheld: 20000,
      reinvestRefund: false
    })
    expect(result.withheld.taxWithheld).toBe(20000)
    expect(result.withheld.craRefundAfter).toBeCloseTo(20000 - result.taxAfter, 2)
    expect(result.withheld.extraRefund).toBeCloseTo(result.refund, 2)
  })

  it('does not flag the $2,000 buffer as a 1% tax', () => {
    const result = estimateRrspRefund({
      ...RRSP_REFUND_EXAMPLE,
      contribution: 19100,
      deductionRoom: 17100
    })
    expect(result.unusedContributions).toBe(2000)
    expect(result.overBuffer).toBe(0)
    expect(result.monthlyPenalty).toBe(0)
    expect(result.warnings.some((w) => w.includes('$2,000 buffer'))).toBe(true)
  })
})

describe('helpers', () => {
  it('rrspSavingsRate stays on the income-tax-only path', () => {
    const viaEngine = calculateTax(salaryOnly(95000), 2026)
    const withRrsp = calculateTax(salaryOnly(95000, { rrsp: 100 }), 2026)
    const rate = rrspSavingsRate(95000, 0, 'BC')
    expect(viaEngine.totalTax).toBeGreaterThan(withRrsp.totalTax)
    expect(rate).toBeCloseTo((viaEngine.totalTax - withRrsp.totalTax) / 100, 3)
    expect(rate).toBeCloseTo(0.282, 3)
  })
})
