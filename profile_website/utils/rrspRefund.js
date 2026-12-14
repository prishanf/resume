/**
 * RRSP tax refund calculator for the 2026 tax year.
 *
 * Focus: how large is the federal + provincial refund if you contribute $X
 * before the 2026 RRSP deadline, and at what amount extra contributions
 * start saving less because you crossed a bracket.
 *
 * Tax, credits, and brackets come from calculateTax() in canadianTax.js.
 * This file does not duplicate rate tables. Default province is BC.
 *
 * Sources (accessed 2026-12-14):
 * - RRSP deadline for 2026: 1 March 2027
 *   https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/rrsps-related-plans/important-dates-rrsp-rrif-rdsp.html
 *   https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-20800-rrsp-deduction.html
 * - 2026 RRSP dollar limit $33,810; room is the lesser of 18% of prior-year
 *   earned income and that limit, plus unused room, minus pension adjustment
 *   https://www.canada.ca/en/revenue-agency/services/tax/registered-plans-administrators/pspa/mp-rrsp-dpsp-tfsa-limits-ympe.html
 *   https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/rrsps-related-plans/contributing-a-rrsp-prpp/contributions-affect-your-rrsp-prpp-deduction-limit.html
 * - Unused (undeducted) contributions carry forward; deduct later up to that
 *   year’s room. Track on Schedule 7.
 *   https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/rrsps-related-plans/contributing-a-rrsp-prpp/what-unused-rrsp-prpp-contributions.html
 * - Over-contribution: 1% per month on unused contributions above the
 *   deduction limit plus a $2,000 buffer (age 18+ in the year). T1-OVP.
 *   https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/rrsps-related-plans/contributing-a-rrsp-prpp/what-happens-you-over-your-rrsp-prpp-deduction-limit.html
 * - Federal 2026 T1 brackets and BPA: CRA current-year rates
 *   https://www.canada.ca/en/revenue-agency/services/tax/individuals/tax-rates-brackets/current-year.html
 * - BC 2026 brackets (lowest rate 5.60%) and BPA $13,216
 *   https://www2.gov.bc.ca/gov/content/taxes/income-taxes/personal/tax-rates
 *   https://www2.gov.bc.ca/gov/content/taxes/income-taxes/personal/credits/basic
 * - Spousal RRSP uses the contributor’s deduction limit
 *   https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/rrsps-related-plans/contributing-a-rrsp-prpp/contributing-your-spouse-s-common-law-partner-s-rrsps.html
 * - Home Buyers’ Plan: up to $60,000
 *   https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/rrsps-related-plans/what-home-buyers-plan.html
 */

import {
  calculateTax,
  DEFAULT_TAX_YEAR,
  getTaxYearData,
  normalizeCanadaProvince
} from './canadianTax.js'
import { CONTRIBUTION_LIMITS_2026, rrspRoomProxy } from './registeredAccounts.js'

export const RRSP_REFUND_TAX_YEAR = DEFAULT_TAX_YEAR
export const RRSP_REFUND_PROVINCE = 'BC'
export const OVER_CONTRIBUTION_BUFFER = 2000
export const OVER_CONTRIBUTION_MONTHLY_RATE = 0.01
export const RRSP_DEADLINE_2026 = {
  iso: '2027-03-01',
  label: '1 March 2027'
}
export const TFSA_ANNUAL_2026 = CONTRIBUTION_LIMITS_2026.tfsaAnnual
export const RRSP_DOLLAR_LIMIT_2026 = CONTRIBUTION_LIMITS_2026.rrspDollarLimit

/**
 * Default / companion-post scenario: a BC employee around $95,000
 * contributing $10,000 before the 1 March 2027 deadline. Deduction room
 * defaults to the 18% × $95,000 proxy ($17,100), which is what 2026 room
 * would be with no unused room and no pension adjustment if prior-year
 * earned income were also $95,000. Real room is the Notice of Assessment.
 */
export const RRSP_REFUND_EXAMPLE = {
  province: RRSP_REFUND_PROVINCE,
  income: 95000,
  contribution: 10000,
  deductionRoom: 17100,
  taxWithheld: 0,
  reinvestRefund: true,
  reinvestInto: 'tfsa'
}

