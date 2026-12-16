/**
 * TFSA contribution room (Canada) for the 2027 calendar year.
 *
 * Annual dollar limits are copied from the CRA table
 * “MP, DB, RRSP, DPSP, ALDA, TFSA limits, YMPE and the YAMPE”
 * (verified 7 December 2026):
 * https://www.canada.ca/en/revenue-agency/services/tax/registered-plans-administrators/pspa/mp-rrsp-dpsp-tfsa-limits-ympe.html
 *
 * 2026 TFSA dollar limit: $7,000 (same table, and
 * https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/tax-free-savings-account/contributing/calculate-room.html).
 *
 * 2027 TFSA dollar limit: $7,500 on that administrator limits table.
 * The consumer “Before you contribute” limits list on canada.ca still
 * showed 2024–2026 as $7,000 when this file was written; the published
 * 2027 figure used here is the administrator table, not a guess.
 *
 * Room rules (not a substitute for CRA My Account):
 * - Room starts the calendar year you turn 18 and are a resident with a
 *   valid SIN, and not before 2009.
 *   https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/tax-free-savings-account/contributing/before.html
 * - New residents start the year they become resident (part-year still
 *   gets that year’s dollar limit).
 * - No new annual dollar limit for a year you are a non-resident the
 *   entire year.
 *   https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/tax-free-savings-account/non-resident.html
 * - Contributions reduce room immediately. Withdrawals are added back on
 *   1 January of the following year, not the same year.
 *   https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/tax-free-savings-account/withdraw.html
 * - Qualifying transfers, exempt contributions and specified distributions
 *   do not change room.
 *   https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/tax-free-savings-account/contributing/calculate-room.html
 * - Unused room carries forward indefinitely.
 * - Over-contribution tax is 1% per month on the highest excess TFSA
 *   amount in each month it remains.
 *   https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/tax-free-savings-account/owing-tax/excess.html
 *   https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/tax-free-savings-account/contributing/overcontribute.html
 */

export const TFSA_FIRST_YEAR = 2009
export const TFSA_CURRENT_YEAR = 2027
export const TFSA_EXCESS_TAX_RATE = 0.01
export const TFSA_LAST_UPDATED = '2026-12-07'

/**
 * Official CRA TFSA dollar limits by calendar year.
 * 2009–2026 match the consumer “TFSA dollar limits” table on
 * https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/tax-free-savings-account/contributing/before.html
 * (2009–2012 $5,000; 2013–2014 $5,500; 2015 $10,000; 2016–2018 $5,500;
 * 2019–2022 $6,000; 2023 $6,500; 2024–2026 $7,000).
 * 2027 $7,500 is from the MP / RRSP / TFSA limits table cited above.
 */
export const TFSA_ANNUAL_LIMITS = Object.freeze({
  2009: 5000,
  2010: 5000,
  2011: 5000,
  2012: 5000,
  2013: 5500,
  2014: 5500,
  2015: 10000,
  2016: 5500,
  2017: 5500,
  2018: 5500,
  2019: 6000,
  2020: 6000,
  2021: 6000,
  2022: 6000,
  2023: 6500,
  2024: 7000,
  2025: 7000,
  2026: 7000,
  2027: 7500
})

export const TFSA_SOURCES = Object.freeze([
  {
    id: 'limits-table',
    label: 'CRA: MP, RRSP, TFSA limits, YMPE and the YAMPE (2026 $7,000, 2027 $7,500)',
    url: 'https://www.canada.ca/en/revenue-agency/services/tax/registered-plans-administrators/pspa/mp-rrsp-dpsp-tfsa-limits-ympe.html'
  },
  {
    id: 'calculate-room',
    label: 'CRA: Calculate your TFSA contribution room',
    url: 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/tax-free-savings-account/contributing/calculate-room.html'
  },
  {
    id: 'before',
    label: 'CRA: Before you contribute to a TFSA',
    url: 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/tax-free-savings-account/contributing/before.html'
  },
  {
    id: 'withdraw',
    label: 'CRA: Withdrawing from a TFSA',
    url: 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/tax-free-savings-account/withdraw.html'
  },
  {
    id: 'non-resident',
    label: 'CRA: How non-residency affects your TFSA',
    url: 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/tax-free-savings-account/non-resident.html'
  },
  {
    id: 'excess',
    label: 'CRA: If you owe tax on excess TFSA amounts (1% per month)',
    url: 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/tax-free-savings-account/owing-tax/excess.html'
  },
  {
    id: 'overcontribute',
    label: 'CRA: If you over-contribute to a TFSA',
    url: 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/tax-free-savings-account/contributing/overcontribute.html'
  },
  {
    id: 'my-account',
    label: 'CRA My Account (source of truth for your room)',
    url: 'https://www.canada.ca/en/revenue-agency/services/e-services/digital-services-individuals/account-individuals.html'
  }
])

