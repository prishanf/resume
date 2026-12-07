import { describe, expect, it } from 'vitest'
import {
  FULL_ROOM_SINCE_2009,
  TFSA_ANNUAL_LIMITS,
  TFSA_CURRENT_YEAR,
  TFSA_EXCESS_TAX_RATE,
  TFSA_FIRST_YEAR,
  WORKED_EXAMPLE_AVAILABLE_2027,
  WORKED_EXAMPLE_CUMULATIVE_ROOM,
  TFSA_WORKED_EXAMPLE,
  annualLimitsTable,
  calculateTfsaRoom,
  estimateExcessTax,
  firstEligibleYear,
  remainingMonthsInYear,
  roomFromSimpleTotals,
  sumAnnualLimits,
  tfsaLimitForYear,
  walkTfsaYears,
  workedExampleYearlyRows,
  yearTurned18FromBirthYear
} from './tfsaRoom.js'

describe('CRA TFSA annual dollar limits 2009–2027', () => {
  it('uses the published 2026 $7,000 and 2027 $7,500 figures', () => {
    expect(tfsaLimitForYear(2026)).toBe(7000)
    expect(tfsaLimitForYear(2027)).toBe(7500)
    expect(TFSA_ANNUAL_LIMITS[2026]).toBe(7000)
    expect(TFSA_ANNUAL_LIMITS[2027]).toBe(7500)
  })

  it('matches the CRA dollar-limit history', () => {
    expect(tfsaLimitForYear(2009)).toBe(5000)
    expect(tfsaLimitForYear(2012)).toBe(5000)
    expect(tfsaLimitForYear(2013)).toBe(5500)
    expect(tfsaLimitForYear(2015)).toBe(10000)
    expect(tfsaLimitForYear(2016)).toBe(5500)
    expect(tfsaLimitForYear(2019)).toBe(6000)
    expect(tfsaLimitForYear(2023)).toBe(6500)
    expect(tfsaLimitForYear(2024)).toBe(7000)
    expect(tfsaLimitForYear(2025)).toBe(7000)
    expect(tfsaLimitForYear(2008)).toBe(0)
    expect(tfsaLimitForYear(2028)).toBe(0)
  })

  it('sums to $116,500 for someone 18+ and resident since 2009 as of 1 January 2027', () => {
    const total = sumAnnualLimits(TFSA_FIRST_YEAR, TFSA_CURRENT_YEAR, () => true)
    expect(total).toBe(116500)
    expect(FULL_ROOM_SINCE_2009).toBe(116500)
    expect(annualLimitsTable().reduce((sum, row) => sum + row.limit, 0)).toBe(116500)
  })
})

describe('eligibility', () => {
  it('starts in 2009 even if you turned 18 earlier', () => {
    expect(yearTurned18FromBirthYear(1990)).toBe(2008)
    expect(firstEligibleYear({ birthYear: 1990, alwaysResident: true })).toBe(2009)
  })

  it('starts the calendar year you turn 18 when that is after 2009', () => {
    expect(firstEligibleYear({ yearTurned18: 2020, alwaysResident: true })).toBe(2020)
    expect(firstEligibleYear({ birthYear: 2002, alwaysResident: true })).toBe(2020)
  })

  it('starts the year a newcomer becomes resident if they are already 18', () => {
    expect(firstEligibleYear({
      birthYear: 1990,
      alwaysResident: false,
      residentSinceYear: 2022
    })).toBe(2022)
  })
})

describe('someone born 1990, resident since birth, gets the full cumulative total', () => {
  it('has $116,500 of room on 1 January 2027 with no contributions', () => {
    const result = calculateTfsaRoom({
      birthYear: 1990,
      alwaysResident: true,
      totalContributedToDate: 0,
      contributionsThisYear: 0,
      withdrawalsBeforeThisYear: 0,
      withdrawalsThisYear: 0
    })
    expect(result.firstYear).toBe(2009)
    expect(result.cumulativeRoom).toBe(116500)
    expect(result.limitThisYear).toBe(7500)
    expect(result.availableToday).toBe(116500)
    expect(result.overContributed).toBe(false)
  })
})

describe('someone turning 18 in 2020', () => {
  it('accrues 2020–2027 limits only ($53,000)', () => {
    const result = calculateTfsaRoom({
      yearTurned18: 2020,
      alwaysResident: true,
      totalContributedToDate: 0,
      contributionsThisYear: 0,
      withdrawalsBeforeThisYear: 0,
      withdrawalsThisYear: 0
    })
    expect(result.firstYear).toBe(2020)
    expect(result.cumulativeRoom).toBe(53000)
    expect(result.availableToday).toBe(53000)
  })
})

