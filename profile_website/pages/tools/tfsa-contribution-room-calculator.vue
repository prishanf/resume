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
          TFSA Contribution Room Calculator (Canada, 2027)
        </h1>
        <p class="text-lg text-gray-600 max-w-3xl">
          Estimate 2027 Tax-Free Savings Account room from the year you turned 18, residency, and the contributions and withdrawals you actually made. The 2027 dollar limit is $7,500. CRA My Account is still the source of truth.
        </p>
        <p class="text-sm text-gray-500 mt-3">Last updated {{ lastUpdatedLabel }}</p>
        <div class="mt-4 flex flex-col sm:flex-row sm:flex-wrap gap-x-6 gap-y-2">
          <NuxtLink to="/posts/tfsa-contribution-room-calculator-canada-2027" class="inline-flex items-center text-sm font-semibold text-primary hover:underline">
            How I use this calculator →
          </NuxtLink>
          <NuxtLink to="/tools/rrsp-vs-tfsa-calculator" class="inline-flex items-center text-sm font-semibold text-primary hover:underline">
            RRSP vs TFSA vs FHSA →
          </NuxtLink>
          <NuxtLink to="/tools/canadian-tax-calculator" class="inline-flex items-center text-sm font-semibold text-primary hover:underline">
            Canadian tax calculator →
          </NuxtLink>
          <NuxtLink to="/tools/capital-gains-tax-calculator" class="inline-flex items-center text-sm font-semibold text-primary hover:underline">
            Capital gains calculator →
          </NuxtLink>
        </div>
      </div>
    </section>

    <section class="py-12 border-b border-gray-100">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 class="text-xl font-bold text-primary mb-6">Who you are</h2>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <div>
            <label for="tfsa-birth" class="block text-sm font-medium text-gray-700 mb-2">Birth year</label>
            <input
              id="tfsa-birth"
              v-model.number="inputs.birthYear"
              type="number"
              min="1920"
              :max="TFSA_CURRENT_YEAR - 17"
              class="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-gray-800 focus:ring-2 focus:ring-primary/30 focus:border-primary tabular-nums"
              @change="syncYearTurned18"
            />
            <p class="text-xs text-gray-500 mt-1">Room starts the calendar year you turn 18, and not before 2009.</p>
          </div>
          <div>
            <label for="tfsa-age18" class="block text-sm font-medium text-gray-700 mb-2">Year you turned 18</label>
            <input
              id="tfsa-age18"
              v-model.number="inputs.yearTurned18"
              type="number"
              min="2009"
              :max="TFSA_CURRENT_YEAR + 1"
              class="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-gray-800 focus:ring-2 focus:ring-primary/30 focus:border-primary tabular-nums"
            />
            <p class="text-xs text-gray-500 mt-1">Override this if you would rather type the year than a birth year.</p>
          </div>
          <div>
            <label for="tfsa-resident-year" class="block text-sm font-medium text-gray-700 mb-2">Year you became a Canadian resident</label>
            <input
              id="tfsa-resident-year"
              v-model.number="inputs.residentSinceYear"
              type="number"
              min="1950"
              :max="TFSA_CURRENT_YEAR"
              :disabled="inputs.alwaysResident"
              class="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-gray-800 focus:ring-2 focus:ring-primary/30 focus:border-primary tabular-nums disabled:bg-gray-50 disabled:text-gray-400"
            />
            <p class="text-xs text-gray-500 mt-1">Part-year residents still get that year’s dollar limit. Leave this off if you have always been resident.</p>
          </div>
        </div>

        <label class="flex items-start gap-3 rounded-2xl border border-gray-100 bg-white p-5 cursor-pointer hover:border-primary/20 transition-colors mb-6 max-w-3xl">
          <input id="tfsa-always" v-model="inputs.alwaysResident" type="checkbox" class="mt-1 h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary/30" />
          <span>
            <span class="block text-sm font-semibold text-primary">Always a Canadian resident (for tax)</span>
            <span class="block text-xs text-gray-500 mt-1">Default on. Uncheck if you became a resident later, then set the year above.</span>
          </span>
        </label>

        <div class="mb-8">
          <p class="text-sm font-medium text-gray-700 mb-2">Full calendar years as a non-resident (optional)</p>
          <p class="text-xs text-gray-500 mb-3">No new annual dollar limit is added for a year you were a non-resident the entire year. The year you arrived still counts.</p>
          <div class="flex flex-wrap gap-2">
            <label
              v-for="year in eligibleYearList"
              :key="'nr-' + year"
              class="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-sm text-gray-700 cursor-pointer hover:border-primary/30"
            >
              <input
                :id="'tfsa-nr-' + year"
                type="checkbox"
                class="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary/30"
                :checked="inputs.nonResidentYears.includes(year)"
                @change="toggleNonResident(year, $event.target.checked)"
              />
              {{ year }}
            </label>
          </div>
        </div>

        <div class="flex flex-wrap items-center gap-3 mb-6">
          <h2 class="text-xl font-bold text-primary mr-2">Contributions and withdrawals</h2>
          <button
            v-for="mode in modes"
            :key="mode.id"
            type="button"
            :class="[
              'px-4 py-2.5 rounded-lg font-medium transition-colors',
              inputs.mode === mode.id
                ? 'bg-primary text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            ]"
            @click="inputs.mode = mode.id"
          >
            {{ mode.label }}
          </button>
        </div>

        <div v-if="inputs.mode === 'simple'" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div>
            <label for="tfsa-total-contrib" class="block text-sm font-medium text-gray-700 mb-2">Total contributed to date ($)</label>
            <input
              id="tfsa-total-contrib"
              v-model.number="inputs.totalContributedToDate"
              type="number"
              min="0"
              step="500"
              class="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-gray-800 focus:ring-2 focus:ring-primary/30 focus:border-primary tabular-nums"
            />
            <p class="text-xs text-gray-500 mt-1">All TFSAs, including 2027. Do not include qualifying transfers.</p>
          </div>
          <div>
            <label for="tfsa-contrib-2027" class="block text-sm font-medium text-gray-700 mb-2">Contributed so far in 2027 ($)</label>
            <input
              id="tfsa-contrib-2027"
              v-model.number="inputs.contributionsThisYear"
              type="number"
              min="0"
              step="500"
              class="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-gray-800 focus:ring-2 focus:ring-primary/30 focus:border-primary tabular-nums"
            />
            <p class="text-xs text-gray-500 mt-1">This amount should also be inside the lifetime total.</p>
          </div>
          <div>
            <label for="tfsa-wd-before" class="block text-sm font-medium text-gray-700 mb-2">Withdrawn before 2027 ($)</label>
            <input
              id="tfsa-wd-before"
              v-model.number="inputs.withdrawalsBeforeThisYear"
              type="number"
              min="0"
              step="500"
              class="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-gray-800 focus:ring-2 focus:ring-primary/30 focus:border-primary tabular-nums"
            />
            <p class="text-xs text-gray-500 mt-1">Already added back on 1 January of the following year. Skip qualifying transfers.</p>
          </div>
          <div>
            <label for="tfsa-wd-2027" class="block text-sm font-medium text-gray-700 mb-2">Withdrawn in 2027 ($)</label>
            <input
              id="tfsa-wd-2027"
              v-model.number="inputs.withdrawalsThisYear"
              type="number"
              min="0"
              step="500"
              class="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-gray-800 focus:ring-2 focus:ring-primary/30 focus:border-primary tabular-nums"
            />
            <p class="text-xs text-gray-500 mt-1">Comes back as room on 1 January 2028, not today.</p>
          </div>
        </div>

        <div v-else>
          <div class="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-4">
            <p class="text-sm text-gray-600">One row per calendar year. Qualifying transfers are not contributions or withdrawals — leave them out.</p>
            <button
              type="button"
              class="inline-flex items-center justify-center rounded-lg border border-primary/20 bg-white px-4 py-2 text-sm font-semibold text-primary hover:bg-primary/5"
              @click="fillMaxEligible"
            >
              Fill each year with that year’s limit
            </button>
          </div>
          <div class="year-table-wrap rounded-xl border border-gray-100 shadow-lg">
            <table class="year-table w-full text-left border-collapse bg-white">
              <thead class="bg-gray-50 border-b-2 border-gray-100">
                <tr>
                  <th class="py-3 px-4 font-bold text-xs uppercase tracking-widest text-primary">Year</th>
                  <th class="py-3 px-4 font-bold text-xs uppercase tracking-widest text-primary text-right">Limit</th>
                  <th class="py-3 px-4 font-bold text-xs uppercase tracking-widest text-primary text-right">Contributed</th>
                  <th class="py-3 px-4 font-bold text-xs uppercase tracking-widest text-primary text-right">Withdrawn</th>
                  <th class="py-3 px-4 font-bold text-xs uppercase tracking-widest text-primary text-right">Room at start</th>
                  <th class="py-3 px-4 font-bold text-xs uppercase tracking-widest text-primary text-right">Unused at end</th>
                </tr>
              </thead>
              <tbody>
                <tr
                  v-for="row in result.schedule"
                  :key="row.year"
                  class="border-b border-gray-50 hover:bg-gray-50/30 transition-colors"
                >
                  <td class="py-3 px-4 text-sm font-medium text-gray-800" :data-label="'Year'">
                    {{ row.year }}
                    <span v-if="row.nonResident" class="block text-xs text-amber-800 font-normal">Non-resident year</span>
                  </td>
                  <td class="py-3 px-4 text-sm text-gray-600 text-right tabular-nums" :data-label="'Limit'">{{ formatCurrency(row.limit) }}</td>
                  <td class="py-3 px-4 text-sm text-right" :data-label="'Contributed'">
                    <input
                      :id="'tfsa-y-c-' + row.year"
                      v-model.number="yearlyByYear[row.year].contribution"
                      type="number"
                      min="0"
                      step="100"
                      class="w-full max-w-[9rem] ml-auto rounded-lg border border-gray-200 px-3 py-1.5 text-gray-800 text-right tabular-nums focus:ring-2 focus:ring-primary/30 focus:border-primary"
                    />
                  </td>
                  <td class="py-3 px-4 text-sm text-right" :data-label="'Withdrawn'">
                    <input
                      :id="'tfsa-y-w-' + row.year"
                      v-model.number="yearlyByYear[row.year].withdrawal"
                      type="number"
                      min="0"
                      step="100"
                      class="w-full max-w-[9rem] ml-auto rounded-lg border border-gray-200 px-3 py-1.5 text-gray-800 text-right tabular-nums focus:ring-2 focus:ring-primary/30 focus:border-primary"
                    />
                  </td>
                  <td class="py-3 px-4 text-sm text-gray-600 text-right tabular-nums" :data-label="'Room at start'">{{ formatCurrency(row.roomAtStart) }}</td>
                  <td
                    class="py-3 px-4 text-sm text-right tabular-nums font-semibold"
                    :class="row.available < 0 ? 'text-rose-700' : 'text-gray-900'"
                    :data-label="'Unused at end'"
                  >
                    {{ formatSigned(row.available) }}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>

    <section class="py-12 bg-gradient-to-br from-inverse/50 via-white to-secondary/20">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="mb-8">
          <h2 class="text-2xl font-bold text-primary">2027 contribution room</h2>
          <p class="text-sm text-gray-600 mt-1">
            Eligible from {{ result.firstYear }} (year you turned 18: {{ result.yearTurned18 }}).
            2027 dollar limit {{ formatCurrency(result.limitThisYear) }}.
          </p>
        </div>

        <div
          class="rounded-2xl p-6 border mb-8"
          :class="result.overContributed
            ? 'bg-rose-50 border-rose-200'
            : 'bg-gradient-to-r from-primary/10 via-accent/10 to-secondary/30 border-primary/20'"
        >
          <p class="text-xs font-bold uppercase tracking-widest mb-2" :class="result.overContributed ? 'text-rose-800' : 'text-accent'">
            {{ result.overContributed ? 'Over-contribution' : 'Room available today' }}
          </p>
          <h3 class="text-2xl font-black mb-2 tabular-nums" :class="result.overContributed ? 'text-rose-800' : 'text-primary'">
            {{ result.overContributed ? formatCurrency(result.excessAmount) + ' excess' : formatCurrency(Math.max(0, result.availableToday)) }}
          </h3>
          <p class="text-sm max-w-3xl" :class="result.overContributed ? 'text-rose-950' : 'text-gray-700'">
            <template v-if="result.overContributed">
              Highest excess this year {{ formatCurrency(result.highestExcessThisYear) }}.
              Estimated 1% tax if that highest excess sits for {{ result.excessMonths }} month{{ result.excessMonths === 1 ? '' : 's' }}:
              <span class="font-semibold tabular-nums">{{ formatCurrency(result.estimatedExcessTax, 2) }}</span>.
              Withdraw the excess as soon as you can. File a TFSA Return if you owe the tax.
            </template>
            <template v-else>
              Lifetime room granted {{ formatCurrency(result.cumulativeRoom) }}
              minus contributions, plus withdrawals from years before 2027.
              {{ formatCurrency(result.addBackNextYear) }} of this year’s withdrawals comes back on 1 January 2028.
            </template>
          </p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div class="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
            <p class="text-xs font-bold text-accent uppercase tracking-widest mb-2">Cumulative room</p>
            <p class="text-2xl font-black text-primary tabular-nums">{{ formatCurrency(result.cumulativeRoom) }}</p>
            <p class="text-xs text-gray-500 mt-3">Sum of eligible annual dollar limits from {{ result.firstYear }} through 2027. Someone 18+ and resident since 2009 has {{ formatCurrency(result.fullRoomIfEligibleSince2009) }}.</p>
          </div>
          <div class="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
            <p class="text-xs font-bold text-accent uppercase tracking-widest mb-2">2027 room today</p>
            <p class="text-2xl font-black text-primary tabular-nums">{{ formatCurrency(Math.max(0, result.availableToday)) }}</p>
            <p class="text-xs text-gray-500 mt-3">After 2027 contributions already made. This year’s withdrawals do not increase this number.</p>
          </div>
          <div class="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
            <p class="text-xs font-bold text-accent uppercase tracking-widest mb-2">Added back 1 Jan 2028</p>
            <p class="text-2xl font-black text-primary tabular-nums">{{ formatCurrency(result.addBackNextYear) }}</p>
            <p class="text-xs text-gray-500 mt-3">From 2027 withdrawals that were not used to reduce an excess. Plus the 2028 dollar limit, once CRA publishes it.</p>
          </div>
          <div class="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
            <p class="text-xs font-bold text-accent uppercase tracking-widest mb-2">1% excess tax (est.)</p>
            <p class="text-2xl font-black tabular-nums" :class="result.overContributed ? 'text-rose-700' : 'text-primary'">{{ formatCurrency(result.estimatedExcessTax, 2) }}</p>
            <p class="text-xs text-gray-500 mt-3">{{ formatCurrency(result.highestExcessThisYear) }} × 1% × {{ result.excessMonths }} month{{ result.excessMonths === 1 ? '' : 's' }}. Change the month count if the excess started earlier.</p>
          </div>
        </div>

        <div v-if="result.overContributed || result.highestExcessThisYear > 0" class="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
          <div>
            <label for="tfsa-months" class="block text-sm font-medium text-gray-700 mb-2">Months the highest excess is in the account</label>
            <input
              id="tfsa-months"
              v-model.number="inputs.excessMonths"
              type="number"
              min="0"
              max="12"
              class="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-gray-800 focus:ring-2 focus:ring-primary/30 focus:border-primary tabular-nums"
            />
            <p class="text-xs text-gray-500 mt-1">CRA charges 1% for a month even if you contribute and withdraw the excess later that same month.</p>
          </div>
        </div>

        <div v-if="result.warnings.length" class="rounded-xl border border-amber-200 bg-amber-50 p-4 mb-8">
          <p class="text-sm font-semibold text-amber-900 mb-2">Rules to watch</p>
          <ul class="list-disc pl-5 space-y-1 text-sm text-amber-900">
            <li v-for="warning in result.warnings" :key="warning">{{ warning }}</li>
          </ul>
        </div>
      </div>
    </section>

    <section class="py-12">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div>
          <h2 class="text-2xl font-bold text-primary mb-2">Annual TFSA dollar limits (2009–2027)</h2>
          <p class="text-gray-600 mb-6">Official CRA figures. 2027 is $7,500 on the MP / RRSP / TFSA limits table. On a phone this table stacks into cards.</p>
          <div class="year-table-wrap rounded-xl border border-gray-100 shadow-lg">
            <table class="year-table w-full text-left border-collapse bg-white">
              <thead class="bg-gray-50 border-b-2 border-gray-100">
                <tr>
                  <th class="py-4 px-6 font-bold text-xs uppercase tracking-widest text-primary">Year</th>
                  <th class="py-4 px-6 font-bold text-xs uppercase tracking-widest text-primary text-right">Dollar limit</th>
                  <th class="py-4 px-6 font-bold text-xs uppercase tracking-widest text-primary">In your room?</th>
                </tr>
              </thead>
              <tbody>
                <tr
                  v-for="row in result.limits"
                  :key="'lim-' + row.year"
                  class="border-b border-gray-50 hover:bg-gray-50/30 transition-colors"
                >
                  <td class="py-3 px-6 text-sm font-medium text-gray-800" :data-label="'Year'">{{ row.year }}</td>
                  <td class="py-3 px-6 text-sm text-gray-900 text-right tabular-nums" :data-label="'Dollar limit'">{{ formatCurrency(row.limit) }}</td>
                  <td class="py-3 px-6 text-sm text-gray-600" :data-label="'In your room?'">
                    {{ row.year < result.firstYear ? 'No — before you turned 18 / became resident' : (result.nonResidentYears.includes(row.year) ? 'No — non-resident all year' : 'Yes') }}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div class="rounded-2xl border border-gray-100 p-6">
            <h2 class="text-xl font-bold text-primary mb-4">Assumptions</h2>
            <ul class="space-y-3 text-sm text-gray-700">
              <li>Room starts the calendar year you turn 18 and are a resident of Canada with a valid SIN, and not before 2009. Turning 18 on 31 December still grants that year’s full dollar limit.</li>
              <li>No new annual dollar limit for a year you are a non-resident the entire year. A part-year resident still gets that year’s limit.</li>
              <li>Contributions reduce room immediately. Withdrawals are added back on 1 January of the next calendar year. A qualifying transfer between TFSAs is neither a contribution nor a withdrawal — do not enter it.</li>
              <li>Unused room carries forward indefinitely. Investment gains and losses do not change room.</li>
              <li>Over-contribution tax is 1% of the highest excess TFSA amount in each month it remains, including the month you remove it. The month count is an estimate; intra-month timing is not modelled beyond that.</li>
              <li>Simple totals mode treats withdrawals from years before 2027 as already added back. If a prior-year withdrawal only reduced an excess (a qualifying portion), use year-by-year mode so that piece is not added back.</li>
            </ul>
            <p class="text-xs font-bold text-accent uppercase tracking-widest mt-6 mb-3">Official sources</p>
            <ul class="space-y-2 text-sm">
              <li v-for="source in result.sources" :key="source.id">
                <a class="font-semibold text-primary hover:underline" :href="source.url" target="_blank" rel="noopener noreferrer">{{ source.label }}</a>
              </li>
            </ul>
          </div>
          <div class="rounded-2xl border border-amber-200 bg-amber-50 p-6">
            <h2 class="text-xl font-bold text-primary mb-4">Not financial or tax advice</h2>
            <p class="text-sm text-amber-950 leading-relaxed mb-4">
              Educational estimates only. This is not financial, tax, or legal advice, and it does not look up your CRA file.
              Issuer reports, successor-holder amounts, exempt contributions, and specified distributions can move the real number.
              Confirm anything that matters in
              <a class="font-semibold text-primary hover:underline" href="https://www.canada.ca/en/revenue-agency/services/e-services/digital-services-individuals/account-individuals.html" target="_blank" rel="noopener noreferrer">CRA My Account</a>
              and with a qualified professional before you contribute.
            </p>
            <p class="text-sm text-amber-950 leading-relaxed">
              Choosing a wrapper is a different question — use the
              <NuxtLink to="/tools/rrsp-vs-tfsa-calculator" class="font-semibold text-primary hover:underline">RRSP vs TFSA vs FHSA calculator</NuxtLink>
              for that. Tax on a taxable account is on the
              <NuxtLink to="/tools/canadian-tax-calculator" class="font-semibold text-primary hover:underline">Canadian tax calculator</NuxtLink>
              and the
              <NuxtLink to="/tools/capital-gains-tax-calculator" class="font-semibold text-primary hover:underline">capital gains calculator</NuxtLink>.
            </p>
          </div>
        </div>
      </div>
    </section>

    <ToolsToolSeoContent seo-key="tfsa-contribution-room-calculator" />
  </div>