/**
 * Vancouver nurse born 1992, resident since birth, maxed 2010–2025,
 * skipped 2026, withdrew $10,000 in 2026 for a car down payment.
 * Lifetime room 2010–2027 = $111,500. Available 1 January 2027 = $24,500.
 */
export const TFSA_WORKED_EXAMPLE = Object.freeze({
  birthYear: 1992,
  yearTurned18: null,
  alwaysResident: true,
  residentSinceYear: null,
  nonResidentYears: [],
  mode: 'simple',
  totalContributedToDate: 97000,
  contributionsThisYear: 0,
  withdrawalsBeforeThisYear: 10000,
  withdrawalsThisYear: 0,
  excessMonths: 12
})

export const WORKED_EXAMPLE_AVAILABLE_2027 = 24500
export const WORKED_EXAMPLE_CUMULATIVE_ROOM = 111500
export const FULL_ROOM_SINCE_2009 = 116500

function round2 (n) {
  return Math.round((n + Number.EPSILON) * 100) / 100
}

function asNumber (value, fallback = 0) {
  const n = Number(value)
  return Number.isFinite(n) ? n : fallback
}

function asInt (value, fallback = 0) {
  const n = Number(value)
  if (!Number.isFinite(n)) return fallback
  return Math.trunc(n)
}

function clamp (value, min, max) {
  return Math.min(max, Math.max(min, value))
}

function money (value) {
  return round2(Math.max(0, asNumber(value)))
}

function uniqueYears (years) {
  const out = []
  const seen = new Set()
  for (const raw of Array.isArray(years) ? years : []) {
    const year = asInt(raw, 0)
    if (!year || seen.has(year)) continue
    seen.add(year)
    out.push(year)
  }
  return out.sort((a, b) => a - b)
}

export function tfsaLimitForYear (year) {
  const y = asInt(year, 0)
  if (!Object.prototype.hasOwnProperty.call(TFSA_ANNUAL_LIMITS, y)) return 0
  return TFSA_ANNUAL_LIMITS[y]
}

export function annualLimitsTable (throughYear = TFSA_CURRENT_YEAR) {
  const end = clamp(asInt(throughYear, TFSA_CURRENT_YEAR), TFSA_FIRST_YEAR, TFSA_CURRENT_YEAR)
  const rows = []
  for (let year = TFSA_FIRST_YEAR; year <= end; year++) {
    rows.push({ year, limit: tfsaLimitForYear(year) })
  }
  return rows
}

export function sumAnnualLimits (fromYear, toYear, isEligible) {
  const from = asInt(fromYear, TFSA_FIRST_YEAR)
  const to = asInt(toYear, TFSA_CURRENT_YEAR)
  let total = 0
  for (let year = from; year <= to; year++) {
    if (isEligible && !isEligible(year)) continue
    total += tfsaLimitForYear(year)
  }
  return total
}

/** Calendar year the person turned 18. */
export function yearTurned18FromBirthYear (birthYear) {
  const born = asInt(birthYear, 0)
  if (born <= 0) return null
  return born + 18
}

/**
 * First calendar year TFSA room can start: max(2009, year turned 18,
 * year became a Canadian resident). Null resident-since means always resident.
 */
export function firstEligibleYear ({
  birthYear,
  yearTurned18,
  alwaysResident = true,
  residentSinceYear = null
} = {}) {
  const age18 = asInt(yearTurned18, 0) || yearTurned18FromBirthYear(birthYear)
  const residentYear = alwaysResident
    ? TFSA_FIRST_YEAR
    : (asInt(residentSinceYear, 0) || TFSA_FIRST_YEAR)
  const start = Math.max(
    TFSA_FIRST_YEAR,
    age18 > 0 ? age18 : TFSA_FIRST_YEAR,
    residentYear
  )
  return start
}

export function remainingMonthsInYear (year = TFSA_CURRENT_YEAR, asOf = new Date()) {
  const target = asInt(year, TFSA_CURRENT_YEAR)
  if (!(asOf instanceof Date) || Number.isNaN(asOf.getTime())) return 12
  const y = asOf.getFullYear()
  if (y < target) return 12
  if (y > target) return 0
  return 12 - asOf.getMonth()
}

export function estimateExcessTax (highestExcess, months) {
  const excess = money(highestExcess)
  const m = clamp(asInt(months, 0), 0, 12)
  return round2(excess * TFSA_EXCESS_TAX_RATE * m)
}