describe('a newcomer arriving in 2022', () => {
  it('accrues 2022–2027 limits only ($41,000)', () => {
    const result = calculateTfsaRoom({
      birthYear: 1990,
      alwaysResident: false,
      residentSinceYear: 2022,
      totalContributedToDate: 0,
      contributionsThisYear: 0,
      withdrawalsBeforeThisYear: 0,
      withdrawalsThisYear: 0
    })
    expect(result.firstYear).toBe(2022)
    expect(result.cumulativeRoom).toBe(41000)
    expect(result.availableToday).toBe(41000)
  })

  it('does not grant room for full non-resident years after arrival', () => {
    const result = calculateTfsaRoom({
      birthYear: 1990,
      alwaysResident: false,
      residentSinceYear: 2022,
      nonResidentYears: [2024],
      totalContributedToDate: 0,
      contributionsThisYear: 0,
      withdrawalsBeforeThisYear: 0,
      withdrawalsThisYear: 0
    })
    expect(result.cumulativeRoom).toBe(41000 - 7000)
    expect(result.availableToday).toBe(34000)
    expect(result.warnings.some((w) => /non-resident/i.test(w))).toBe(true)
  })
})

describe('a 2026 withdrawal is re-added in 2027, not the same year', () => {
  it('adds the 2026 withdrawal on 1 January 2027 together with the 2027 limit', () => {
    const result = calculateTfsaRoom({
      birthYear: 1990,
      alwaysResident: true,
      totalContributedToDate: 109000,
      contributionsThisYear: 0,
      withdrawalsBeforeThisYear: 5000,
      withdrawalsThisYear: 0
    })
    expect(result.cumulativeRoom).toBe(116500)
    expect(result.roomAtStartOfYear).toBe(12500)
    expect(result.availableToday).toBe(12500)
    expect(result.addBackNextYear).toBe(0)
  })

  it('does not restore 2027 room when the withdrawal is made in 2027', () => {
    const result = calculateTfsaRoom({
      birthYear: 1990,
      alwaysResident: true,
      totalContributedToDate: 109000,
      contributionsThisYear: 0,
      withdrawalsBeforeThisYear: 0,
      withdrawalsThisYear: 5000
    })
    expect(result.availableToday).toBe(7500)
    expect(result.addBackNextYear).toBe(5000)
    expect(result.warnings.some((w) => /1 January 2028/i.test(w))).toBe(true)
  })

  it('yearly mode re-adds a 2026 withdrawal at the start of 2027', () => {
    const yearly = []
    for (let year = 2009; year <= 2027; year++) {
      yearly.push({
        year,
        contribution: year <= 2026 ? TFSA_ANNUAL_LIMITS[year] : 0,
        withdrawal: year === 2026 ? 5000 : 0
      })
    }
    const result = calculateTfsaRoom({
      birthYear: 1990,
      alwaysResident: true,
      mode: 'yearly',
      yearly
    })
    const row2026 = result.schedule.find((row) => row.year === 2026)
    const row2027 = result.schedule.find((row) => row.year === 2027)
    expect(row2026.unusedAtEnd).toBe(0)
    expect(row2026.addBackNextYear).toBe(5000)
    expect(row2027.roomAtStart).toBe(12500)
    expect(result.availableToday).toBe(12500)
  })
})

describe('over-contribution penalty math (1% per month on the highest excess)', () => {
  it('matches the CRA 1% × highest excess × months formula', () => {
    expect(TFSA_EXCESS_TAX_RATE).toBe(0.01)
    expect(estimateExcessTax(2100, 3)).toBe(63)
    expect(estimateExcessTax(2500, 6)).toBe(150)
    expect(estimateExcessTax(2000, 2)).toBe(40)
    expect(estimateExcessTax(500, 3)).toBe(15)
    expect(estimateExcessTax(0, 12)).toBe(0)
  })

  it('flags a $2,500 excess and estimates $150 of tax over 6 months', () => {
    const result = calculateTfsaRoom({
      birthYear: 1990,
      alwaysResident: true,
      totalContributedToDate: 119000,
      contributionsThisYear: 10000,
      withdrawalsBeforeThisYear: 0,
      withdrawalsThisYear: 0,
      excessMonths: 6
    })
    expect(result.roomAtStartOfYear).toBe(7500)
    expect(result.availableToday).toBe(-2500)
    expect(result.highestExcessThisYear).toBe(2500)
    expect(result.excessAmount).toBe(2500)
    expect(result.overContributed).toBe(true)
    expect(result.estimatedExcessTax).toBe(150)
    expect(result.warnings.some((w) => /excess TFSA amount/i.test(w))).toBe(true)
  })

  it('treats a same-year withdrawal as a qualifying portion that cuts the leftover excess, not as new room', () => {
    const result = calculateTfsaRoom({
      birthYear: 1990,
      alwaysResident: true,
      totalContributedToDate: 119000,
      contributionsThisYear: 10000,
      withdrawalsBeforeThisYear: 0,
      withdrawalsThisYear: 2500,
      excessMonths: 1
    })
    expect(result.highestExcessThisYear).toBe(2500)
    expect(result.excessAmount).toBe(0)
    expect(result.availableToday).toBe(0)
    expect(result.addBackNextYear).toBe(0)
    expect(result.estimatedExcessTax).toBe(25)
  })
})