const EMPTY_INCOME = {
  interest: 0,
  eligibleDividend: 0,
  nonEligibleDividend: 0,
  capitalGains: 0,
  rentalIncome: 0,
  rentalExpenses: 0,
  rrsp: 0
}

const MARGINAL_STEP = 100
const TABLE_PRESETS = [0, 2000, 5000, 7500, 10000, 12500, 15000, 20000, 25000, 33810]

function round2 (n) {
  return Math.round((n + Number.EPSILON) * 100) / 100
}

function asNumber (value, fallback = 0) {
  const n = Number(value)
  return Number.isFinite(n) ? n : fallback
}

function money (value) {
  return round2(Math.max(0, asNumber(value)))
}

function salaryScenario (salary, extras = {}, province = RRSP_REFUND_PROVINCE) {
  return {
    province: normalizeCanadaProvince(province, RRSP_REFUND_PROVINCE),
    salary: Math.max(0, asNumber(salary)),
    ...EMPTY_INCOME,
    ...extras
  }
}

function taxResult (salary, rrsp, province) {
  return calculateTax(
    salaryScenario(salary, { rrsp: money(rrsp) }, province),
    RRSP_REFUND_TAX_YEAR
  )
}

/** Federal + provincial income tax only (no CPP/EI). */
function incomeTax (salary, rrsp = 0, province = RRSP_REFUND_PROVINCE) {
  const r = taxResult(salary, rrsp, province)
  return {
    total: r.totalTax,
    federal: r.federalTax,
    provincial: r.provincialTax,
    taxableIncome: r.taxableIncome,
    cpp: r.cpp,
    ei: r.ei
  }
}

/**
 * Combined federal + provincial income-tax saved by the next `step` dollars
 * of RRSP deduction, as a decimal (0.282 = 28.2%). Payroll does not change.
 */
export function rrspSavingsRate (salary, rrsp = 0, province = RRSP_REFUND_PROVINCE, step = MARGINAL_STEP) {
  const base = incomeTax(salary, rrsp, province).total
  const withMore = incomeTax(salary, money(rrsp) + step, province).total
  const delta = base - withMore
  return delta > 0 ? delta / step : 0
}

function refundForDeduction (salary, deduction, province) {
  const d = money(deduction)
  if (d <= 0) {
    const base = incomeTax(salary, 0, province)
    return {
      refund: 0,
      federalRefund: 0,
      provincialRefund: 0,
      taxBefore: base.total,
      taxAfter: base.total,
      federalBefore: base.federal,
      federalAfter: base.federal,
      provincialBefore: base.provincial,
      provincialAfter: base.provincial,
      taxableBefore: base.taxableIncome,
      taxableAfter: base.taxableIncome,
      cpp: base.cpp,
      ei: base.ei
    }
  }
  const before = incomeTax(salary, 0, province)
  const after = incomeTax(salary, d, province)
  return {
    refund: round2(Math.max(0, before.total - after.total)),
    federalRefund: round2(before.federal - after.federal),
    provincialRefund: round2(before.provincial - after.provincial),
    taxBefore: before.total,
    taxAfter: after.total,
    federalBefore: before.federal,
    federalAfter: after.federal,
    provincialBefore: before.provincial,
    provincialAfter: after.provincial,
    taxableBefore: before.taxableIncome,
    taxableAfter: after.taxableIncome,
    cpp: before.cpp,
    ei: before.ei
  }
}

function currentBracket (taxable, brackets) {
  let prev = 0
  for (const [to, rate] of brackets) {
    if (taxable <= to) {
      return { from: prev, to, rate }
    }
    prev = to
  }
  const last = brackets[brackets.length - 1]
  return { from: prev, to: last[0], rate: last[1] }
}

function nextLowerBracketCrossing (taxableIncome, brackets) {
  const slice = currentBracket(taxableIncome, brackets)
  if (!slice.from || slice.from <= 0) {
    return {
      threshold: 0,
      currentRate: slice.rate,
      lowerRate: slice.rate,
      contributionToCross: 0,
      alreadyLowest: true
    }
  }
  const lower = currentBracket(slice.from, brackets)
  return {
    threshold: slice.from,
    currentRate: slice.rate,
    lowerRate: lower.rate,
    contributionToCross: round2(Math.max(0, taxableIncome - slice.from)),
    alreadyLowest: false
  }
}

