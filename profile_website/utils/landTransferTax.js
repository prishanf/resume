/**
 * Canadian land transfer / property transfer tax calculator (2026).
 *
 * Covers all 13 provinces and territories. Some jurisdictions levy a
 * transfer tax; Alberta, Saskatchewan, Newfoundland and Labrador, Yukon,
 * the Northwest Territories and Nunavut charge land-titles / registry
 * fees instead. Rates and thresholds are cited to official government
 * sources in the comments on each province block and in LTT_SOURCES.
 *
 * Accessed 2026-11-30. Not financial, legal or tax advice. Confirm with
 * your lawyer or notary before closing.
 */

import { CANADA_PROVINCE_CODES, normalizeCanadaProvince } from './canadianTax.js'

export const LTT_YEAR = 2026
export const LTT_DEFAULT_PROVINCE = 'BC'
export const CANADA_LTT_PROVINCE_CODES = CANADA_PROVINCE_CODES

export const NS_DEED_RATES = [
  { rate: 0.01, label: '1.0%' },
  { rate: 0.0125, label: '1.25%' },
  { rate: 0.015, label: '1.5% (Halifax Regional Municipality)' }
]
export const NS_DEFAULT_RATE = 0.015

export const LTT_SOURCES = [
  {
    id: 'bc-ptt',
    label: 'B.C. Property Transfer Tax rates',
    url: 'https://www2.gov.bc.ca/gov/content/taxes/property-taxes/property-transfer-tax'
  },
  {
    id: 'bc-fthb',
    label: 'B.C. first time home buyers’ program',
    url: 'https://www2.gov.bc.ca/gov/content/taxes/property-taxes/property-transfer-tax/exemptions/first-time-home-buyers'
  },
  {
    id: 'bc-fthb-amounts',
    label: 'B.C. first time home buyers’ exemption amounts (April 1, 2024+)',
    url: 'https://www2.gov.bc.ca/gov/content/taxes/property-taxes/property-transfer-tax/exemptions/first-time-home-buyers/current-amount'
  },
  {
    id: 'bc-newbuild',
    label: 'B.C. newly built home exemption',
    url: 'https://www2.gov.bc.ca/gov/content/taxes/property-taxes/property-transfer-tax/exemptions/newly-built-home-exemption'
  },
  {
    id: 'bc-newbuild-amounts',
    label: 'B.C. newly built home exemption amounts',
    url: 'https://www2.gov.bc.ca/gov/content/taxes/property-taxes/property-transfer-tax/exemptions/newly-built-home-exemption/exemption-amounts'
  },
  {
    id: 'bc-additional',
    label: 'B.C. additional PTT for foreign entities (20%, specified areas)',
    url: 'https://www2.gov.bc.ca/gov/content/taxes/property-taxes/property-transfer-tax/additional-property-transfer-tax'
  },
  {
    id: 'on-ltt',
    label: 'Ontario calculating land transfer tax',
    url: 'https://www.ontario.ca/document/land-transfer-tax/calculating-land-transfer-tax'
  },
  {
    id: 'on-fthb',
    label: 'Ontario first-time homebuyer LTT refund',
    url: 'https://www.ontario.ca/document/land-transfer-tax/land-transfer-tax-refunds-first-time-homebuyers'
  },
  {
    id: 'on-nrst',
    label: 'Ontario Non-Resident Speculation Tax (25%)',
    url: 'https://www.ontario.ca/document/non-resident-speculation-tax'
  },
  {
    id: 'to-mltt',
    label: 'Toronto Municipal Land Transfer Tax rates (incl. April 1, 2026)',
    url: 'https://www.toronto.ca/services-payments/property-taxes-utilities/municipal-land-transfer-tax-mltt/municipal-land-transfer-tax-mltt-rates-and-fees/'
  },
  {
    id: 'to-rebate',
    label: 'Toronto MLTT first-time home buyer rebate (max $4,475)',
    url: 'https://www.toronto.ca/services-payments/property-taxes-utilities/municipal-land-transfer-tax-mltt/municipal-land-transfer-tax-mltt-rebate-opportunities/'
  },
  {
    id: 'mb-ltt',
    label: 'Manitoba land transfer tax',
    url: 'https://www.manitoba.ca/finance/other/landtransfertax.html'
  },
  {
    id: 'mb-fees',
    label: 'Manitoba land titles fees (Teranet Manitoba, Jan 4, 2026)',
    url: 'https://teranetmanitoba.ca/land-titles/land-titles-fees/'
  },
  {
    id: 'qc-act',
    label: 'Quebec Loi concernant les droits sur les mutations immobilières, art. 2 (2026 thresholds)',
    url: 'https://www.legisquebec.gouv.qc.ca/fr/document/lc/D-15.1'
  },
  {
    id: 'qc-mtl',
    label: 'Montréal property transfer duties (welcome tax) 2026 brackets',
    url: 'https://montreal.ca/en/articles/how-property-transfer-duties-are-calculated-9279'
  },
  {
    id: 'nb-act',
    label: 'New Brunswick Real Property Transfer Tax Act, s. 2(1.03) (1% since April 1, 2016)',
    url: 'https://laws.gnb.ca/en/document/cs/r-2.1'
  },
  {
    id: 'ns-dtt',
    label: 'Nova Scotia municipal deed transfer tax (rates PDF, July 2026)',
    url: 'https://novascotia.ca/sns/pdf/ans-property-dtt-rates.pdf'
  },
  {
    id: 'ns-page',
    label: 'Nova Scotia municipal deed transfer and property tax',
    url: 'https://www.novascotia.ca/municipal-deed-transfer-and-property-tax'
  },
  {
    id: 'pe-act',
    label: 'P.E.I. Real Property Transfer Tax Act, ss. 3–5 (1%; FTHB; $30,000 low-cost exemption)',
    url: 'https://www.princeedwardisland.ca/sites/default/files/legislation/r-05-1-real_property_transfer_tax_act.pdf'
  },
  {
    id: 'pe-intro',
    label: 'P.E.I. Real Property Transfer Tax introduction',
    url: 'https://www.princeedwardisland.ca/en/information/finance-and-affordability/real-property-transfer-tax-introduction'
  },
  {
    id: 'pe-fthb',
    label: 'P.E.I. first-time home buyers exemption',
    url: 'https://www.princeedwardisland.ca/en/information/finance/real-property-transfer-tax-first-time-home-buyers-exemption'
  },
  {
    id: 'nl-fees',
    label: 'Newfoundland and Labrador Registry of Deeds prescribed fees',
    url: 'https://www.gov.nl.ca/gs/files/forms-files-fees-deed.pdf'
  },
  {
    id: 'ab-levy',
    label: 'Alberta land titles registration levy ($5 per $5,000 from 20 Oct 2024)',
    url: 'https://www.alberta.ca/register-land-title-document-plan'
  },
  {
    id: 'ab-schedule',
    label: 'Alberta Land Titles common documents fee schedule ($50 + $5/$5,000)',
    url: 'https://www.alberta.ca/system/files/sartr-land-titles-and-surveys-common-documents-fee-schedule.pdf'
  },
  {
    id: 'sk-fees',
    label: 'Saskatchewan ISC land title fees (effective April 15, 2026)',
    url: 'https://www.saskregistries.ca/hubfs/Land-Title-Fees-Table-04-2026.pdf'
  },
  {
    id: 'yt-fees',
    label: 'Yukon Land Titles fees',
    url: 'https://yukon.ca/en/housing-and-property/land-and-property/find-out-about-land-titles-fees'
  },
  {
    id: 'nt-reg',
    label: 'NWT Land Titles Tariff of Fees Regulations, R-062-93 (Schedule item 1)',
    url: 'https://gazette.opennwt.ca/regulations/R-062-93/'
  },
  {
    id: 'nu-reg',
    label: 'Nunavut Land Titles Tariff of Fees Regulations (originating R-062-93)',
    url: 'https://www.nunavutlegislation.ca/en/media/1037'
  }
]