</template>

<script setup>
import { computed, reactive } from 'vue'
import { ArrowLeftIcon } from '@heroicons/vue/24/outline'
import { getToolSeo } from '~/data/toolSeo'
import { faqPageJsonLd, softwareApplicationJsonLd } from '~/utils/seo'
import { canonicalUrl } from '~/utils/canonical'
import { formatDisplayDate } from '~/utils/formatDate'
import {
  TFSA_CURRENT_YEAR,
  TFSA_LAST_UPDATED,
  TFSA_WORKED_EXAMPLE,
  calculateTfsaRoom,
  firstEligibleYear,
  tfsaLimitForYear,
  workedExampleYearlyRows,
  yearTurned18FromBirthYear
} from '~/utils/tfsaRoom'

const toolSeo = getToolSeo('tfsa-contribution-room-calculator')
const seoConfig = useRuntimeConfig()
const siteUrl = seoConfig.public.siteUrl
const origin = String(siteUrl || 'https://prishanfernando.com').replace(/\/+$/, '')
const lastUpdatedLabel = formatDisplayDate(TFSA_LAST_UPDATED)
const pageName = 'TFSA Contribution Room Calculator (Canada, 2027)'

usePageSeo({
  title: toolSeo.title,
  description: toolSeo.description,
  jsonLd: [
    softwareApplicationJsonLd({
      siteUrl,
      path: '/tools/tfsa-contribution-room-calculator/',
      name: pageName,
      description: toolSeo.description
    }),
    faqPageJsonLd(toolSeo.faqs),
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: canonicalUrl(siteUrl, '/') },
        { '@type': 'ListItem', position: 2, name: 'Tools', item: canonicalUrl(siteUrl, '/tools/') },
        { '@type': 'ListItem', position: 3, name: pageName, item: `${origin}/tools/tfsa-contribution-room-calculator/` }
      ]
    }
  ]
})