function yearLookup (rows) {
  const map = new Map()
  for (const row of Array.isArray(rows) ? rows : []) {
    const year = asInt(row?.year, 0)
    if (!year) continue
    map.set(year, {
      contribution: money(row.contribution),
      withdrawal: money(row.withdrawal)
    })
  }
  return map
}

function eligibilityForYear (year, firstYear, nonResidentSet, arrivalYear) {
  if (year < firstYear || year > TFSA_CURRENT_YEAR) {
    return { eligible: false, nonResident: false, limit: 0 }
  }
  const isArrivalYear = arrivalYear != null && year === arrivalYear
  const nonResident = nonResidentSet.has(year) && !isArrivalYear
  const eligible = !nonResident
  return {
    eligible,
    nonResident,
    limit: eligible ? tfsaLimitForYear(year) : 0
  }
}

/**
 * Walk each calendar year. Withdrawals never increase the same year’s room.
 * A withdrawal that reduces a previously determined excess (qualifying
 * portion) is not added back the following 1 January.
 */
export function walkTfsaYears ({
  firstYear,
  nonResidentYears = [],
  arrivalYear = null,
  yearly = [],
  throughYear = TFSA_CURRENT_YEAR
} = {}) {
  const start = asInt(firstYear, TFSA_FIRST_YEAR)
  const end = clamp(asInt(throughYear, TFSA_CURRENT_YEAR), TFSA_FIRST_YEAR, TFSA_CURRENT_YEAR)
  const nonResidentSet = new Set(uniqueYears(nonResidentYears))
  const byYear = yearLookup(yearly)

  const rows = []
  let unusedCarry = 0
  let addBackFromPriorYear = 0

  for (let year = start; year <= end; year++) {
    const { eligible, nonResident, limit } = eligibilityForYear(
      year,
      start,
      nonResidentSet,
      arrivalYear
    )
    const booked = byYear.get(year) || { contribution: 0, withdrawal: 0 }
    const roomAtStart = round2(unusedCarry + addBackFromPriorYear + limit)
    const afterContribution = round2(roomAtStart - booked.contribution)
    const excessAfterContribution = round2(Math.max(0, -afterContribution))
    const remainingRoom = round2(Math.max(0, afterContribution))
    const qualifyingWithdrawal = round2(Math.min(booked.withdrawal, excessAfterContribution))
    const excessAfterWithdrawal = round2(excessAfterContribution - qualifyingWithdrawal)
    const addBackNextYear = round2(booked.withdrawal - qualifyingWithdrawal)
    const unusedAtEnd = round2(remainingRoom - excessAfterWithdrawal)

    rows.push({
      year,
      eligible,
      nonResident,
      limit,
      roomAtStart,
      contribution: booked.contribution,
      withdrawal: booked.withdrawal,
      afterContribution,
      excessAfterContribution,
      qualifyingWithdrawal,
      excessAtEnd: excessAfterWithdrawal,
      addBackNextYear,
      unusedAtEnd,
      available: unusedAtEnd
    })

    unusedCarry = unusedAtEnd
    addBackFromPriorYear = addBackNextYear
  }

  return rows
}

/**
 * Simple-totals identity (CRA formula collapsed across years):
 * available = eligible limits through this year
 *           − lifetime contributions
 *           + withdrawals made in years before this year
 * This year’s withdrawals do not restore room until 1 January next year,
 * except a qualifying portion that reduces a current excess.
 */
export function roomFromSimpleTotals ({
  cumulativeRoom,
  totalContributedToDate,
  contributionsThisYear,
  withdrawalsBeforeThisYear,
  withdrawalsThisYear
}) {
  const contributedThisYear = money(contributionsThisYear)
  const lifetimeContributed = Math.max(money(totalContributedToDate), contributedThisYear)
  const withdrawnBefore = money(withdrawalsBeforeThisYear)
  const withdrawnThisYear = money(withdrawalsThisYear)
  const contributionsBefore = round2(lifetimeContributed - contributedThisYear)

  const roomAtStartOfYear = round2(cumulativeRoom - contributionsBefore + withdrawnBefore)
  const afterContribution = round2(roomAtStartOfYear - contributedThisYear)
  const excessAfterContribution = round2(Math.max(0, -afterContribution))
  const remainingRoom = round2(Math.max(0, afterContribution))
  const qualifyingWithdrawal = round2(Math.min(withdrawnThisYear, excessAfterContribution))
  const excessAtEnd = round2(excessAfterContribution - qualifyingWithdrawal)
  const addBackNextYear = round2(withdrawnThisYear - qualifyingWithdrawal)
  const availableToday = round2(remainingRoom - excessAtEnd)

  return {
    contributionsBefore,
    lifetimeContributed,
    contributedThisYear,
    withdrawnBefore,
    withdrawnThisYear,
    roomAtStartOfYear,
    afterContribution,
    excessAfterContribution,
    qualifyingWithdrawal,
    excessAtEnd,
    addBackNextYear,
    availableToday
  }
}