function uniqueSortedAmounts (values) {
  const seen = new Set()
  const out = []
  for (const raw of values) {
    const n = round2(Math.max(0, asNumber(raw)))
    const key = n.toFixed(2)
    if (seen.has(key)) continue
    seen.add(key)
    out.push(n)
  }
  out.sort((a, b) => a - b)
  return out
}

function buildWarnings (input, computed) {
  const warnings = []
  if (computed.overBuffer > 0) {
    warnings.push(
      `This contribution is $${computed.overBuffer.toLocaleString('en-CA', { maximumFractionDigits: 0 })} over the $2,000 unused-contribution buffer. CRA generally charges 1% per month on that excess for every month it stays in the plan (about $${computed.monthlyPenalty.toLocaleString('en-CA', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}/month here). File T1-OVP if it applies. Age-18+ in 2026 is required for the $2,000 buffer.`
    )
  } else if (computed.unusedContributions > 0) {
    warnings.push(
      `$${computed.unusedContributions.toLocaleString('en-CA', { maximumFractionDigits: 0 })} of this contribution is above your 2026 deduction room, so it does not reduce 2026 tax. Unused contributions can be deducted in a later year (Schedule 7). You are still within the $2,000 buffer, so the 1%/month tax should not apply on these facts.`
    )
  }
  if (computed.deductible <= 0 && computed.contribution > 0) {
    warnings.push(
      'Deduction room is $0, so this contribution does not create a 2026 refund. Confirm the RRSP deduction limit on your notice of assessment or in CRA My Account.'
    )
  }
  if (input.reinvestRefund && input.reinvestInto === 'tfsa' && computed.refund > TFSA_ANNUAL_2026) {
    warnings.push(
      `The refund ($${computed.refund.toLocaleString('en-CA', { maximumFractionDigits: 0 })}) is above the 2026 TFSA annual limit of $${TFSA_ANNUAL_2026.toLocaleString('en-CA')}. Reinvesting it in a TFSA only works if you have unused TFSA room.`
    )
  }
  if (input.reinvestRefund && input.reinvestInto === 'rrsp' && computed.remainingRoom <= 0) {
    warnings.push(
      'There is no 2026 RRSP room left to reinvest the refund into an RRSP for this tax year. You could still contribute the refund toward 2027 room after 1 March 2027, or put it in a TFSA if you have TFSA room.'
    )
  }
  return warnings
}

/**
 * @param {object} input
 * @param {number} input.income 2026 employment / other income (modelled as salary).
 * @param {string} [input.province] Province or territory; defaults to BC.
 * @param {number} input.contribution Amount contributed (or about to contribute).
 * @param {number} input.deductionRoom RRSP deduction limit from the Notice of Assessment.
 * @param {number} [input.taxWithheld] Optional income tax already withheld (T4 box 22).
 * @param {boolean} [input.reinvestRefund]
 * @param {'tfsa'|'rrsp'} [input.reinvestInto]
 */