const modes = [
  { id: 'simple', label: 'Simple totals' },
  { id: 'yearly', label: 'Year by year' }
]

const inputs = reactive({
  birthYear: TFSA_WORKED_EXAMPLE.birthYear,
  yearTurned18: yearTurned18FromBirthYear(TFSA_WORKED_EXAMPLE.birthYear),
  alwaysResident: true,
  residentSinceYear: 2022,
  nonResidentYears: [],
  mode: 'simple',
  totalContributedToDate: TFSA_WORKED_EXAMPLE.totalContributedToDate,
  contributionsThisYear: TFSA_WORKED_EXAMPLE.contributionsThisYear,
  withdrawalsBeforeThisYear: TFSA_WORKED_EXAMPLE.withdrawalsBeforeThisYear,
  withdrawalsThisYear: TFSA_WORKED_EXAMPLE.withdrawalsThisYear,
  excessMonths: TFSA_WORKED_EXAMPLE.excessMonths
})

const yearlyByYear = reactive({})

function ensureYearlyRow (year) {
  if (!yearlyByYear[year]) {
    yearlyByYear[year] = { contribution: 0, withdrawal: 0 }
  }
}

for (const row of workedExampleYearlyRows()) {
  yearlyByYear[row.year] = {
    contribution: row.contribution,
    withdrawal: row.withdrawal
  }
}