function round2 (n) {
  return Math.round((n + Number.EPSILON) * 100) / 100
}

function roundNearestDollar (n) {
  return Math.round(n)
}

function asNumber (value, fallback = 0) {
  const n = Number(value)
  return Number.isFinite(n) ? n : fallback
}

function money (value) {
  return round2(Math.max(0, asNumber(value)))
}

function ceilUnits (value, unit) {
  if (value <= 0) return 0
  return Math.ceil(value / unit)
}

/**
 * Progressive brackets: each tuple is [upperBound, rate]. Last bound may be Infinity.
 * Returns { tax, rows } where rows are the slice of value in each bracket.
 */
export function taxFromBracketsWithRows (value, brackets) {
  const amount = money(value)
  const rows = []
  let tax = 0
  let prev = 0
  for (const [to, rate] of brackets) {
    const slice = Math.max(0, Math.min(amount, to) - prev)
    const sliceTax = round2(slice * rate)
    if (slice > 0 || amount === 0 && prev === 0) {
      rows.push({
        from: prev,
        to: to === Infinity ? null : to,
        rate,
        amount: round2(slice),
        tax: sliceTax
      })
    }
    tax = round2(tax + sliceTax)
    if (amount <= to) break
    prev = to
  }
  return { tax, rows }
}

function emptyResult (partial = {}) {
  return {
    year: LTT_YEAR,
    province: LTT_DEFAULT_PROVINCE,
    provinceName: 'British Columbia',
    chargeKind: 'tax',
    chargeLabel: 'Property transfer tax',
    purchasePrice: 0,
    otherValue: 0,
    taxableValue: 0,
    taxableValueNote: '',
    taxBeforeRelief: 0,
    relief: 0,
    taxPayable: 0,
    additionalTaxes: [],
    additionalTax: 0,
    fees: [],
    feeTotal: 0,
    totalPayable: 0,
    effectiveRate: 0,
    brackets: [],
    reliefRows: [],
    notes: [],
    warnings: [],
    cashToCloseNote: '',
    sources: [],
    ...partial
  }
}

