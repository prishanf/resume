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
          Land Transfer Tax Calculator (Canada, 2026)
        </h1>
        <p class="text-lg text-gray-600 max-w-3xl">
          Estimate property transfer tax, land transfer tax, Quebec’s welcome tax, or land-titles registration fees for any province or territory. Defaults are a first-time buyer of a $750,000 Metro Vancouver condo — swap in your own numbers.
        </p>
        <div class="mt-4 flex flex-col sm:flex-row sm:flex-wrap gap-x-6 gap-y-2">
          <NuxtLink to="/posts/land-transfer-tax-calculator-canada-2026" class="inline-flex items-center text-sm font-semibold text-primary hover:underline">
            How I use this calculator →
          </NuxtLink>
          <NuxtLink to="/tools/mortgage-calculator" class="inline-flex items-center text-sm font-semibold text-primary hover:underline">
            Mortgage calculator →
          </NuxtLink>
          <NuxtLink to="/tools/mortgage-renewal-calculator" class="inline-flex items-center text-sm font-semibold text-primary hover:underline">
            Mortgage renewal →
          </NuxtLink>
          <NuxtLink to="/tools/heloc-mortgage-calculator" class="inline-flex items-center text-sm font-semibold text-primary hover:underline">
            HELOC vs mortgage →
          </NuxtLink>
          <NuxtLink to="/tools/rrsp-vs-tfsa-calculator" class="inline-flex items-center text-sm font-semibold text-primary hover:underline">
            RRSP vs TFSA vs FHSA →
          </NuxtLink>
        </div>
      </div>
    </section>

    <section class="py-12 border-b border-gray-100">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 class="text-xl font-bold text-primary mb-6">Your purchase</h2>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <div>
            <label for="ltt-province" class="block text-sm font-medium text-gray-700 mb-2">Province or territory</label>
            <select
              id="ltt-province"
              v-model="inputs.province"
              class="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-gray-800 focus:ring-2 focus:ring-primary/30 focus:border-primary"
            >
              <option v-for="p in provinces" :key="p.code" :value="p.code">{{ p.name }}</option>
            </select>
            <p class="text-xs text-gray-500 mt-1">Where the property is. Defaults to British Columbia.</p>
          </div>
          <div>
            <label for="ltt-price" class="block text-sm font-medium text-gray-700 mb-2">Purchase price ($)</label>
            <input
              id="ltt-price"
              v-model.number="inputs.purchasePrice"
              type="number"
              min="0"
              step="1000"
              class="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-gray-800 focus:ring-2 focus:ring-primary/30 focus:border-primary tabular-nums"
            />
            <p class="text-xs text-gray-500 mt-1">Exclude GST/HST. Ontario uses value of the consideration.</p>
          </div>
          <div>
            <label for="ltt-fmv" class="block text-sm font-medium text-gray-700 mb-2">Fair market / assessed value ($)</label>
            <input
              id="ltt-fmv"
              v-model.number="inputs.fairMarketValue"
              type="number"
              min="0"
              step="1000"
              class="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-gray-800 focus:ring-2 focus:ring-primary/30 focus:border-primary tabular-nums"
            />
            <p class="text-xs text-gray-500 mt-1">{{ fmvHint }}</p>
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <label
            v-if="showsFthb"
            class="flex items-start gap-3 rounded-2xl border border-gray-100 bg-white p-5 cursor-pointer hover:border-primary/20 transition-colors"
          >
            <input id="ltt-fthb" v-model="inputs.firstTimeBuyer" type="checkbox" class="mt-1 h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary/30" />
            <span>
              <span class="block text-sm font-semibold text-primary">First-time home buyer</span>
              <span class="block text-xs text-gray-500 mt-1">{{ fthbHint }}</span>
            </span>
          </label>
          <label
            v-if="inputs.province === 'BC'"
            class="flex items-start gap-3 rounded-2xl border border-gray-100 bg-white p-5 cursor-pointer hover:border-primary/20 transition-colors"
          >
            <input id="ltt-new" v-model="inputs.newlyBuilt" type="checkbox" class="mt-1 h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary/30" />
            <span>
              <span class="block text-sm font-semibold text-primary">Newly built home (B.C.)</span>
              <span class="block text-xs text-gray-500 mt-1">Never occupied as a dwelling. Full exemption to $1,100,000 FMV from 1 April 2024; cannot be stacked with the first-time exemption.</span>
            </span>
          </label>
          <label
            v-if="inputs.province === 'ON'"
            class="flex items-start gap-3 rounded-2xl border border-gray-100 bg-white p-5 cursor-pointer hover:border-primary/20 transition-colors"
          >
            <input id="ltt-toronto" v-model="inputs.inToronto" type="checkbox" class="mt-1 h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary/30" />
            <span>
              <span class="block text-sm font-semibold text-primary">City of Toronto (Municipal Land Transfer Tax)</span>
              <span class="block text-xs text-gray-500 mt-1">MLTT is charged on top of Ontario LTT. First-time rebate up to $4,475. High-value residential rates from 1 April 2026.</span>
            </span>
          </label>
          <label
            v-if="inputs.province === 'QC'"
            class="flex items-start gap-3 rounded-2xl border border-gray-100 bg-white p-5 cursor-pointer hover:border-primary/20 transition-colors"
          >
            <input id="ltt-montreal" v-model="inputs.inMontreal" type="checkbox" class="mt-1 h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary/30" />
            <span>
              <span class="block text-sm font-semibold text-primary">Ville de Montréal (higher welcome-tax brackets)</span>
              <span class="block text-xs text-gray-500 mt-1">Montréal publishes extra brackets above the statutory 1.5% rate. Other cities may also raise rates above $500,000 — this toggle is Montréal only.</span>
            </span>
          </label>
          <label
            v-if="showsForeign"
            class="flex items-start gap-3 rounded-2xl border border-gray-100 bg-white p-5 cursor-pointer hover:border-primary/20 transition-colors"
          >
            <input id="ltt-foreign" v-model="inputs.isForeignBuyer" type="checkbox" class="mt-1 h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary/30" />
            <span>
              <span class="block text-sm font-semibold text-primary">Foreign national, foreign corporation, or taxable trustee</span>
              <span class="block text-xs text-gray-500 mt-1">{{ foreignHint }}</span>
            </span>
          </label>
          <label
            v-if="inputs.province === 'BC' && inputs.isForeignBuyer"
            class="flex items-start gap-3 rounded-2xl border border-gray-100 bg-white p-5 cursor-pointer hover:border-primary/20 transition-colors"
          >
            <input id="ltt-specified" v-model="inputs.inSpecifiedArea" type="checkbox" class="mt-1 h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary/30" />
            <span>
              <span class="block text-sm font-semibold text-primary">Specified B.C. area (additional 20% PTT)</span>
              <span class="block text-xs text-gray-500 mt-1">Capital, Fraser Valley, Metro Vancouver, Central Okanagan, and Nanaimo regional districts. Default on for the Metro Vancouver example.</span>
            </span>
          </label>
        </div>

        <div v-if="inputs.province === 'NS' || inputs.province === 'YT'" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div v-if="inputs.province === 'NS'">
            <label for="ltt-ns-rate" class="block text-sm font-medium text-gray-700 mb-2">Municipal deed transfer tax rate</label>
            <select
              id="ltt-ns-rate"
              v-model.number="inputs.nsRate"
              class="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-gray-800 focus:ring-2 focus:ring-primary/30 focus:border-primary"
            >
              <option v-for="row in nsRates" :key="row.rate" :value="row.rate">{{ row.label }}</option>
            </select>
            <p class="text-xs text-gray-500 mt-1">Set by each municipality. Halifax is 1.5%. Confirm in Service Nova Scotia’s rate PDF.</p>
          </div>
          <div v-if="inputs.province === 'YT'">
            <label for="ltt-yt-prev" class="block text-sm font-medium text-gray-700 mb-2">Previous declared value ($)</label>
            <input
              id="ltt-yt-prev"
              v-model.number="inputs.previousDeclaredValue"
              type="number"
              min="0"
              step="1000"
              class="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-gray-800 focus:ring-2 focus:ring-primary/30 focus:border-primary tabular-nums"
            />
            <p class="text-xs text-gray-500 mt-1">Yukon’s assurance fund is charged on additional declared value since the last transfer. Leave at 0 to charge the fund on the full current value.</p>
          </div>
        </div>
      </div>
    </section>

    <section class="py-12 bg-gradient-to-br from-inverse/50 via-white to-secondary/20">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="mb-8">
          <h2 class="text-2xl font-bold text-primary">Result</h2>
          <p class="text-sm text-gray-600 mt-1">
            {{ result.chargeLabel }} on {{ formatCurrency(result.taxableValue) }}. {{ result.taxableValueNote }}
          </p>
        </div>

        <div class="bg-gradient-to-r from-primary/10 via-accent/10 to-secondary/30 rounded-2xl p-6 border border-primary/20 mb-8">
          <p class="text-xs font-bold text-accent uppercase tracking-widest mb-2">
            {{ result.chargeKind === 'fee' ? 'Registration fees to pay' : 'Tax and fees to pay' }}
          </p>
          <h3 class="text-2xl font-black text-primary mb-2 tabular-nums">
            {{ formatCurrency(result.totalPayable) }}
            <span class="text-lg font-bold text-primary/70"> · {{ formatPct(result.effectiveRate) }} effective</span>
          </h3>
          <p class="text-sm text-gray-700 max-w-3xl">{{ result.cashToCloseNote }}</p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div class="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
            <p class="text-xs font-bold text-accent uppercase tracking-widest mb-2">{{ result.chargeKind === 'fee' ? 'Transfer tax' : 'Tax before relief' }}</p>
            <p class="text-2xl font-black text-primary tabular-nums">{{ formatCurrency(result.taxBeforeRelief) }}</p>
            <p class="text-xs text-gray-500 mt-3">{{ result.chargeKind === 'fee' ? 'This jurisdiction does not levy a transfer tax.' : 'Bracketed tax before exemptions or refunds.' }}</p>
          </div>
          <div class="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
            <p class="text-xs font-bold text-accent uppercase tracking-widest mb-2">Exemptions / refunds</p>
            <p class="text-2xl font-black text-primary tabular-nums">{{ formatCurrency(result.relief) }}</p>
            <p class="text-xs text-gray-500 mt-3">First-time, newly built, or low-value relief actually applied.</p>
          </div>
          <div class="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
            <p class="text-xs font-bold text-accent uppercase tracking-widest mb-2">Net transfer tax</p>
            <p class="text-2xl font-black text-primary tabular-nums">{{ formatCurrency(result.taxPayable) }}</p>
            <p class="text-xs text-gray-500 mt-3">After exemptions. Additional foreign-buyer taxes are listed separately.</p>
          </div>
          <div class="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
            <p class="text-xs font-bold text-accent uppercase tracking-widest mb-2">Registration fees</p>
            <p class="text-2xl font-black text-primary tabular-nums">{{ formatCurrency(result.feeTotal) }}</p>
            <p class="text-xs text-gray-500 mt-3">Land-titles or registry fees included in the total above.</p>
          </div>
        </div>

        <div v-if="result.additionalTaxes.length" class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div
            v-for="row in result.additionalTaxes"
            :key="row.label"
            class="bg-white rounded-2xl p-6 border border-gray-100"
          >
            <p class="text-xs font-bold text-accent uppercase tracking-widest mb-2">{{ row.label }}</p>
            <p class="text-2xl font-black text-primary tabular-nums">{{ formatCurrency(row.amount) }}</p>
            <p class="text-sm text-gray-600 mt-1">{{ row.note }}</p>
          </div>
        </div>

        <div v-if="result.warnings.length" class="rounded-xl border border-amber-200 bg-amber-50 p-4 mb-8">
          <p class="text-sm font-semibold text-amber-900 mb-2">Confirm before you rely on this</p>
          <ul class="list-disc pl-5 space-y-1 text-sm text-amber-900">
            <li v-for="warning in result.warnings" :key="warning">{{ warning }}</li>
          </ul>
        </div>
      </div>
    </section>

    <section class="py-12">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div v-if="result.brackets.length">
          <h2 class="text-2xl font-bold text-primary mb-2">Bracket by bracket</h2>
          <p class="text-gray-600 mb-6">How the tax is built. On a phone this table stacks into cards.</p>
          <div class="bracket-table-wrap rounded-xl border border-gray-100 shadow-lg">
            <table class="bracket-table w-full text-left border-collapse bg-white">
              <thead class="bg-gray-50 border-b-2 border-gray-100">
                <tr>
                  <th class="py-4 px-4 font-bold text-xs uppercase tracking-widest text-primary">Slice</th>
                  <th class="py-4 px-4 font-bold text-xs uppercase tracking-widest text-primary text-right">Rate</th>
                  <th class="py-4 px-4 font-bold text-xs uppercase tracking-widest text-primary text-right">Amount in slice</th>
                  <th class="py-4 px-4 font-bold text-xs uppercase tracking-widest text-primary text-right">Tax</th>
                </tr>
              </thead>
              <tbody>
                <tr
                  v-for="(row, index) in result.brackets"
                  :key="index"
                  class="border-b border-gray-50 hover:bg-gray-50/30 transition-colors"
                >
                  <td class="py-4 px-4 text-sm font-medium text-gray-800" :data-label="'Slice'">{{ bracketLabel(row) }}</td>
                  <td class="py-4 px-4 text-sm text-gray-600 text-right tabular-nums" :data-label="'Rate'">{{ formatPct(row.rate) }}</td>
                  <td class="py-4 px-4 text-sm text-gray-600 text-right tabular-nums" :data-label="'Amount in slice'">{{ formatCurrency(row.amount) }}</td>
                  <td class="py-4 px-4 text-sm text-gray-900 text-right tabular-nums font-semibold" :data-label="'Tax'">{{ formatCurrency(row.tax) }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div v-if="result.reliefRows.length || result.fees.length">
          <h2 class="text-2xl font-bold text-primary mb-2">Relief and fees</h2>
          <p class="text-gray-600 mb-6">Exemptions actually applied, plus any land-titles or registry fee.</p>
          <div class="bracket-table-wrap rounded-xl border border-gray-100 shadow-lg">
            <table class="bracket-table w-full text-left border-collapse bg-white">
              <thead class="bg-gray-50 border-b-2 border-gray-100">
                <tr>
                  <th class="py-4 px-4 font-bold text-xs uppercase tracking-widest text-primary">Item</th>
                  <th class="py-4 px-4 font-bold text-xs uppercase tracking-widest text-primary text-right">Amount</th>
                  <th class="py-4 px-4 font-bold text-xs uppercase tracking-widest text-primary">Note</th>
                </tr>
              </thead>
              <tbody>
                <tr
                  v-for="row in result.reliefRows"
                  :key="'r-' + row.label"
                  class="border-b border-gray-50 hover:bg-gray-50/30 transition-colors"
                >
                  <td class="py-4 px-4 text-sm font-medium text-gray-800" :data-label="'Item'">{{ row.label }}</td>
                  <td class="py-4 px-4 text-sm text-emerald-800 text-right tabular-nums font-semibold" :data-label="'Amount'">−{{ formatCurrency(row.amount) }}</td>
                  <td class="py-4 px-4 text-sm text-gray-600" :data-label="'Note'">{{ row.note }}</td>
                </tr>
                <tr
                  v-for="row in result.fees"
                  :key="'f-' + row.label"
                  class="border-b border-gray-50 hover:bg-gray-50/30 transition-colors"
                >
                  <td class="py-4 px-4 text-sm font-medium text-gray-800" :data-label="'Item'">{{ row.label }}</td>
                  <td class="py-4 px-4 text-sm text-gray-900 text-right tabular-nums font-semibold" :data-label="'Amount'">{{ formatCurrency(row.amount) }}</td>
                  <td class="py-4 px-4 text-sm text-gray-600" :data-label="'Note'">{{ row.note }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div v-if="result.notes.length" class="rounded-2xl border border-gray-100 p-6">
          <h2 class="text-xl font-bold text-primary mb-4">Notes for this province</h2>
          <ul class="list-disc pl-5 space-y-2 text-sm text-gray-700">
            <li v-for="note in result.notes" :key="note">{{ note }}</li>
          </ul>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div class="rounded-2xl border border-gray-100 p-6">
            <h2 class="text-xl font-bold text-primary mb-4">Assumptions</h2>
            <ul class="space-y-3 text-sm text-gray-700">
              <li>Residential property with one or two single-family residences (including a typical condo). Commercial, multi-residential, and farm-class rules are out of scope.</li>
              <li>B.C. uses fair market value. Ontario uses value of the consideration (purchase price, excluding HST). Quebec, New Brunswick, and P.E.I. use the greater of price and assessed / market value.</li>
              <li>Nova Scotia rates vary by municipality. The default is Halifax Regional Municipality at 1.5% from the July 2026 Service Nova Scotia PDF. Pick another listed rate if that is your municipality.</li>
              <li>
                NWT and Nunavut figures use the originating
                <a class="font-semibold text-primary hover:underline" href="https://gazette.opennwt.ca/regulations/R-062-93/" target="_blank" rel="noopener noreferrer">R-062-93</a>
                transfer-fee formula. Later office schedules exist; confirm with the Registrar. Anything I could not read line-by-line from an official source is called out in the yellow box, not guessed.
              </li>
              <li>No legal fees, title insurance, property-tax adjustments, or CMHC. Toronto’s MLTT administration fee is not included.</li>
            </ul>
            <p class="text-xs font-bold text-accent uppercase tracking-widest mt-6 mb-3">Official sources</p>
            <ul class="space-y-2 text-sm">
              <li v-for="source in pageSources" :key="source.id">
                <a class="font-semibold text-primary hover:underline" :href="source.url" target="_blank" rel="noopener noreferrer">{{ source.label }}</a>
              </li>
            </ul>
          </div>
          <div class="rounded-2xl border border-amber-200 bg-amber-50 p-6">
            <h2 class="text-xl font-bold text-primary mb-4">Not financial, legal or tax advice</h2>
            <p class="text-sm text-amber-950 leading-relaxed">
              Educational estimates only. This is not financial, legal or tax advice, and it is not a quote from a lawyer, notary, or land-titles office.
              Eligibility for first-time and newly built exemptions depends on citizenship, residency, occupancy, property size, and who else is on title.
              Confirm anything that matters with your lawyer or notary before you close. First-time buyers should also look at the RRSP Home Buyers’ Plan and the FHSA on the
              <NuxtLink to="/tools/rrsp-vs-tfsa-calculator" class="font-semibold text-primary hover:underline">RRSP vs TFSA vs FHSA calculator</NuxtLink>.
            </p>
          </div>
        </div>
      </div>
    </section>

    <ToolsToolSeoContent seo-key="land-transfer-tax-calculator" />
  </div>
</template>

<script setup>
import { ArrowLeftIcon } from '@heroicons/vue/24/outline'
import { getToolSeo } from '~/data/toolSeo'
import { faqPageJsonLd, softwareApplicationJsonLd } from '~/utils/seo'
import { canonicalUrl } from '~/utils/canonical'
import {
  LTT_WORKED_EXAMPLE,
  NS_DEED_RATES,
  PROVINCE_OPTIONS,
  calculateLandTransferTax,
  sourcesFor
} from '~/utils/landTransferTax'

const toolSeo = getToolSeo('land-transfer-tax-calculator')
const seoConfig = useRuntimeConfig()
const siteUrl = seoConfig.public.siteUrl
const origin = String(siteUrl || 'https://prishanfernando.com').replace(/\/+$/, '')

usePageSeo({
  title: toolSeo.title,
  description: toolSeo.description,
  jsonLd: [
    softwareApplicationJsonLd({
      siteUrl,
      path: '/tools/land-transfer-tax-calculator/',
      name: 'Land Transfer Tax Calculator (Canada, 2026)',
      description: toolSeo.description
    }),
    faqPageJsonLd(toolSeo.faqs),
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: canonicalUrl(siteUrl, '/') },
        { '@type': 'ListItem', position: 2, name: 'Tools', item: canonicalUrl(siteUrl, '/tools/') },
        { '@type': 'ListItem', position: 3, name: 'Land Transfer Tax Calculator', item: `${origin}/tools/land-transfer-tax-calculator/` }
      ]
    }
  ]
})