const eligibleYearList = computed(() => {
  const first = firstEligibleYear({
    birthYear: inputs.birthYear,
    yearTurned18: inputs.yearTurned18,
    alwaysResident: inputs.alwaysResident,
    residentSinceYear: inputs.alwaysResident ? null : inputs.residentSinceYear
  })
  const years = []
  for (let year = first; year <= TFSA_CURRENT_YEAR; year++) {
    ensureYearlyRow(year)
    years.push(year)
  }
  return years
})

const yearlyPayload = computed(() => (
  eligibleYearList.value.map((year) => ({
    year,
    contribution: yearlyByYear[year]?.contribution || 0,
    withdrawal: yearlyByYear[year]?.withdrawal || 0
  }))
))

const result = computed(() => calculateTfsaRoom({
  birthYear: inputs.birthYear,
  yearTurned18: inputs.yearTurned18,
  alwaysResident: inputs.alwaysResident,
  residentSinceYear: inputs.alwaysResident ? null : inputs.residentSinceYear,
  nonResidentYears: inputs.nonResidentYears,
  mode: inputs.mode,
  totalContributedToDate: inputs.totalContributedToDate,
  contributionsThisYear: inputs.contributionsThisYear,
  withdrawalsBeforeThisYear: inputs.withdrawalsBeforeThisYear,
  withdrawalsThisYear: inputs.withdrawalsThisYear,
  yearly: yearlyPayload.value,
  excessMonths: inputs.excessMonths
}))