function provinceName (code) {
  return {
    BC: 'British Columbia',
    AB: 'Alberta',
    SK: 'Saskatchewan',
    MB: 'Manitoba',
    ON: 'Ontario',
    QC: 'Quebec',
    NB: 'New Brunswick',
    NS: 'Nova Scotia',
    PE: 'Prince Edward Island',
    NL: 'Newfoundland and Labrador',
    YT: 'Yukon',
    NT: 'Northwest Territories',
    NU: 'Nunavut'
  }[code] || code
}

export const PROVINCE_OPTIONS = CANADA_LTT_PROVINCE_CODES.map((code) => ({
  code,
  name: provinceName(code)
}))

function cashNote (total, kind) {
  const what = kind === 'fee'
    ? 'This registration fee is typically paid when the transfer is registered, through your lawyer or notary.'
    : 'This amount is typically due at closing, paid through your lawyer or notary’s trust account.'
  return `${what} It does not include legal fees, title insurance, property-tax adjustments, CMHC premium, inspection, or moving costs. Confirm the exact figure on your statement of adjustments.`
}

function finish (result) {
  const total = round2(result.taxPayable + result.additionalTax + result.feeTotal)
  result.totalPayable = total
  result.effectiveRate = result.taxableValue > 0 ? round2(total / result.taxableValue * 10000) / 10000 : 0
  result.cashToCloseNote = cashNote(total, result.chargeKind)
  return result
}

function taxableFrom (input, mode) {
  const price = money(input.purchasePrice)
  const other = money(input.fairMarketValue)
  const fmv = other > 0 ? other : price
  if (mode === 'fmv') {
    return {
      purchasePrice: price,
      otherValue: fmv,
      taxableValue: fmv,
      taxableValueNote: 'Fair market value. If you leave FMV blank, the purchase price is used.'
    }
  }
  if (mode === 'greater') {
    const taxable = Math.max(price, fmv)
    return {
      purchasePrice: price,
      otherValue: fmv,
      taxableValue: taxable,
      taxableValueNote: 'Greater of the consideration (purchase price) and assessed / fair market value.'
    }
  }
  if (mode === 'price') {
    return {
      purchasePrice: price,
      otherValue: fmv,
      taxableValue: price,
      taxableValueNote: 'Value of the consideration (purchase price), excluding HST.'
    }
  }
  return {
    purchasePrice: price,
    otherValue: fmv,
    taxableValue: fmv,
    taxableValueNote: 'Declared / land value. If you leave FMV blank, the purchase price is used.'
  }
}

function addFee (result, label, amount, note) {
  const value = round2(amount)
  result.fees.push({ label, amount: value, note: note || '' })
  result.feeTotal = round2(result.feeTotal + value)
}

function addAdditional (result, label, amount, note) {
  const value = round2(amount)
  if (value <= 0) return
  result.additionalTaxes.push({ label, amount: value, note: note || '' })
  result.additionalTax = round2(result.additionalTax + value)
}

function reliefRow (label, amount, note) {
  return { label, amount: round2(amount), note: note || '' }
}

// ---------------------------------------------------------------------------
// British Columbia
// General PTT: 1% to $200k, 2% to $2M, 3% above $2M.
// Further 2% on the residential portion over $3M.
// FTHB (Apr 1, 2024+): full PTT if FMV ≤ $500k; $8,000 exemption if
// $500k < FMV ≤ $835k; linear phase-out $835k–$860k.
// Newly built (Apr 1, 2024+): full exemption if FMV ≤ $1.1M; phase-out
// to $1.15M using PTT × ((1,100,000 + 50,000 − FMV) / 50,000).
// The two exemptions cannot be stacked; the tool applies the larger.
// Additional PTT: 20% of FMV of the residential portion in specified
// regional districts, for foreign nationals / corporations / taxable trustees.
// ---------------------------------------------------------------------------
const BC_GENERAL = [[200000, 0.01], [2000000, 0.02], [Infinity, 0.03]]
const BC_FTHB_FULL = 500000
const BC_FTHB_MAX = 835000
const BC_FTHB_PHASE_END = 860000
const BC_FTHB_EXEMPTION_CAP = 8000
const BC_NEW_FULL = 1100000
const BC_NEW_PHASE = 50000
const BC_NEW_END = 1150000
const BC_EXTRA_RESIDENTIAL = 3000000
const BC_EXTRA_RATE = 0.02
const BC_FOREIGN_RATE = 0.20

function bcGeneralPtt (value) {
  return taxFromBracketsWithRows(value, BC_GENERAL)
}

function bcExtraResidential (value) {
  const extraBase = Math.max(0, money(value) - BC_EXTRA_RESIDENTIAL)
  return round2(extraBase * BC_EXTRA_RATE)
}

