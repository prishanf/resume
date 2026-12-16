<template>
  <div class="min-h-screen bg-white">
    <section class="relative pt-12 pb-12 overflow-hidden bg-inverse/85">
      <div class="absolute inset-0 bg-grid-pattern opacity-[0.03]"></div>
      <div class="absolute -top-24 -right-24 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
      <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <NuxtLink to="/tools" class="inline-flex items-center text-xs font-bold text-accent uppercase tracking-[0.3em] mb-8 hover:text-primary transition-colors group">
          <ArrowLeftIcon class="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
          Back to Tools
        </NuxtLink>
        <h1 class="text-4xl md:text-6xl font-black text-primary mb-4 tracking-tighter">
          RRSP Tax Refund Calculator (BC, 2026)
        </h1>
        <p class="text-lg text-gray-600 max-w-2xl">
          How large is the 2026 refund if you contribute before {{ result.limits.deadline.label }}, and at what amount extra dollars start saving less? Tax math reuses the 2026 federal and provincial engine from the
          <NuxtLink to="/tools/canadian-tax-calculator" class="font-semibold text-primary hover:underline">Canadian Tax Calculator</NuxtLink>.
          British Columbia is the default; all 13 provinces and territories are available.
        </p>
        <div class="mt-4 flex flex-col sm:flex-row sm:flex-wrap gap-x-6 gap-y-2">
          <NuxtLink to="/posts/rrsp-tax-refund-calculator-bc-2026" class="inline-flex items-center text-sm font-semibold text-primary hover:underline">
            How I use this calculator →
          </NuxtLink>
          <NuxtLink to="/tools/rrsp-vs-tfsa-calculator" class="inline-flex items-center text-sm font-semibold text-primary hover:underline">
            RRSP vs TFSA vs FHSA →
          </NuxtLink>
          <NuxtLink to="/tools/canadian-tax-calculator" class="inline-flex items-center text-sm font-semibold text-primary hover:underline">
            Canadian tax calculator →
          </NuxtLink>
          <NuxtLink to="/tools/capital-gains-tax-calculator" class="inline-flex items-center text-sm font-semibold text-primary hover:underline">
            Capital gains tax →
          </NuxtLink>
        </div>
      </div>
    </section>

    <section class="py-12 border-b border-gray-100">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 class="text-xl font-bold text-primary mb-6">Your scenario</h2>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <div>
            <label for="rrsp-ref-province" class="block text-sm font-medium text-gray-700 mb-2">Province or territory</label>
            <select
              id="rrsp-ref-province"
              v-model="inputs.province"
              class="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-gray-800 focus:ring-2 focus:ring-primary/30 focus:border-primary"
            >
              <option v-for="p in provinces" :key="p.code" :value="p.code">{{ p.name }}</option>
            </select>
            <p class="text-xs text-gray-500 mt-1">Residence on 31 December 2026. Defaults to British Columbia.</p>
          </div>
          <div>
            <label for="rrsp-ref-income" class="block text-sm font-medium text-gray-700 mb-2">2026 employment / other income ($)</label>
            <input
              id="rrsp-ref-income"
              v-model.number="inputs.income"
              type="number"
              min="0"
              step="1000"
              class="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-gray-800 focus:ring-2 focus:ring-primary/30 focus:border-primary tabular-nums"
            />
            <p class="text-xs text-gray-500 mt-1">Modelled as employment income in the same tax engine. Used for the refund, not for room.</p>
          </div>
          <div>
            <label for="rrsp-ref-room" class="block text-sm font-medium text-gray-700 mb-2">RRSP deduction limit / room ($)</label>
            <input
              id="rrsp-ref-room"
              v-model.number="inputs.deductionRoom"
              type="number"
              min="0"
              step="100"
              class="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-gray-800 focus:ring-2 focus:ring-primary/30 focus:border-primary tabular-nums"
            />
            <p class="text-xs text-gray-500 mt-1">
              From your notice of assessment or CRA My Account. 18% of this income would be {{ formatCurrency(result.limits.rrspRoomProxy) }} with no unused room or pension adjustment.
            </p>
          </div>
          <div>
            <label for="rrsp-ref-contribution" class="block text-sm font-medium text-gray-700 mb-2">RRSP contribution ($)</label>
            <input
              id="rrsp-ref-contribution"
              v-model.number="inputs.contribution"
              type="number"
              min="0"
              step="100"
              class="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-gray-800 focus:ring-2 focus:ring-primary/30 focus:border-primary tabular-nums"
            />
            <p class="text-xs text-gray-500 mt-1">Must be in by {{ result.limits.deadline.label }} to deduct on the 2026 return.</p>
          </div>
          <div>
            <label for="rrsp-ref-withheld" class="block text-sm font-medium text-gray-700 mb-2">Income tax already withheld ($)</label>
            <input
              id="rrsp-ref-withheld"
              v-model.number="inputs.taxWithheld"
              type="number"
              min="0"
              step="100"
              class="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-gray-800 focus:ring-2 focus:ring-primary/30 focus:border-primary tabular-nums"
            />
            <p class="text-xs text-gray-500 mt-1">Optional. T4 box 22 (income tax deducted), not CPP or EI. Leave at 0 to skip the cheque estimate.</p>
          </div>
          <div class="sm:col-span-2 lg:col-span-1">
            <label for="rrsp-ref-slider" class="block text-sm font-medium text-gray-700 mb-2">Contribution slider</label>
            <input
              id="rrsp-ref-slider"
              v-model.number="inputs.contribution"
              type="range"
              min="0"
              :max="sliderMax"
              step="100"
              class="w-full accent-primary"
            />
            <p class="text-xs text-gray-500 mt-1 tabular-nums">{{ formatCurrency(inputs.contribution) }} of up to {{ formatCurrency(sliderMax) }}.</p>
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <label class="flex items-start gap-3 rounded-2xl border border-gray-100 bg-white p-5 cursor-pointer hover:border-primary/20 transition-colors">
            <input id="rrsp-ref-reinvest" v-model="inputs.reinvestRefund" type="checkbox" class="mt-1 h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary/30" />
            <span>
              <span class="block text-sm font-semibold text-primary">Reinvest the refund</span>
              <span class="block text-xs text-gray-500 mt-1">Count the refund as invested in a TFSA, or as an extra same-year RRSP contribution (gross-up) if you still have room.</span>
            </span>
          </label>
          <div v-if="inputs.reinvestRefund" class="rounded-2xl border border-gray-100 bg-white p-5">
            <label for="rrsp-ref-into" class="block text-sm font-semibold text-primary mb-2">Reinvest into</label>
            <select
              id="rrsp-ref-into"
              v-model="inputs.reinvestInto"
              class="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-gray-800 focus:ring-2 focus:ring-primary/30 focus:border-primary"
            >
              <option value="tfsa">TFSA (after you receive the refund)</option>
              <option value="rrsp">RRSP (same-year gross-up, before {{ result.limits.deadline.label }})</option>
            </select>
          </div>
        </div>
      </div>
    </section>

    <section class="py-12 bg-gradient-to-br from-inverse/50 via-white to-secondary/20">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="mb-8">
          <h2 class="text-2xl font-bold text-primary">Estimated 2026 refund</h2>
          <p class="text-sm text-gray-600 mt-1">
            Federal + {{ result.provinceName }} income tax saved by deducting {{ formatCurrency(result.deductible) }}. Payroll (CPP and EI) does not change.
          </p>
        </div>

        <div class="bg-gradient-to-r from-primary/10 via-accent/10 to-secondary/30 rounded-2xl p-6 border border-primary/20 mb-8">
          <p class="text-xs font-bold text-accent uppercase tracking-widest mb-2">Refund from this contribution</p>
          <h3 class="text-2xl font-black text-primary mb-2">
            {{ formatCurrency(result.refund) }}
            <span class="text-lg font-bold tabular-nums"> · {{ formatPct(result.effectiveRate) }} of the deductible amount</span>
          </h3>
          <p class="text-sm text-gray-700 max-w-3xl">
            {{ formatCurrency(result.federalRefund) }} federal + {{ formatCurrency(result.provincialRefund) }} provincial.
            After the refund, the contribution costs {{ formatCurrency(result.netCost) }} of after-tax cash.
            <template v-if="bracketCallout">{{ bracketCallout }}</template>
          </p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div class="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
            <p class="text-xs font-bold text-accent uppercase tracking-widest mb-2">Federal + provincial refund</p>
            <p class="text-2xl font-black text-primary tabular-nums">{{ formatCurrency(result.refund) }}</p>
            <p class="text-xs text-gray-500 mt-3">{{ formatCurrency(result.federalRefund) }} CRA + {{ formatCurrency(result.provincialRefund) }} {{ result.provinceName }}.</p>
          </div>
          <div class="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
            <p class="text-xs font-bold text-accent uppercase tracking-widest mb-2">Marginal rate before / after</p>
            <p class="text-2xl font-black text-primary tabular-nums">{{ formatPct(result.savingsRateBefore) }} → {{ formatPct(result.savingsRateAfter) }}</p>
            <p class="text-xs text-gray-500 mt-3">Income-tax saved by the next $100 of RRSP. Statutory bands: {{ formatPct(result.statutoryFederal.rate) }} federal + {{ formatPct(result.statutoryProvincial.rate) }} {{ result.provinceName }}.</p>
          </div>
          <div class="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
            <p class="text-xs font-bold text-accent uppercase tracking-widest mb-2">Effective cost after refund</p>
            <p class="text-2xl font-black text-primary tabular-nums">{{ formatCurrency(result.netCost) }}</p>
            <p class="text-xs text-gray-500 mt-3">{{ formatCurrency(result.contribution) }} contributed minus {{ formatCurrency(result.refund) }} of tax saved.</p>
          </div>
          <div class="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
            <p class="text-xs font-bold text-accent uppercase tracking-widest mb-2">{{ inputs.reinvestRefund ? 'If you reinvest the refund' : 'Refund as cash' }}</p>
            <p class="text-2xl font-black text-primary tabular-nums">{{ formatCurrency(result.reinvest.investedTotal) }}</p>
            <p class="text-xs text-gray-500 mt-3">{{ result.reinvest.note }}</p>
          </div>
        </div>

        <div v-if="result.withheld" class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div class="bg-white rounded-2xl p-6 border border-gray-100">
            <p class="text-xs font-bold text-accent uppercase tracking-widest mb-2">Tax withheld</p>
            <p class="text-2xl font-black text-primary tabular-nums">{{ formatCurrency(result.withheld.taxWithheld) }}</p>
            <p class="text-sm text-gray-600 mt-1">Income tax already remitted. CPP and EI are separate.</p>
          </div>
          <div class="bg-white rounded-2xl p-6 border border-gray-100">
            <p class="text-xs font-bold text-accent uppercase tracking-widest mb-2">Expected CRA balance after RRSP</p>
            <p class="text-2xl font-black text-primary tabular-nums">{{ formatSignedCheque(result.withheld.craRefundAfter) }}</p>
            <p class="text-sm text-gray-600 mt-1">Withheld minus 2026 income tax after this deduction. Positive is a refund cheque; negative is an amount owing.</p>
          </div>
          <div class="bg-white rounded-2xl p-6 border border-gray-100">
            <p class="text-xs font-bold text-accent uppercase tracking-widest mb-2">Extra refund from the RRSP</p>
            <p class="text-2xl font-black text-primary tabular-nums">{{ formatCurrency(result.withheld.extraRefund) }}</p>
            <p class="text-sm text-gray-600 mt-1">How much larger the refund (or smaller the balance owing) is because of this deduction.</p>
          </div>
        </div>

        <div v-if="result.warnings.length" class="rounded-xl border border-amber-200 bg-amber-50 p-4 mb-8">
          <p class="text-sm font-semibold text-amber-900 mb-2">Room and over-contribution notes</p>
          <ul class="list-disc pl-5 space-y-1 text-sm text-amber-900">
            <li v-for="warning in result.warnings" :key="warning">{{ warning }}</li>
          </ul>
        </div>
      </div>
    </section>

    <section class="py-12">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div>
          <h2 class="text-2xl font-bold text-primary mb-2">Refund at several contribution amounts</h2>
          <p class="text-gray-600 mb-6">
            Same income, same province, different contribution. The highlighted row is the amount you typed.
            A “bracket” row is where extra contributions start saving at a lower combined rate.
          </p>
          <div class="overflow-x-auto rounded-xl border border-gray-100 shadow-lg">
            <table class="w-full text-left border-collapse bg-white">
              <thead class="bg-gray-50 border-b-2 border-gray-100">
                <tr>
                  <th class="py-4 px-6 font-bold text-xs uppercase tracking-widest text-primary">Contribution</th>
                  <th class="py-4 px-6 font-bold text-xs uppercase tracking-widest text-primary text-right">Deducted in 2026</th>
                  <th class="py-4 px-6 font-bold text-xs uppercase tracking-widest text-primary text-right">Refund</th>
                  <th class="py-4 px-6 font-bold text-xs uppercase tracking-widest text-primary text-right">Net cost</th>
                  <th class="py-4 px-6 font-bold text-xs uppercase tracking-widest text-primary text-right">Next $1 rate</th>
                </tr>
              </thead>
              <tbody>
                <tr
                  v-for="row in result.table"
                  :key="row.contribution"
                  class="border-b border-gray-50 hover:bg-gray-50/30 transition-colors"
                  :class="row.isUserAmount ? 'bg-primary/5' : (row.isBracketCrossing ? 'bg-amber-50' : '')"
                >
                  <td class="py-4 px-6 text-sm font-medium text-gray-800 tabular-nums">
                    {{ formatCurrency(row.contribution) }}
                    <span v-if="row.isUserAmount" class="ml-2 text-[10px] font-bold uppercase tracking-widest text-accent">Yours</span>
                    <span v-else-if="row.isBracketCrossing" class="ml-2 text-[10px] font-bold uppercase tracking-widest text-amber-800">Bracket</span>
                    <span v-else-if="row.isRoom" class="ml-2 text-[10px] font-bold uppercase tracking-widest text-gray-400">Room</span>
                  </td>
                  <td class="py-4 px-6 text-sm text-gray-600 text-right tabular-nums">{{ formatCurrency(row.deductible) }}</td>
                  <td class="py-4 px-6 text-sm font-bold text-gray-900 text-right tabular-nums">{{ formatCurrency(row.refund) }}</td>
                  <td class="py-4 px-6 text-sm text-gray-600 text-right tabular-nums">{{ formatCurrency(row.netCost) }}</td>
                  <td class="py-4 px-6 text-sm text-gray-600 text-right tabular-nums">{{ formatPct(row.nextDollarRate) }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div class="rounded-2xl border border-gray-100 p-6">
            <h2 class="text-xl font-bold text-primary mb-4">Assumptions</h2>
            <ul class="space-y-3 text-sm text-gray-700">
              <li>
                <strong>Deadline:</strong> contributions from 3 March 2026 to {{ result.limits.deadline.label }} can be deducted on the 2026 return —
                <a class="font-semibold text-primary hover:underline" href="https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/rrsps-related-plans/important-dates-rrsp-rrif-rdsp.html" target="_blank" rel="noopener noreferrer">CRA important dates</a>.
              </li>
              <li>
                <strong>Room:</strong> the 2026 dollar limit is {{ formatCurrency(result.limits.rrspDollarLimit) }}; actual room is the lesser of 18% of prior-year earned income and that limit, plus unused room, minus pension adjustment. The number that matters is on your notice of assessment —
                <a class="font-semibold text-primary hover:underline" href="https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/rrsps-related-plans/contributing-a-rrsp-prpp/contributions-affect-your-rrsp-prpp-deduction-limit.html" target="_blank" rel="noopener noreferrer">how the deduction limit is determined</a>.
              </li>
              <li>
                <strong>Tax:</strong> federal + provincial income tax from the same 2026 engine as the Canadian tax calculator (all 13 provinces and territories). Formula: tax(income) − tax(income − deduction). Not payroll, OAS, GIS, or AMT.
              </li>
              <li>
                <strong>Over-contribution:</strong> unused contributions more than {{ formatCurrency(result.limits.overContributionBuffer) }} above your deduction limit are generally taxed at 1% per month —
                <a class="font-semibold text-primary hover:underline" href="https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/rrsps-related-plans/contributing-a-rrsp-prpp/what-happens-you-over-your-rrsp-prpp-deduction-limit.html" target="_blank" rel="noopener noreferrer">CRA excess contributions</a>.
              </li>
            </ul>
          </div>
          <div class="rounded-2xl border border-amber-200 bg-amber-50 p-6">
            <h2 class="text-xl font-bold text-primary mb-4">Not financial or tax advice</h2>
            <p class="text-sm text-amber-950 leading-relaxed">
              Educational estimates only. This is not financial, tax, or legal advice, and it does not file a return.
              Your RRSP deduction limit and unused contributions live in
              <a class="font-semibold text-primary hover:underline" href="https://www.canada.ca/en/revenue-agency/services/e-services/digital-services-individuals/account-individuals.html" target="_blank" rel="noopener noreferrer">CRA My Account</a>
              and on your notice of assessment — that is the final word on room.
              Confirm anything that matters with the CRA and a qualified professional.
            </p>
          </div>
        </div>
      </div>
    </section>

    <ToolsToolSeoContent seo-key="rrsp-tax-refund-calculator" />
  </div>
</template>

<script setup>
import { ArrowLeftIcon } from '@heroicons/vue/24/outline'
import { getToolSeo } from '~/data/toolSeo'
import { faqPageJsonLd, softwareApplicationJsonLd } from '~/utils/seo'
import { DEFAULT_TAX_YEAR, getCanadaProvincesList } from '~/utils/canadianTax'
import { RRSP_REFUND_EXAMPLE, estimateRrspRefund } from '~/utils/rrspRefund'

const toolSeo = getToolSeo('rrsp-tax-refund-calculator')
const seoConfig = useRuntimeConfig()
const siteUrl = seoConfig.public.siteUrl

usePageSeo({
  title: toolSeo.title,
  description: toolSeo.description,
  jsonLd: [
    softwareApplicationJsonLd({
      siteUrl,
      path: '/tools/rrsp-tax-refund-calculator/',
      name: 'RRSP Tax Refund Calculator (BC, 2026)',
      description: toolSeo.description
    }),
    faqPageJsonLd(toolSeo.faqs)
  ]
})

const provinces = getCanadaProvincesList(DEFAULT_TAX_YEAR)

const inputs = reactive({
  province: RRSP_REFUND_EXAMPLE.province,
  income: RRSP_REFUND_EXAMPLE.income,
  contribution: RRSP_REFUND_EXAMPLE.contribution,
  deductionRoom: RRSP_REFUND_EXAMPLE.deductionRoom,
  taxWithheld: RRSP_REFUND_EXAMPLE.taxWithheld,
  reinvestRefund: RRSP_REFUND_EXAMPLE.reinvestRefund,
  reinvestInto: RRSP_REFUND_EXAMPLE.reinvestInto
})

const result = computed(() => estimateRrspRefund({
  province: inputs.province,
  income: inputs.income,
  contribution: inputs.contribution,
  deductionRoom: inputs.deductionRoom,
  taxWithheld: inputs.taxWithheld,
  reinvestRefund: inputs.reinvestRefund,
  reinvestInto: inputs.reinvestInto
}))

const sliderMax = computed(() => Math.max(
  33810,
  Number(inputs.deductionRoom) || 0,
  Number(inputs.contribution) || 0,
  20000
))

const bracketCallout = computed(() => {
  const crossing = result.value.nearestCrossing
  if (!crossing) {
    return 'You are already in the lowest federal and provincial bands on this income.'
  }
  const amount = formatCurrency(crossing.contributionToCross)
  const from = formatPct(crossing.currentRate)
  const to = formatPct(crossing.lowerRate)
  const where = crossing.jurisdiction === 'federal' ? 'federal' : 'provincial'
  if (crossing.withinRoom) {
    return ` Extra contributions start saving less after about ${amount}, where you leave the ${from} ${where} band for ${to}.`
  }
  return ` Extra contributions keep saving at the current combined rate through your available room. The next ${where} drop (to ${to}) would take about ${amount} of RRSP — above this year’s room.`
})

function formatCurrency (n) {
  if (n == null || Number.isNaN(n)) return '—'
  return new Intl.NumberFormat('en-CA', { style: 'currency', currency: 'CAD', maximumFractionDigits: 0 }).format(n)
}

function formatPct (rate) {
  if (rate == null || Number.isNaN(rate)) return '—'
  return `${(rate * 100).toFixed(1)}%`
}

function formatSignedCheque (n) {
  if (n == null || Number.isNaN(n)) return '—'
  const abs = formatCurrency(Math.abs(n))
  if (Math.abs(n) < 0.5) return abs
  return n > 0 ? `${abs} refund` : `${abs} owing`
}
</script>