function syncYearTurned18 () {
  const computed = yearTurned18FromBirthYear(inputs.birthYear)
  if (computed) inputs.yearTurned18 = computed
}

function toggleNonResident (year, checked) {
  const set = new Set(inputs.nonResidentYears)
  if (checked) set.add(year)
  else set.delete(year)
  inputs.nonResidentYears = [...set].sort((a, b) => a - b)
}

function fillMaxEligible () {
  for (const year of eligibleYearList.value) {
    ensureYearlyRow(year)
    const skipped = inputs.nonResidentYears.includes(year)
    yearlyByYear[year].contribution = skipped ? 0 : tfsaLimitForYear(year)
  }
  inputs.mode = 'yearly'
}

function formatCurrency (n, fractionDigits = 0) {
  if (n == null || Number.isNaN(n)) return '—'
  return new Intl.NumberFormat('en-CA', {
    style: 'currency',
    currency: 'CAD',
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits
  }).format(n)
}

function formatSigned (n) {
  if (n == null || Number.isNaN(n)) return '—'
  const abs = formatCurrency(Math.abs(n))
  if (Math.abs(n) < 0.5) return abs
  return n > 0 ? abs : `−${abs}`
}
</script>

<style scoped>
@media (max-width: 768px) {
  .year-table-wrap {
    box-shadow: none;
    border: 0;
    overflow: visible;
  }

  .year-table,
  .year-table tbody {
    display: block;
    width: 100%;
  }

  .year-table thead {
    display: none;
  }

  .year-table tbody tr {
    display: block;
    width: 100%;
    box-sizing: border-box;
    border: 1px solid #e5e7eb;
    border-radius: 0.75rem;
    margin-bottom: 1rem;
    padding: 1rem;
    background: #fff;
    box-shadow: 0 1px 2px rgb(0 0 0 / 0.04);
  }

  .year-table tbody td {
    display: block;
    width: 100%;
    box-sizing: border-box;
    text-align: left !important;
    padding: 0.5rem 0;
    border: 0;
  }

  .year-table tbody td:first-child {
    font-weight: 700;
    color: #1f3b2e;
    font-size: 1rem;
    padding-bottom: 0.5rem;
    margin-bottom: 0.5rem;
    border-bottom: 1px solid #f3f4f6;
  }

  .year-table tbody td[data-label]::before {
    content: attr(data-label) ': ';
    font-weight: 600;
    color: #374151;
  }

  .year-table tbody td:first-child[data-label]::before {
    content: attr(data-label) ' ';
    font-weight: 700;
    color: inherit;
  }
}
</style>
