/**
 * Tools hub catalog.
 *
 * Adding a weekly tool:
 * 1. Create `pages/tools/<slug>.vue` (copy an existing calculator as a starting point).
 * 2. Add one object to TOOLS below — the /tools/ index renders a card from this list.
 * 3. If it is a calculator, add matching SEO copy + FAQs in `data/toolSeo.ts`
 *    and render `<ToolsToolSeoContent seo-key="..." />` below the interactive UI.
 * 4. Add the path to STATIC_PATHS in `server/routes/sitemap.xml.ts`.
 * 5. Link any matching posts (and from those posts back to the tool).
 *
 * See docs/adding-a-tool.md.
 */
export type ToolIcon = 'calculator' | 'document' | 'clipboard'
export type ToolCategory = 'finance' | 'utility'

export type ToolCard = {
  slug: string
  path: string
  title: string
  description: string
  cta: string
  icon: ToolIcon
  category: ToolCategory
}

export const TOOLS: ToolCard[] = [
  {
    slug: 'mortgage-calculator',
    path: '/tools/mortgage-calculator',
    title: 'Mortgage Calculator',
    description: 'Amortization, extra principal with an annual cap, term summary, and up to three scenarios with charts.',
    cta: 'Open calculator →',
    icon: 'calculator',
    category: 'finance'
  },
  {
    slug: 'mortgage-renewal-calculator',
    path: '/tools/mortgage-renewal-calculator',
    title: 'Mortgage Renewal Calculator (Canada, 2026)',
    description: 'Compare renewal offers, payment shock, extra payments, and the OSFI stress test (GDS/TDS) for any province or territory.',
    cta: 'Open calculator →',
    icon: 'calculator',
    category: 'finance'
  },
  {
    slug: 'canadian-tax-calculator',
    path: '/tools/canadian-tax-calculator',
    title: 'Canadian Tax Calculator',
    description: 'Federal and provincial estimate. Salary, interest, dividends, capital gains, rental income. RRSP and rental deductions. Compare up to three scenarios.',
    cta: 'Open calculator →',
    icon: 'calculator',
    category: 'finance'
  },
  {
    slug: 'heloc-mortgage-calculator',
    path: '/tools/heloc-mortgage-calculator',
    title: 'HELOC vs Mortgage Calculator',
    description: 'Compare converting a HELOC to a fixed mortgage versus extra principal payments. Monthly cost and multi-year outcomes from your numbers.',
    cta: 'Open calculator →',
    icon: 'calculator',
    category: 'finance'
  },
  {
    slug: 'rrsp-vs-tfsa-calculator',
    path: '/tools/rrsp-vs-tfsa-calculator',
    title: 'RRSP vs TFSA vs FHSA Calculator (Canada, 2026)',
    description: 'Compare the after-tax value of the same contribution in an RRSP, TFSA, FHSA, or non-registered account for any province or territory in 2026.',
    cta: 'Open calculator →',
    icon: 'calculator',
    category: 'finance'
  },
  {
    slug: 'rrsp-tax-refund-calculator',
    path: '/tools/rrsp-tax-refund-calculator',
    title: 'RRSP Tax Refund Calculator (BC, 2026)',
    description: 'Estimate the 2026 tax refund from an RRSP contribution before the March 1, 2027 deadline. Federal + provincial savings, net cost, and where extra dollars cross a bracket.',
    cta: 'Open calculator →',
    icon: 'calculator',
    category: 'finance'
  },
  {
    slug: 'capital-gains-tax-calculator',
    path: '/tools/capital-gains-tax-calculator',
    title: 'Capital Gains Tax Calculator (Canada, 2026)',
    description: 'Estimate 2026 tax on a capital gain, then see what year-end tax-loss harvesting would save, for any province or territory.',
    cta: 'Open calculator →',
    icon: 'calculator',
    category: 'finance'
  },
  {
    slug: 'tfsa-contribution-room-calculator',
    path: '/tools/tfsa-contribution-room-calculator',
    title: 'TFSA Contribution Room Calculator (Canada, 2027)',
    description: 'Estimate 2027 TFSA room from age, residency, contributions, and withdrawals. Official 2009–2027 limits, withdrawal add-back, and over-contribution warning.',
    cta: 'Open calculator →',
    icon: 'calculator',
    category: 'finance'
  },
  {
    slug: 'smith-manoeuvre-calculator',
    path: '/tools/smith-manoeuvre-calculator',
    title: 'Smith Manoeuvre Calculator (Canada, 2026)',
    description: 'Estimate deductible HELOC interest, the tax refund, and net worth versus a plain mortgage for any province or territory.',
    cta: 'Open calculator →',
    icon: 'calculator',
    category: 'finance'
  },
  {
    slug: 'land-transfer-tax-calculator',
    path: '/tools/land-transfer-tax-calculator',
    title: 'Land Transfer Tax Calculator (Canada, 2026)',
    description: 'Estimate BC property transfer tax, Ontario LTT and Toronto MLTT, Quebec welcome tax, and land-titles fees for every province and territory.',
    cta: 'Open calculator →',
    icon: 'calculator',
    category: 'finance'
  },
  {
    slug: 'rental-application',
    path: '/tools/rental-application',
    title: 'Rental Application',
    description: 'Multi-step residential rental application. Progress is saved in your browser; generate a PDF when complete.',
    cta: 'Open form →',
    icon: 'document',
    category: 'utility'
  },
  {
    slug: 'todo-board',
    path: '/tools/todo-board',
    title: 'Todo Board',
    description: 'Organize todos by project with New, Working, and Done columns. Stored in your browser.',
    cta: 'Open board →',
    icon: 'clipboard',
    category: 'utility'
  }
]

export const FINANCE_TOOLS = TOOLS.filter((tool) => tool.category === 'finance')
export const UTILITY_TOOLS = TOOLS.filter((tool) => tool.category === 'utility')