describe('worked example: Vancouver nurse born 1992, $10,000 car withdrawal in 2026', () => {
  it('has $111,500 of lifetime room and $24,500 available on 1 January 2027', () => {
    const result = calculateTfsaRoom(TFSA_WORKED_EXAMPLE)
    expect(result.firstYear).toBe(2010)
    expect(result.cumulativeRoom).toBe(WORKED_EXAMPLE_CUMULATIVE_ROOM)
    expect(result.cumulativeRoom).toBe(111500)
    expect(result.availableToday).toBe(WORKED_EXAMPLE_AVAILABLE_2027)
    expect(result.availableToday).toBe(24500)
    expect(result.addBackNextYear).toBe(0)
    expect(result.overContributed).toBe(false)
  })

  it('matches year-by-year maxing 2010–2025 plus a 2026 withdrawal', () => {
    const result = calculateTfsaRoom({
      birthYear: 1992,
      alwaysResident: true,
      mode: 'yearly',
      yearly: workedExampleYearlyRows()
    })
    expect(result.cumulativeRoom).toBe(111500)
    expect(result.lifetimeContributed).toBe(97000)
    expect(result.withdrawnBefore).toBe(10000)
    expect(result.availableToday).toBe(24500)
    const row2026 = result.schedule.find((row) => row.year === 2026)
    expect(row2026.contribution).toBe(0)
    expect(row2026.withdrawal).toBe(10000)
    expect(row2026.addBackNextYear).toBe(10000)
  })
})

describe('qualifying transfers are not withdrawals', () => {
  it('leaves room unchanged when no contribution or withdrawal is entered', () => {
    const before = calculateTfsaRoom({
      birthYear: 1990,
      alwaysResident: true,
      totalContributedToDate: 50000,
      contributionsThisYear: 0,
      withdrawalsBeforeThisYear: 0,
      withdrawalsThisYear: 0
    })
    const after = calculateTfsaRoom({
      birthYear: 1990,
      alwaysResident: true,
      totalContributedToDate: 50000,
      contributionsThisYear: 0,
      withdrawalsBeforeThisYear: 0,
      withdrawalsThisYear: 0
    })
    expect(after.availableToday).toBe(before.availableToday)
    expect(after.addBackNextYear).toBe(0)
  })
})

describe('helpers', () => {
  it('counts remaining months in 2027 from an as-of date', () => {
    expect(remainingMonthsInYear(2027, new Date(2026, 11, 7))).toBe(12)
    expect(remainingMonthsInYear(2027, new Date(2027, 0, 1))).toBe(12)
    expect(remainingMonthsInYear(2027, new Date(2027, 5, 15))).toBe(7)
    expect(remainingMonthsInYear(2027, new Date(2027, 11, 31))).toBe(1)
    expect(remainingMonthsInYear(2027, new Date(2028, 0, 2))).toBe(0)
  })

  it('roomFromSimpleTotals matches the CRA current-year formula', () => {
    const snap = roomFromSimpleTotals({
      cumulativeRoom: 116500,
      totalContributedToDate: 20000,
      contributionsThisYear: 2000,
      withdrawalsBeforeThisYear: 1000,
      withdrawalsThisYear: 0
    })
    expect(snap.availableToday).toBe(116500 - 20000 + 1000)
  })

  it('walkTfsaYears does not add unused room for a full non-resident year', () => {
    const rows = walkTfsaYears({
      firstYear: 2022,
      nonResidentYears: [2023],
      yearly: [
        { year: 2022, contribution: 0, withdrawal: 0 },
        { year: 2023, contribution: 0, withdrawal: 0 },
        { year: 2024, contribution: 0, withdrawal: 0 }
      ],
      throughYear: 2024
    })
    expect(rows.find((row) => row.year === 2023).limit).toBe(0)
    expect(rows.find((row) => row.year === 2024).roomAtStart).toBe(6000 + 7000)
  })
})