export function estimateRrspRefund (input = {}) {
  const income = money(input.income)
  const province = normalizeCanadaProvince(input.province, RRSP_REFUND_PROVINCE)
  const contribution = money(input.contribution)
  const deductionRoom = money(input.deductionRoom)
  const taxWithheld = money(input.taxWithheld)
  const hasWithheld = asNumber(input.taxWithheld, NaN) > 0
  const reinvestRefund = Boolean(input.reinvestRefund)
  const reinvestInto = input.reinvestInto === 'rrsp' ? 'rrsp' : 'tfsa'

  const deductible = round2(Math.min(contribution, deductionRoom))
  const unusedContributions = round2(Math.max(0, contribution - deductionRoom))
  const overBuffer = round2(Math.max(0, unusedContributions - OVER_CONTRIBUTION_BUFFER))
  const monthlyPenalty = round2(overBuffer * OVER_CONTRIBUTION_MONTHLY_RATE)
  const remainingRoom = round2(Math.max(0, deductionRoom - contribution))

  const slice = refundForDeduction(income, deductible, province)
  const yearData = getTaxYearData(RRSP_REFUND_TAX_YEAR)
  const provData = yearData.provinces[province]
  const federalCrossing = nextLowerBracketCrossing(slice.taxableBefore, yearData.federal.brackets)
  const provincialCrossing = nextLowerBracketCrossing(slice.taxableBefore, provData.brackets)

  const crossings = [federalCrossing, provincialCrossing]
    .filter((c) => !c.alreadyLowest && c.contributionToCross > 0)
    .sort((a, b) => a.contributionToCross - b.contributionToCross)
  const nearestCrossing = crossings[0] || null

  const savingsRateBefore = rrspSavingsRate(income, 0, province)
  const savingsRateAfter = rrspSavingsRate(income, deductible, province)
  const effectiveRate = deductible > 0 ? slice.refund / deductible : 0
  const netCost = round2(contribution - slice.refund)
  const netCostOfDeductible = round2(Math.max(0, deductible - slice.refund))

  const tableMax = Math.max(
    RRSP_DOLLAR_LIMIT_2026,
    deductionRoom + OVER_CONTRIBUTION_BUFFER,
    contribution,
    nearestCrossing ? nearestCrossing.contributionToCross : 0
  )
  const tableAmounts = uniqueSortedAmounts([
    ...TABLE_PRESETS.filter((n) => n <= tableMax + 0.5),
    contribution,
    deductible,
    deductionRoom,
    nearestCrossing ? nearestCrossing.contributionToCross : null,
    federalCrossing.alreadyLowest ? null : federalCrossing.contributionToCross,
    provincialCrossing.alreadyLowest ? null : provincialCrossing.contributionToCross
  ]).filter((n) => n <= tableMax + 0.5)

  const table = tableAmounts.map((amount) => {
    const thisDeductible = round2(Math.min(amount, deductionRoom))
    const thisSlice = refundForDeduction(income, thisDeductible, province)
    const thisUnused = round2(Math.max(0, amount - deductionRoom))
    const thisOver = round2(Math.max(0, thisUnused - OVER_CONTRIBUTION_BUFFER))
    const thisRate = thisDeductible > 0 ? thisSlice.refund / thisDeductible : 0
    const nextStep = rrspSavingsRate(income, thisDeductible, province)
    const crossesHere = Boolean(
      nearestCrossing && Math.abs(amount - nearestCrossing.contributionToCross) < 0.51
    )
    return {
      contribution: amount,
      deductible: thisDeductible,
      refund: thisSlice.refund,
      federalRefund: thisSlice.federalRefund,
      provincialRefund: thisSlice.provincialRefund,
      netCost: round2(amount - thisSlice.refund),
      effectiveRate: thisRate,
      nextDollarRate: nextStep,
      unusedContributions: thisUnused,
      overBuffer: thisOver,
      isUserAmount: Math.abs(amount - contribution) < 0.51,
      isRoom: Math.abs(amount - deductionRoom) < 0.51 && deductionRoom > 0,
      isBracketCrossing: crossesHere
    }
  })

  let reinvest = {
    into: reinvestInto,
    extraContribution: 0,
    extraRefund: 0,
    investedTotal: round2(contribution + (reinvestRefund ? slice.refund : 0)),
    leftoverCash: reinvestRefund ? 0 : slice.refund,
    note: reinvestRefund
      ? (reinvestInto === 'tfsa'
        ? 'The refund is modelled as going into a TFSA after you receive it (or from cash you earmark now). Assumes TFSA room.'
        : 'Gross-up: extra RRSP contribution before 1 March 2027, using cash you replenish with the refund after you file.')
      : 'The refund is counted as cash, not reinvested.'
  }

  if (reinvestRefund && reinvestInto === 'rrsp') {
    const extraContribution = round2(Math.min(slice.refund, remainingRoom))
    const extraSlice = extraContribution > 0
      ? refundForDeduction(income, round2(deductible + extraContribution), province)
      : slice
    const extraRefund = round2(Math.max(0, extraSlice.refund - slice.refund))
    reinvest = {
      into: 'rrsp',
      extraContribution,
      extraRefund,
      investedTotal: round2(contribution + extraContribution),
      leftoverCash: round2(slice.refund - extraContribution + extraRefund),
      note: extraContribution > 0
        ? 'Same-year RRSP gross-up: contribute the extra before 1 March 2027. The 2026 refund itself arrives after you file.'
        : 'No 2026 room left for a same-year RRSP gross-up.'
    }
  } else if (reinvestRefund && reinvestInto === 'tfsa') {
    reinvest = {
      into: 'tfsa',
      extraContribution: 0,
      extraRefund: 0,
      investedTotal: round2(contribution + slice.refund),
      leftoverCash: 0,
      note: 'RRSP holds the contribution; the refund is modelled in a TFSA. The 2026 TFSA annual add is $7,000 plus unused room.'
    }
  }

  const withheld = hasWithheld
    ? {
        taxWithheld,
        balanceBefore: round2(slice.taxBefore - taxWithheld),
        balanceAfter: round2(slice.taxAfter - taxWithheld),
        craRefundAfter: round2(taxWithheld - slice.taxAfter),
        extraRefund: slice.refund
      }
    : null

  const highestRateContribution = nearestCrossing
    ? round2(Math.min(deductionRoom, nearestCrossing.contributionToCross))
    : deductionRoom

  const computed = {
    unusedContributions,
    overBuffer,
    monthlyPenalty,
    deductible,
    contribution,
    remainingRoom,
    refund: slice.refund
  }

  return {
    income,
    province,
    provinceName: provData?.name || province,
    contribution,
    deductionRoom,
    deductible,
    unusedContributions,
    overBuffer,
    monthlyPenalty,
    remainingRoom,
    refund: slice.refund,
    federalRefund: slice.federalRefund,
    provincialRefund: slice.provincialRefund,
    taxBefore: slice.taxBefore,
    taxAfter: slice.taxAfter,
    taxableBefore: slice.taxableBefore,
    taxableAfter: slice.taxableAfter,
    cpp: slice.cpp,
    ei: slice.ei,
    savingsRateBefore: round2(savingsRateBefore * 10000) / 10000,
    savingsRateAfter: round2(savingsRateAfter * 10000) / 10000,
    effectiveRate: round2(effectiveRate * 10000) / 10000,
    netCost,
    netCostOfDeductible,
    statutoryFederal: {
      rate: federalCrossing.currentRate,
      from: currentBracket(slice.taxableBefore, yearData.federal.brackets).from,
      to: currentBracket(slice.taxableBefore, yearData.federal.brackets).to,
      crossing: federalCrossing
    },
    statutoryProvincial: {
      rate: provincialCrossing.currentRate,
      from: currentBracket(slice.taxableBefore, provData.brackets).from,
      to: currentBracket(slice.taxableBefore, provData.brackets).to,
      crossing: provincialCrossing
    },
    nearestCrossing: nearestCrossing
      ? {
          ...nearestCrossing,
          jurisdiction: nearestCrossing === federalCrossing ? 'federal' : 'provincial',
          withinRoom: nearestCrossing.contributionToCross <= deductionRoom + 0.5
        }
      : null,
    highestRateContribution,
    maxRefundContribution: deductionRoom,
    table,
    tableMax,
    withheld,
    reinvestRefund,
    reinvest,
    limits: {
      rrspDollarLimit: RRSP_DOLLAR_LIMIT_2026,
      rrspEarnedIncomeRate: CONTRIBUTION_LIMITS_2026.rrspEarnedIncomeRate,
      rrspRoomProxy: rrspRoomProxy(income),
      overContributionBuffer: OVER_CONTRIBUTION_BUFFER,
      overContributionMonthlyRate: OVER_CONTRIBUTION_MONTHLY_RATE,
      tfsaAnnual: TFSA_ANNUAL_2026,
      deadline: RRSP_DEADLINE_2026
    },
    warnings: buildWarnings({ reinvestRefund, reinvestInto }, computed)
  }
}