const provinces = PROVINCE_OPTIONS
const nsRates = NS_DEED_RATES

const inputs = reactive({
  province: LTT_WORKED_EXAMPLE.province,
  purchasePrice: LTT_WORKED_EXAMPLE.purchasePrice,
  fairMarketValue: LTT_WORKED_EXAMPLE.fairMarketValue,
  firstTimeBuyer: LTT_WORKED_EXAMPLE.firstTimeBuyer,
  newlyBuilt: LTT_WORKED_EXAMPLE.newlyBuilt,
  inToronto: LTT_WORKED_EXAMPLE.inToronto,
  inMontreal: LTT_WORKED_EXAMPLE.inMontreal,
  inSpecifiedArea: LTT_WORKED_EXAMPLE.inSpecifiedArea,
  isForeignBuyer: LTT_WORKED_EXAMPLE.isForeignBuyer,
  nsRate: LTT_WORKED_EXAMPLE.nsRate,
  previousDeclaredValue: LTT_WORKED_EXAMPLE.previousDeclaredValue
})

const result = computed(() => calculateLandTransferTax({
  province: inputs.province,
  purchasePrice: inputs.purchasePrice,
  fairMarketValue: inputs.fairMarketValue,
  firstTimeBuyer: inputs.firstTimeBuyer,
  newlyBuilt: inputs.newlyBuilt,
  inToronto: inputs.inToronto,
  inMontreal: inputs.inMontreal,
  inSpecifiedArea: inputs.inSpecifiedArea,
  isForeignBuyer: inputs.isForeignBuyer,
  nsRate: inputs.nsRate,
  previousDeclaredValue: inputs.previousDeclaredValue
}))