export function workedExampleYearlyRows () {
  const rows = []
  for (let year = 2010; year <= TFSA_CURRENT_YEAR; year++) {
    rows.push({
      year,
      contribution: year <= 2025 ? tfsaLimitForYear(year) : 0,
      withdrawal: year === 2026 ? 10000 : 0
    })
  }
  return rows
}

function normalizeInput (raw = {}) {
  const alwaysResident = raw.alwaysResident !== false && raw.residentSinceYear == null
  const residentSinceYear = alwaysResident ? null : asInt(raw.residentSinceYear, 0) || null
  const mode = raw.mode === 'yearly' ? 'yearly' : 'simple'
  const birthYear = asInt(raw.birthYear, TFSA_WORKED_EXAMPLE.birthYear)
  const yearTurned18 = asInt(raw.yearTurned18, 0) || null
  const firstYear = firstEligibleYear({
    birthYear,
    yearTurned18,
    alwaysResident,
    residentSinceYear
  })
  const nonResidentYears = uniqueYears(raw.nonResidentYears).filter((year) => {
    if (year < firstYear || year > TFSA_CURRENT_YEAR) return false
    if (residentSinceYear && year === residentSinceYear) return false
    return true
  })
  const excessMonths = raw.excessMonths == null
    ? remainingMonthsInYear(TFSA_CURRENT_YEAR)
    : clamp(asInt(raw.excessMonths, 12), 0, 12)

  return {
    birthYear,
    yearTurned18: yearTurned18 || yearTurned18FromBirthYear(birthYear),
    alwaysResident,
    residentSinceYear,
    firstYear,
    nonResidentYears,
    mode,
    totalContributedToDate: money(raw.totalContributedToDate),
    contributionsThisYear: money(raw.contributionsThisYear),
    withdrawalsBeforeThisYear: money(raw.withdrawalsBeforeThisYear),
    withdrawalsThisYear: money(raw.withdrawalsThisYear),
    yearly: Array.isArray(raw.yearly) ? raw.yearly : [],
    excessMonths,
    asOf: raw.asOf instanceof Date ? raw.asOf : undefined
  }
}

function buildWarnings ({
  availableToday,
  excessAtEnd,
  excessAfterContribution,
  addBackNextYear,
  withdrawalsThisYear,
  contributionsThisYear,
  nonResidentYears,
  firstYear,
  yearTurned18
}) {
  const warnings = []
  if (yearTurned18 > TFSA_CURRENT_YEAR) {
    warnings.push('Room starts the calendar year you turn 18. You have no 2027 TFSA room yet.')
  } else if (firstYear > TFSA_CURRENT_YEAR) {
    warnings.push('No TFSA room has started yet under the residency and age rules used here.')
  }
  if (excessAtEnd > 0 || excessAfterContribution > 0) {
    warnings.push('You appear to have an excess TFSA amount. Withdraw the excess as soon as you can — the 1% tax applies for any month the highest excess sits in the account, even if you remove it later that month.')
  }
  if (withdrawalsThisYear > 0 && addBackNextYear > 0) {
    warnings.push(`$${addBackNextYear.toLocaleString('en-CA')} of this year’s withdrawals is added back on 1 January ${TFSA_CURRENT_YEAR + 1}, not today. Re-contributing it in ${TFSA_CURRENT_YEAR} without unused room is an over-contribution.`)
  }
  if (contributionsThisYear > 0 && availableToday < 0) {
    warnings.push('Contributions reduce room immediately. CRA My Account often lags until the following spring — use your own records.')
  }
  if (nonResidentYears.length) {
    warnings.push('No new annual dollar limit is added for a calendar year you were a non-resident the entire year. Do not contribute while a non-resident: that contribution is taxable at 1% per month until you withdraw it or become resident again.')
  }
  warnings.push('CRA My Account is the source of truth. This page does not see your issuer slips, qualifying transfers, or exempt contributions.')
  return warnings
}