function bcFthbExemption (fmv, generalPlusExtra) {
  if (fmv <= BC_FTHB_FULL) return round2(generalPlusExtra)
  if (fmv <= BC_FTHB_MAX) return BC_FTHB_EXEMPTION_CAP
  if (fmv < BC_FTHB_PHASE_END) {
    return round2(BC_FTHB_EXEMPTION_CAP * (BC_FTHB_PHASE_END - fmv) / (BC_FTHB_PHASE_END - BC_FTHB_MAX))
  }
  return 0
}

function bcNewBuildExemption (fmv, generalPlusExtra) {
  if (fmv <= BC_NEW_FULL) return round2(generalPlusExtra)
  if (fmv < BC_NEW_END) {
    return round2(generalPlusExtra * ((BC_NEW_FULL + BC_NEW_PHASE - fmv) / BC_NEW_PHASE))
  }
  return 0
}

function calculateBc (input, base) {
  const { tax, rows } = bcGeneralPtt(base.taxableValue)
  const extra = bcExtraResidential(base.taxableValue)
  const extraRow = extra > 0
    ? {
        from: BC_EXTRA_RESIDENTIAL,
        to: null,
        rate: BC_EXTRA_RATE,
        amount: round2(Math.max(0, base.taxableValue - BC_EXTRA_RESIDENTIAL)),
        tax: extra,
        label: 'Further 2% on residential value over $3,000,000'
      }
    : null

  const before = round2(tax + extra)
  const foreign = Boolean(input.isForeignBuyer)
  const fthbOk = Boolean(input.firstTimeBuyer) && !foreign
  const newOk = Boolean(input.newlyBuilt) && !foreign

  let fthb = 0
  let neu = 0
  if (fthbOk) fthb = bcFthbExemption(base.taxableValue, before)
  if (newOk) neu = bcNewBuildExemption(base.taxableValue, before)

  const reliefRows = []
  let relief = 0
  if (fthbOk && newOk) {
    if (neu >= fthb) {
      relief = neu
      reliefRows.push(reliefRow('Newly built home exemption', neu, 'Cannot be combined with the first-time home buyers’ exemption; the larger amount is used.'))
      if (fthb > 0) {
        reliefRows.push(reliefRow('First-time home buyers’ exemption (not applied)', 0, `Would have been ${fthb.toFixed(2)}; the newly built exemption is larger.`))
      }
    } else {
      relief = fthb
      reliefRows.push(reliefRow('First-time home buyers’ exemption', fthb, 'Cannot be combined with the newly built home exemption; the larger amount is used.'))
      reliefRows.push(reliefRow('Newly built home exemption (not applied)', 0, `Would have been ${neu.toFixed(2)}; the first-time exemption is larger.`))
    }
  } else if (newOk && neu > 0) {
    relief = neu
    reliefRows.push(reliefRow('Newly built home exemption', neu, 'Full exemption at or under $1,100,000 FMV (April 1, 2024+); phases out to $1,150,000.'))
  } else if (fthbOk && fthb > 0) {
    relief = fthb
    reliefRows.push(reliefRow('First-time home buyers’ exemption', fthb, 'Exempts PTT on the first $500,000; $8,000 cap from $500,001 to $835,000; phases out to $860,000 (April 1, 2024+).'))
  } else if (fthbOk && base.taxableValue >= BC_FTHB_PHASE_END) {
    base.warnings.push('First-time home buyers’ exemption does not apply at a fair market value of $860,000 or more.')
  }

  relief = Math.min(relief, before)
  const taxPayable = round2(Math.max(0, before - relief))

  if (foreign && input.inSpecifiedArea !== false) {
    addAdditional(
      base,
      'Additional property transfer tax (foreign entity)',
      round2(base.taxableValue * BC_FOREIGN_RATE),
      '20% of fair market value of the residential portion in Capital, Fraser Valley, Metro Vancouver, Central Okanagan, or Nanaimo regional districts.'
    )
  } else if (foreign && input.inSpecifiedArea === false) {
    base.notes.push('Additional 20% PTT applies only in specified B.C. regional districts. This property is marked as outside those areas.')
  }

  if (foreign) {
    base.warnings.push('Foreign nationals, foreign corporations and taxable trustees are not eligible for the first-time or newly built home exemptions.')
  }

  return finish({
    ...base,
    chargeKind: 'tax',
    chargeLabel: 'Property transfer tax',
    taxBeforeRelief: before,
    relief,
    taxPayable,
    brackets: extraRow ? [...rows, extraRow] : rows,
    reliefRows,
    sources: ['bc-ptt', 'bc-fthb', 'bc-fthb-amounts', 'bc-newbuild', 'bc-newbuild-amounts', 'bc-additional']
  })
}