const pageSources = computed(() => sourcesFor(result.value.sources))
const showsFthb = computed(() => ['BC', 'ON', 'PE'].includes(inputs.province))
const showsForeign = computed(() => ['BC', 'ON'].includes(inputs.province))

const fmvHint = computed(() => {
  if (inputs.province === 'BC') return 'B.C. Property Transfer Tax is calculated on fair market value.'
  if (inputs.province === 'ON') return 'Optional. Ontario LTT is on value of the consideration (the price), except in a few deemed-FMV cases.'
  if (inputs.province === 'QC') return 'The tax base is the highest of price and market value. The tool uses the greater of the two boxes.'
  if (inputs.province === 'NB' || inputs.province === 'PE') return 'Tax is 1% of the greater of consideration and assessed value.'
  if (inputs.province === 'MB') return 'Manitoba LTT is calculated on fair market value on the registration date.'
  return 'Used as the declared or land value for the registration-fee formula. Leave equal to the price if you do not have another figure.'
})

const fthbHint = computed(() => {
  if (inputs.province === 'BC') return 'Exempts PTT on the first $500,000; $8,000 cap to $835,000; phases out to $860,000 (April 1, 2024+).'
  if (inputs.province === 'ON') return 'Ontario refund up to $4,000. Toronto adds an MLTT rebate up to $4,475 if that box is on.'
  if (inputs.province === 'PE') return 'Full waiver of the 1% tax if every purchaser qualifies. No purchase-price cap in the Act.'
  return ''
})