export function calculateTfsaRoom (raw = {}) {
  const input = normalizeInput(raw)
  const eligible = (year) => {
    if (year < input.firstYear || year > TFSA_CURRENT_YEAR) return false
    if (input.residentSinceYear && year === input.residentSinceYear) return true
    return !input.nonResidentYears.includes(year)
  }

  const cumulativeRoom = sumAnnualLimits(TFSA_FIRST_YEAR, TFSA_CURRENT_YEAR, eligible)
  const limitThisYear = eligible(TFSA_CURRENT_YEAR) ? tfsaLimitForYear(TFSA_CURRENT_YEAR) : 0

  let snapshot
  let schedule = []

  if (input.mode === 'yearly') {
    schedule = walkTfsaYears({
      firstYear: input.firstYear,
      nonResidentYears: input.nonResidentYears,
      arrivalYear: input.residentSinceYear,
      yearly: input.yearly,
      throughYear: TFSA_CURRENT_YEAR
    })
    const current = schedule[schedule.length - 1] || null
    const priorWithdrawals = schedule
      .filter((row) => row.year < TFSA_CURRENT_YEAR)
      .reduce((sum, row) => sum + row.addBackNextYear, 0)
    const lifetimeContributed = schedule.reduce((sum, row) => sum + row.contribution, 0)
    snapshot = {
      contributionsBefore: round2(lifetimeContributed - (current?.contribution || 0)),
      lifetimeContributed: round2(lifetimeContributed),
      contributedThisYear: current?.contribution || 0,
      withdrawnBefore: round2(priorWithdrawals),
      withdrawnThisYear: current?.withdrawal || 0,
      roomAtStartOfYear: current?.roomAtStart || 0,
      afterContribution: current?.afterContribution || 0,
      excessAfterContribution: current?.excessAfterContribution || 0,
      qualifyingWithdrawal: current?.qualifyingWithdrawal || 0,
      excessAtEnd: current?.excessAtEnd || 0,
      addBackNextYear: current?.addBackNextYear || 0,
      availableToday: current?.available || 0
    }
  } else {
    snapshot = roomFromSimpleTotals({
      cumulativeRoom,
      totalContributedToDate: input.totalContributedToDate,
      contributionsThisYear: input.contributionsThisYear,
      withdrawalsBeforeThisYear: input.withdrawalsBeforeThisYear,
      withdrawalsThisYear: input.withdrawalsThisYear
    })
    schedule = []
  }

  const availableToday = snapshot.availableToday
  const overContributed = snapshot.excessAtEnd > 0
  const highestExcessThisYear = snapshot.excessAfterContribution
  const excessMonths = input.asOf
    ? remainingMonthsInYear(TFSA_CURRENT_YEAR, input.asOf)
    : input.excessMonths
  const estimatedExcessTax = estimateExcessTax(highestExcessThisYear, excessMonths)

  const warnings = buildWarnings({
    availableToday,
    excessAtEnd: snapshot.excessAtEnd,
    excessAfterContribution: snapshot.excessAfterContribution,
    addBackNextYear: snapshot.addBackNextYear,
    withdrawalsThisYear: snapshot.withdrawnThisYear,
    contributionsThisYear: snapshot.contributedThisYear,
    nonResidentYears: input.nonResidentYears,
    firstYear: input.firstYear,
    yearTurned18: input.yearTurned18
  })

  return {
    currentYear: TFSA_CURRENT_YEAR,
    nextYear: TFSA_CURRENT_YEAR + 1,
    lastUpdated: TFSA_LAST_UPDATED,
    birthYear: input.birthYear,
    yearTurned18: input.yearTurned18,
    firstYear: input.firstYear,
    alwaysResident: input.alwaysResident,
    residentSinceYear: input.residentSinceYear,
    nonResidentYears: input.nonResidentYears,
    mode: input.mode,
    limitThisYear,
    cumulativeRoom,
    fullRoomIfEligibleSince2009: FULL_ROOM_SINCE_2009,
    roomAtStartOfYear: snapshot.roomAtStartOfYear,
    availableToday,
    addBackNextYear: snapshot.addBackNextYear,
    contributionsBefore: snapshot.contributionsBefore,
    lifetimeContributed: snapshot.lifetimeContributed,
    contributedThisYear: snapshot.contributedThisYear,
    withdrawnBefore: snapshot.withdrawnBefore,
    withdrawnThisYear: snapshot.withdrawnThisYear,
    qualifyingWithdrawalThisYear: snapshot.qualifyingWithdrawal,
    overContributed,
    excessAmount: snapshot.excessAtEnd,
    highestExcessThisYear,
    excessMonths,
    estimatedExcessTax,
    schedule,
    limits: annualLimitsTable(TFSA_CURRENT_YEAR),
    warnings,
    sources: TFSA_SOURCES
  }
}