// ---------------------------------------------------------------------------
// Ontario LTT + Toronto MLTT + NRST / MNRST
// LTT (APS after 14 Nov 2016, registration on/after 1 Jan 2017), 1–2 SFR:
// 0.5% / 1% / 1.5% / 2% / 2.5% over $2M.
// FTHB refund max $4,000 (full on first $368,000).
// Toronto MLTT: same first four brackets, then 2.5% to $3M, then the
// April 1, 2026 high-value rates. FTHB rebate max $4,475.
// NRST 25% anywhere in Ontario. Toronto MNRST 10% from 1 Jan 2025.
// ---------------------------------------------------------------------------
const ON_SFR = [
  [55000, 0.005],
  [250000, 0.01],
  [400000, 0.015],
  [2000000, 0.02],
  [Infinity, 0.025]
]
const TO_SFR = [
  [55000, 0.005],
  [250000, 0.01],
  [400000, 0.015],
  [2000000, 0.02],
  [3000000, 0.025],
  [4000000, 0.044],
  [5000000, 0.0545],
  [10000000, 0.065],
  [20000000, 0.0755],
  [Infinity, 0.086]
]
const ON_FTHB_MAX = 4000
const TO_FTHB_MAX = 4475
const ON_NRST = 0.25
const TO_MNRST = 0.10

function calculateOn (input, base) {
  const { tax, rows } = taxFromBracketsWithRows(base.taxableValue, ON_SFR)
  const foreign = Boolean(input.isForeignBuyer)
  const fthbOk = Boolean(input.firstTimeBuyer) && !foreign
  const onRelief = fthbOk ? Math.min(tax, ON_FTHB_MAX) : 0
  const onNet = round2(Math.max(0, tax - onRelief))

  const reliefRows = []
  if (onRelief > 0) {
    reliefRows.push(reliefRow(
      'Ontario first-time homebuyer refund',
      onRelief,
      'Maximum $4,000 from 1 January 2017. Qualifying purchasers pay no provincial LTT on the first $368,000.'
    ))
  }

  let mlttBefore = 0
  let mlttRelief = 0
  let mlttNet = 0
  let mlttRows = []
  if (input.inToronto) {
    const mltt = taxFromBracketsWithRows(base.taxableValue, TO_SFR)
    mlttBefore = mltt.tax
    mlttRows = mltt.rows.map((row) => ({ ...row, label: 'Toronto MLTT' }))
    mlttRelief = fthbOk ? Math.min(mlttBefore, TO_FTHB_MAX) : 0
    mlttNet = round2(Math.max(0, mlttBefore - mlttRelief))
    if (mlttRelief > 0) {
      reliefRows.push(reliefRow(
        'Toronto MLTT first-time home buyer rebate',
        mlttRelief,
        'Maximum $4,475, which is the MLTT on the first $400,000.'
      ))
    }
    base.notes.push('Toronto MLTT is payable in addition to Ontario LTT. High-value residential MLTT rates in this tool are those in effect 1 April 2026.')
  }

  if (foreign) {
    addAdditional(base, 'Ontario Non-Resident Speculation Tax', round2(base.taxableValue * ON_NRST), '25% of the value of the consideration, anywhere in Ontario, from 25 October 2022.')
    if (input.inToronto) {
      addAdditional(base, 'Toronto municipal non-resident speculation tax', round2(base.taxableValue * TO_MNRST), '10% of the purchase price on certain residential property, from 1 January 2025, in addition to MLTT and NRST.')
    }
    base.warnings.push('The Ontario and Toronto first-time buyer refunds require the purchaser to be a Canadian citizen or permanent resident. They are not applied for a foreign-buyer scenario.')
  }

  const brackets = input.inToronto
    ? [...rows.map((row) => ({ ...row, label: 'Ontario LTT' })), ...mlttRows]
    : rows

  return finish({
    ...base,
    chargeKind: 'tax',
    chargeLabel: input.inToronto ? 'Ontario LTT + Toronto MLTT' : 'Ontario land transfer tax',
    taxBeforeRelief: round2(tax + mlttBefore),
    relief: round2(onRelief + mlttRelief),
    taxPayable: round2(onNet + mlttNet),
    brackets,
    reliefRows,
    sources: input.inToronto
      ? ['on-ltt', 'on-fthb', 'on-nrst', 'to-mltt', 'to-rebate']
      : ['on-ltt', 'on-fthb', 'on-nrst']
  })
}

// ---------------------------------------------------------------------------
// Manitoba LTT + 2026 land titles registration fee
// ---------------------------------------------------------------------------
const MB_BRACKETS = [
  [30000, 0],
  [90000, 0.005],
  [150000, 0.01],
  [200000, 0.015],
  [Infinity, 0.02]
]
const MB_EREG_FEE = 137

function calculateMb (input, base) {
  const { tax, rows } = taxFromBracketsWithRows(base.taxableValue, MB_BRACKETS)
  addFee(base, 'Land titles registration fee (electronic)', MB_EREG_FEE, 'Teranet Manitoba TR1 electronic fee from 4 January 2026. Paper is $144. Separate from land transfer tax.')
  return finish({
    ...base,
    chargeKind: 'tax',
    chargeLabel: 'Manitoba land transfer tax',
    taxBeforeRelief: tax,
    relief: 0,
    taxPayable: tax,
    brackets: rows,
    reliefRows: [],
    sources: ['mb-ltt', 'mb-fees']
  })
}