const foreignHint = computed(() => {
  if (inputs.province === 'BC') return 'Additional 20% PTT on the residential fair market value in specified regional districts.'
  if (inputs.province === 'ON') return 'Ontario NRST is 25% of the consideration. Toronto also charges a 10% municipal NRST from 1 January 2025.'
  return ''
})

function bracketLabel (row) {
  if (row.label) return row.label
  const from = formatCurrency(row.from)
  if (row.to == null) return `${from} and over`
  return `${from} to ${formatCurrency(row.to)}`
}

function formatCurrency (n) {
  if (n == null || Number.isNaN(n)) return '—'
  return new Intl.NumberFormat('en-CA', { style: 'currency', currency: 'CAD', minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(n)
}

function formatPct (rate) {
  if (rate == null || Number.isNaN(rate)) return '—'
  return `${(rate * 100).toFixed(2)}%`
}
</script>

<style scoped>
@media (max-width: 767px) {
  .bracket-table-wrap {
    overflow: visible;
    border: 0;
    box-shadow: none;
  }

  .bracket-table thead {
    display: none;
  }

  .bracket-table tbody tr {
    display: block;
    margin-bottom: 1rem;
    padding: 1rem;
    background: #fff;
    box-shadow: 0 1px 2px rgb(0 0 0 / 0.04);
    border: 1px solid #f3f4f6;
    border-radius: 1rem;
  }

  .bracket-table tbody td {
    display: block;
    width: 100%;
    box-sizing: border-box;
    text-align: left !important;
    padding: 0.5rem 0;
    border: 0;
  }

  .bracket-table tbody td:first-child {
    font-weight: 700;
    color: #1f3b2e;
    font-size: 1rem;
    padding-bottom: 0.5rem;
    margin-bottom: 0.5rem;
    border-bottom: 1px solid #f3f4f6;
  }

  .bracket-table tbody td[data-label]::before {
    content: attr(data-label) ': ';
    font-weight: 600;
    color: #374151;
  }

  .bracket-table tbody td:first-child[data-label]::before {
    content: attr(data-label) ' ';
    font-weight: 700;
    color: inherit;
  }
}
</style>