// ---------------------------------------------------------------------------
// Quebec droits de mutation (welcome tax). 2026 statutory brackets
// $62,900 / $315,000. Montréal publishes higher brackets above that.
// Tax base is the highest of consideration paid, consideration stipulated,
// and market value — modelled as max(purchase price, FMV).
// ---------------------------------------------------------------------------
const QC_STATUTORY_2026 = [
  [62900, 0.005],
  [315000, 0.01],
  [Infinity, 0.015]
]
const QC_MONTREAL_2026 = [
  [62900, 0.005],
  [315000, 0.01],
  [552300, 0.015],
  [1104700, 0.02],
  [2136500, 0.025],
  [3113000, 0.035],
  [Infinity, 0.04]
]

function calculateQc (input, base) {
  const brackets = input.inMontreal ? QC_MONTREAL_2026 : QC_STATUTORY_2026
  const { tax, rows } = taxFromBracketsWithRows(base.taxableValue, brackets)
  if (!input.inMontreal) {
    base.notes.push('Municipalities other than Montréal may, by by-law, set a rate above 1.5% on the portion of the tax base over $500,000, up to 3%. This estimate uses the statutory provincial brackets only.')
  }
  return finish({
    ...base,
    chargeKind: 'tax',
    chargeLabel: input.inMontreal ? 'Montréal transfer duties (welcome tax)' : 'Quebec transfer duties (welcome tax)',
    taxBeforeRelief: tax,
    relief: 0,
    taxPayable: tax,
    brackets: rows,
    reliefRows: [],
    sources: input.inMontreal ? ['qc-act', 'qc-mtl'] : ['qc-act']
  })
}

function calculateNb (input, base) {
  const raw = base.taxableValue * 0.01
  const tax = roundNearestDollar(raw)
  const rows = [{
    from: 0,
    to: null,
    rate: 0.01,
    amount: base.taxableValue,
    tax
  }]
  base.notes.push('New Brunswick rounds the tax to the nearest dollar (fifty cents rounds up). There is no first-time buyer exemption in the Act.')
  return finish({
    ...base,
    chargeKind: 'tax',
    chargeLabel: 'New Brunswick real property transfer tax',
    taxBeforeRelief: tax,
    relief: 0,
    taxPayable: tax,
    brackets: rows,
    reliefRows: [],
    sources: ['nb-act']
  })
}

function calculateNs (input, base) {
  const rate = NS_DEED_RATES.some((row) => row.rate === Number(input.nsRate))
    ? Number(input.nsRate)
    : NS_DEFAULT_RATE
  const tax = round2(base.taxableValue * rate)
  const label = NS_DEED_RATES.find((row) => row.rate === rate)?.label || `${(rate * 100).toFixed(2)}%`
  base.notes.push(`Nova Scotia deed transfer tax is set by each municipality. This estimate uses ${label}. Confirm the rate for the municipality in Service Nova Scotia’s July 2026 PDF.`)
  return finish({
    ...base,
    chargeKind: 'tax',
    chargeLabel: 'Nova Scotia municipal deed transfer tax',
    taxBeforeRelief: tax,
    relief: 0,
    taxPayable: tax,
    brackets: [{ from: 0, to: null, rate, amount: base.taxableValue, tax }],
    reliefRows: [],
    nsRate: rate,
    sources: ['ns-dtt', 'ns-page']
  })
}

function calculatePe (input, base) {
  const raw = round2(base.taxableValue * 0.01)
  const foreign = Boolean(input.isForeignBuyer)
  const lowCost = base.taxableValue <= 30000
  const fthbOk = Boolean(input.firstTimeBuyer) && !foreign
  let relief = 0
  const reliefRows = []
  if (lowCost) {
    relief = raw
    reliefRows.push(reliefRow('Low-cost real property exemption', relief, 'No tax if the greater of consideration and assessed value does not exceed $30,000 (s. 4(2)).'))
  } else if (fthbOk) {
    relief = raw
    reliefRows.push(reliefRow('First-time home buyers’ exemption', relief, 'Full waiver of the 1% tax if every purchaser qualifies and files the declaration (s. 5). No purchase-price cap in the Act.'))
  }
  if (foreign && input.firstTimeBuyer) {
    base.warnings.push('The P.E.I. first-time home buyers’ exemption requires Canadian citizenship or permanent residence. It is not applied for a foreign-buyer scenario.')
  }
  const taxPayable = round2(Math.max(0, raw - relief))
  return finish({
    ...base,
    chargeKind: 'tax',
    chargeLabel: 'P.E.I. real property transfer tax',
    taxBeforeRelief: raw,
    relief,
    taxPayable,
    brackets: [{ from: 0, to: null, rate: 0.01, amount: base.taxableValue, tax: raw }],
    reliefRows,
    sources: ['pe-act', 'pe-intro', 'pe-fthb']
  })
}

function calculateNl (input, base) {
  // $100 when value ≤ $500; plus $0.40 for each additional $100 or part thereof.
  const value = base.taxableValue
  let fee = 100
  if (value > 500) {
    fee = round2(100 + ceilUnits(value - 500, 100) * 0.4)
  }
  addFee(base, 'Registry of Deeds registration fee', fee, 'Conveyance fee. The $5,000 cap in the schedule applies to mortgages, not conveyances.')
  return finish({
    ...base,
    chargeKind: 'fee',
    chargeLabel: 'Newfoundland and Labrador deed registration fee',
    taxBeforeRelief: 0,
    relief: 0,
    taxPayable: 0,
    brackets: [],
    reliefRows: [],
    notes: [...base.notes, 'Newfoundland and Labrador has no land transfer tax. This is the Registry of Deeds registration fee on the actual value of the property passing.'],
    sources: ['nl-fees']
  })
}

function calculateAb (input, base) {
  // $50 + $5 for each $5,000 or portion of land value. Levy in force 20 Oct 2024;
  // the January 1, 2027 common-documents schedule still lists the same formula.
  const units = ceilUnits(base.taxableValue, 5000)
  const fee = round2(50 + units * 5)
  addFee(base, 'Land titles transfer of land fee', fee, '$50 + $5 per $5,000 (or portion) of land value.')
  return finish({
    ...base,
    chargeKind: 'fee',
    chargeLabel: 'Alberta land titles transfer fee',
    taxBeforeRelief: 0,
    relief: 0,
    taxPayable: 0,
    brackets: [],
    reliefRows: [],
    notes: [...base.notes, 'Alberta has no land transfer tax. This is the Land Titles Office transfer-of-land fee (Land Titles Registration Levy from 20 October 2024).'],
    sources: ['ab-levy', 'ab-schedule']
  })
}

function calculateSk (input, base) {
  const value = base.taxableValue
  let fee = 0
  let note = ''
  if (value <= 500) {
    fee = 0
    note = 'Title or abstract transfer valued at $0 to $500 is free.'
  } else if (value <= 6300) {
    fee = 25
    note = 'Flat $25 for title value $500.01 to $6,300.'
  } else {
    fee = round2(value * 0.004)
    note = '0.4% of the value of the title or abstract, for values of $6,300.01 and greater (ISC table effective 15 April 2026).'
  }
  addFee(base, 'ISC title or abstract transfer fee', fee, note)
  return finish({
    ...base,
    chargeKind: 'fee',
    chargeLabel: 'Saskatchewan land titles transfer fee',
    taxBeforeRelief: 0,
    relief: 0,
    taxPayable: 0,
    brackets: [],
    reliefRows: [],
    notes: [...base.notes, 'Saskatchewan has no land transfer tax. This is the Information Services Corporation title-transfer fee.'],
    sources: ['sk-fees']
  })
}

function calculateYt (input, base) {
  const value = base.taxableValue
  let transfer = 750
  if (value < 100000) transfer = 50
  else if (value < 500000) transfer = 150
  else if (value < 3000000) transfer = 350
  else if (value < 10000000) transfer = 550
  addFee(base, 'Transfer and certificate of title', transfer, 'Land Titles Tariff of Fees Regulation. Plus the assurance fund.')

  const previous = money(input.previousDeclaredValue)
  const additional = Math.max(0, value - previous)
  let assurance = 0
  if (additional > 0) {
    const rest = Math.max(0, additional - 10000)
    assurance = rest > 0 ? round2(20 + ceilUnits(rest, 10000) * 10) : 20
  }
  addFee(
    base,
    'Assurance fund fee',
    assurance,
    '$20 on the first $10,000 of additional declared value since the last transfer, plus $10 per additional $10,000 or portion. Previous declared value defaults to $0, which charges the fund on the full current value.'
  )
  return finish({
    ...base,
    chargeKind: 'fee',
    chargeLabel: 'Yukon land titles fees',
    taxBeforeRelief: 0,
    relief: 0,
    taxPayable: 0,
    brackets: [],
    reliefRows: [],
    notes: [...base.notes, 'Yukon has no land transfer tax. The assurance fund is charged on additional declared value since the last transfer; enter the previous declared value if you know it.'],
    sources: ['yt-fees']
  })
}

function nwtStyleFee (value, minFee) {
  if (value <= 1000000) {
    return Math.max(minFee, round2(ceilUnits(value, 1000) * 1.5))
  }
  const first = round2(1000 * 1.5)
  const rest = round2(ceilUnits(value - 1000000, 1000) * 1)
  return round2(first + rest)
}

function calculateNt (input, base) {
  // R-062-93 Schedule item 1: $1.50 per $1,000, minimum $40, up to $1M;
  // above $1M, $1.50 per $1,000 up to $1M plus $1 per $1,000 after that.
  // A GNWT fee-schedule PDF dated 2 September 2025 exists; this tool uses
  // the last full regulation text that could be read (R-062-93). Confirm
  // the current Land Titles Office schedule before relying on the number.
  const fee = nwtStyleFee(base.taxableValue, 40)
  addFee(base, 'Land titles transfer fee', fee, '$1.50 per $1,000 of value (minimum $40) up to $1,000,000; $1 per $1,000 after that. Source: R-062-93.')
  base.warnings.push('The Northwest Territories published a Land Titles fee schedule PDF on 2 September 2025. This estimate uses Schedule item 1 of R-062-93, the last full official text that could be verified line by line. Confirm the current fee with the NWT Land Titles Office.')
  return finish({
    ...base,
    chargeKind: 'fee',
    chargeLabel: 'Northwest Territories land titles fee',
    taxBeforeRelief: 0,
    relief: 0,
    taxPayable: 0,
    brackets: [],
    reliefRows: [],
    notes: [...base.notes, 'The Northwest Territories has no land transfer tax.'],
    sources: ['nt-reg']
  })
}

function calculateNu (input, base) {
  // Nunavut inherited the NWT tariff. Later amending regulations exist;
  // transfer-fee amounts in the originating schedule are the $1.50 / $1
  // per $1,000 structure. Minimum $40 in R-062-93. Confirm with Nunavut
  // Land Titles — a later consolidation was not readable in full here.
  const fee = nwtStyleFee(base.taxableValue, 40)
  addFee(base, 'Land titles transfer fee', fee, '$1.50 per $1,000 of value (minimum $40) up to $1,000,000; $1 per $1,000 after that, from the originating R-062-93 schedule.')
  base.warnings.push('Nunavut’s current Land Titles Tariff of Fees consolidation could not be read in full. This estimate uses the originating R-062-93 transfer-fee formula. Confirm with the Nunavut Registrar of Land Titles.')
  return finish({
    ...base,
    chargeKind: 'fee',
    chargeLabel: 'Nunavut land titles fee',
    taxBeforeRelief: 0,
    relief: 0,
    taxPayable: 0,
    brackets: [],
    reliefRows: [],
    notes: [...base.notes, 'Nunavut has no land transfer tax.'],
    sources: ['nu-reg', 'nt-reg']
  })
}

const VALUE_MODE = {
  BC: 'fmv',
  ON: 'price',
  MB: 'fmv',
  QC: 'greater',
  NB: 'greater',
  NS: 'price',
  PE: 'greater',
  NL: 'value',
  AB: 'value',
  SK: 'value',
  YT: 'value',
  NT: 'value',
  NU: 'value'
}

export const LTT_WORKED_EXAMPLE = {
  province: 'BC',
  purchasePrice: 750000,
  fairMarketValue: 750000,
  firstTimeBuyer: true,
  newlyBuilt: false,
  inToronto: false,
  inMontreal: false,
  inSpecifiedArea: true,
  isForeignBuyer: false,
  nsRate: NS_DEFAULT_RATE,
  previousDeclaredValue: 0
}

export function calculateLandTransferTax (raw = {}) {
  const province = normalizeCanadaProvince(raw.province, LTT_DEFAULT_PROVINCE)
  const input = {
    province,
    purchasePrice: raw.purchasePrice,
    fairMarketValue: raw.fairMarketValue,
    firstTimeBuyer: Boolean(raw.firstTimeBuyer),
    newlyBuilt: Boolean(raw.newlyBuilt),
    inToronto: Boolean(raw.inToronto),
    inMontreal: Boolean(raw.inMontreal),
    inSpecifiedArea: raw.inSpecifiedArea !== false,
    isForeignBuyer: Boolean(raw.isForeignBuyer),
    nsRate: raw.nsRate,
    previousDeclaredValue: raw.previousDeclaredValue
  }

  const values = taxableFrom(input, VALUE_MODE[province] || 'price')
  const base = emptyResult({
    province,
    provinceName: provinceName(province),
    purchasePrice: values.purchasePrice,
    otherValue: values.otherValue,
    taxableValue: values.taxableValue,
    taxableValueNote: values.taxableValueNote,
    notes: [],
    warnings: [],
    additionalTaxes: [],
    additionalTax: 0,
    fees: [],
    feeTotal: 0,
    reliefRows: [],
    brackets: []
  })

  if (values.taxableValue <= 0 && values.purchasePrice <= 0) {
    base.warnings.push('Enter a purchase price (and fair market value where it differs).')
    return finish(base)
  }

  switch (province) {
    case 'BC': return calculateBc(input, base)
    case 'ON': return calculateOn(input, base)
    case 'MB': return calculateMb(input, base)
    case 'QC': return calculateQc(input, base)
    case 'NB': return calculateNb(input, base)
    case 'NS': return calculateNs(input, base)
    case 'PE': return calculatePe(input, base)
    case 'NL': return calculateNl(input, base)
    case 'AB': return calculateAb(input, base)
    case 'SK': return calculateSk(input, base)
    case 'YT': return calculateYt(input, base)
    case 'NT': return calculateNt(input, base)
    case 'NU': return calculateNu(input, base)
    default: return finish(base)
  }
}

export function sourcesFor (ids) {
  const set = new Set(ids || [])
  return LTT_SOURCES.filter((source) => set.has(source.id))
}
