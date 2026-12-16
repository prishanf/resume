import type { FaqItem } from '~/utils/seo'

export type RelatedPostLink = {
  path: string
  title: string
}

export type ToolSeoEntry = {
  title: string
  description: string
  heading: string
  paragraphs: string[]
  relatedPosts: RelatedPostLink[]
  faqs: FaqItem[]
}

export const TOOL_SEO: Record<string, ToolSeoEntry> = {
  'canadian-tax-calculator': {
    title: 'Canada Tax Calculator 2026 | Prishan Fernando',
    description: 'Estimate 2024–2026 federal and provincial tax in Canada. Salary, dividends, capital gains, RRSP, and rental. Compare up to three scenarios. Not tax advice.',
    heading: 'How this Canadian tax calculator works',
    paragraphs: [
      'This page estimates Canadian federal and provincial income tax plus payroll deductions for numbers you type in. It supports the 2024, 2025, and 2026 tax years (2026 is the default) and four provinces: Ontario, British Columbia, Alberta, and Quebec. It is a planning sketch, not a filing product and not tax advice.',
      'You can enter employment income, interest, eligible dividends, non-eligible dividends, capital gains, and rental income. Optional deductions are an RRSP contribution and rental expenses. The summary shows after-tax take-home, an average (effective) rate, an approximate marginal rate, and a breakdown of federal tax, provincial tax, CPP or QPP, EI, and QPIP.',
      'Total income is the sum of the amounts you enter. Taxable income is different. The calculator includes capital gains at 50%. Eligible dividends are grossed up by 1.38 and non-eligible dividends by 1.15; federal and provincial dividend tax credits are then applied using the rates stored for that year and province. Net rental income is rental income minus rental expenses, and is not taken below zero. An RRSP amount reduces taxable income.',
      'For employment income the model follows the main T4127 / T1 employee items: the federal basic personal amount (phased down between the 29% and 33% brackets), the Canada Employment Amount, non-refundable credits for base CPP or QPP and EI (and QPIP in Quebec) at the lowest rate, and a deduction from income for enhanced CPP/QPP (first additional plus CPP2/QPP2). Ontario adds surtax, the Ontario Health Premium, and the basic Ontario tax reduction. British Columbia applies the low-income tax reduction. Quebec uses QPP instead of CPP, QPIP, the 16.5% federal abatement, and the deduction for workers. Alberta uses its provincial brackets and basic personal amount. Interest, dividends, capital gains, and rental income do not attract CPP/QPP, EI, or QPIP here.',
      'To use it, pick a tax year and province, fill in the boxes that apply, and leave the rest at zero. Use “Add scenario” to keep up to three mixes — for example the same total as salary versus dividends, or the same income with and without an RRSP. Switch tabs to see each result, then scroll to the comparison table for total income, rates, after-tax income, and tax plus payroll side by side.',
      'The model does not include every credit or deduction. It does not apply GST/HST credits, medical expenses, tuition, northern residents amounts, alternative minimum tax, or corporate tax. Only ON, BC, AB, and QC are available. Confirm anything that matters with the CRA and a qualified professional. This is not financial or tax advice.'
    ],
    relatedPosts: [
      { path: '/tools/rrsp-tax-refund-calculator', title: 'RRSP Tax Refund Calculator (BC, 2026)' },
      { path: '/tools/tfsa-contribution-room-calculator', title: 'TFSA Contribution Room Calculator (Canada, 2027)' },
      { path: '/tools/capital-gains-tax-calculator', title: 'Capital Gains Tax Calculator (Canada, 2026)' },
      { path: '/tools/smith-manoeuvre-calculator', title: 'Smith Manoeuvre Calculator (Canada, 2026)' },
      { path: '/posts/canadian-income-rrsp-tax-strategies', title: 'Canadian income, RRSP, and tax strategies' },
      { path: '/posts/canadian-20k-investment-tax-guide-2026', title: 'The 2026 Canadian investment playbook' },
      { path: '/posts/debt-vs-invest-2026', title: 'Pay down debt or invest extra cash' }
    ],
    faqs: [
      {
        question: 'Which tax years and provinces does this calculator cover?',
        answer: 'It estimates 2024, 2025, and 2026, for Ontario, British Columbia, Alberta, and Quebec. 2026 is the default. Other years and provinces are not in the tool.'
      },
      {
        question: 'How are capital gains and dividends treated?',
        answer: 'Capital gains are included at 50%. Eligible dividends are grossed up by 1.38 and non-eligible dividends by 1.15, then federal and provincial dividend tax credits are applied. Those are the assumptions in the calculator code.'
      },
      {
        question: 'Does an RRSP contribution reduce tax in the tool?',
        answer: 'Yes. The RRSP amount you enter is subtracted when taxable income is calculated, along with enhanced CPP/QPP contributions and — in Quebec — the deduction for workers. Rental expenses reduce net rental income and are not taken below zero.'
      },
      {
        question: 'Why do CPP and EI only change when I enter salary?',
        answer: 'CPP or QPP (including the second additional contribution), EI, and QPIP are based on employment income. Quebec uses QPP and QPIP instead of CPP, and a lower EI rate. Investment and rental amounts do not add payroll premiums here.'
      },
      {
        question: 'Can I compare salary against dividends or two RRSP amounts?',
        answer: 'Yes. Add up to three scenarios, change the income mix or RRSP in each, and use the comparison table for after-tax income, effective rate, marginal rate, and total tax plus payroll.'
      },
      {
        question: 'What employee credits and payroll items are included?',
        answer: 'For salary, the tool includes the federal basic personal amount with its high-income phase-out, the Canada Employment Amount, credits for base CPP or QPP and EI (and QPIP in Quebec), a deduction for enhanced CPP/QPP, Ontario surtax and Health Premium, the BC tax reduction, the federal Quebec abatement, and the Quebec deduction for workers. It does not include GST/HST credits, tuition, medical, or other optional amounts.'
      },
      {
        question: 'Is this official CRA software or tax advice?',
        answer: 'No. It is an educational estimate for the years and provinces listed. It does not file a return. Check figures with the CRA and a qualified professional before you act.'
      }
    ]
  },
  'mortgage-calculator': {
    title: 'Canada Mortgage Calculator (Amortization) | Prishan Fernando',
    description: 'Compare mortgage amortization, payment frequency, extra principal with an annual cap, term summaries, and extra vs investing. Not financial advice.',
    heading: 'How this mortgage calculator works',
    paragraphs: [
      'This calculator is a planning workspace for a mortgage you already have or are considering. You enter the amount, interest rate, amortization in years, term length, and payment frequency. It then shows the regular principal-and-interest payment, a full amortization path, a term-by-term summary, and — if you add extra principal — how much interest and time that extra might save.',
      'Each scenario builds a payment schedule from the remaining balance. Extra principal is optional. The tool can cap extra principal each year as a percentage of the original amount; the default cap is 15%, and you can change it. You can also add annual property tax and insurance so the displayed payment is closer to principal, interest, tax, and insurance together. Charts show remaining balance and the yearly split between principal and interest. A “Mortgage vs. Market” block compares interest saved by extra payments with a simple future value of the same extra amounts at a return rate you choose. The return slider defaults to 7%; that is an input, not a forecast.',
      'Start with your current or quoted numbers. Switch frequency between monthly, bi-weekly, and weekly to see how the schedule changes. Add an extra amount if you are testing prepayments. Use “Add scenario” to keep up to three versions — for example two extra-payment amounts or two rates. The term summary lists principal paid, interest paid, extra principal, ending balance, and interest saved in each term versus the same loan with no extra. Expand the amortization table when you want payment-level detail.',
      'Interest is applied on the remaining balance each period. Extra principal reduces the balance after the regular principal portion of that payment, and is limited by the annual cap you set. The tool does not add lender fees, prepayment penalties, or insurance beyond the annual amounts you type. The market comparison is a future-value of the extra-payment stream at the return you enter; it does not tax that return or vary the rate over time.',
      'This is not a lender quote and not financial advice. Prepayment privileges, compounding conventions, and discharge rules vary by lender and province. The tool uses the amounts and rates you enter; it does not fetch live offers. Confirm a decision with your lender and a qualified advisor. For strategy context, see the mortgage, HELOC, and debt-versus-invest articles linked below.'
    ],
    relatedPosts: [
      { path: '/posts/mortgage-strategies-save-money-investing-vs-extra-payments', title: 'Mortgage strategies: extra payments vs investing' },
      { path: '/posts/debt-vs-invest-2026', title: 'Pay down debt or invest extra cash' },
      { path: '/posts/heloc-vs-mortgage-conversion-analysis', title: 'HELOC vs fixed mortgage analysis' }
    ],
    faqs: [
      {
        question: 'What does extra principal do in this calculator?',
        answer: 'Each period, extra principal is applied after the regular principal portion of the payment and reduces the remaining balance, which lowers later interest and can shorten the payoff. It is limited by the annual cap you set.'
      },
      {
        question: 'What is the annual extra-payment cap?',
        answer: 'The tool limits extra principal each year to a percentage of the original mortgage amount. The default is 15%. You can change that percentage; it is an input, not a rule from a specific lender.'
      },
      {
        question: 'How does payment frequency change the result?',
        answer: 'Monthly, bi-weekly, and weekly change how many times interest is calculated and principal is reduced each year. More frequent payments usually mean a slightly smaller remaining balance over the same calendar time, all else equal.'
      },
      {
        question: 'What does Mortgage vs. Market compare?',
        answer: 'It compares interest saved by extra principal with a simple future value of those same extra amounts at a return rate you choose. The default return on the slider is 7%. That comparison ignores tax, fees, and changing market returns.'
      },
      {
        question: 'Can I compare more than one scenario?',
        answer: 'Yes. You can keep up to three scenarios and switch between them. When more than one exists, a comparison table highlights total interest and payoff time.'
      },
      {
        question: 'Is this a quote from a lender?',
        answer: 'No. It is an educational schedule from the numbers you enter. It is not an offer, approval, or financial advice. Check terms with your lender before you prepay or refinance.'
      }
    ]
  },
  'heloc-mortgage-calculator': {
    title: 'HELOC vs Mortgage Calculator Canada | Prishan Fernando',
    description: 'Compare converting a Canadian HELOC to a fixed mortgage vs extra principal. Enter balance, rates, and term for monthly and multi-year results.',
    heading: 'How this HELOC vs mortgage calculator works',
    paragraphs: [
      'This calculator compares two ways to handle a home equity line of credit (HELOC) balance: convert some or all of it to a fixed-rate mortgage, or keep the balance on the HELOC and optionally add extra principal each month. The math matches the approach in the HELOC vs fixed mortgage article: a standard amortizing payment on the converted amount, and interest-only carrying cost on the HELOC amount that remains.',
      'You enter HELOC balance, HELOC rate, fixed mortgage rate, amortization in years, and an analysis period in years. The conversion tables show monthly mortgage principal-and-interest, remaining HELOC interest, and total monthly cost at several conversion amounts. The outcomes table shows principal paid, total interest, interest versus leaving everything on the HELOC, and remaining debt over the analysis period. A second strategy keeps the full balance on the HELOC and applies a monthly extra principal amount you choose. The comparison table lines up conversion, HELOC-only, and HELOC plus extra payments.',
      'Enter your own balance and rates. Set how many years you want to inspect. Use “Conversion amount to compare” to test a partial conversion, or the buttons to jump to the tool’s suggested conversion or the full balance. Adjust the extra payment to see how a paydown strategy changes average monthly cost and remaining balance. If the HELOC rate you entered is lower than the fixed rate, the page flags that converting would cost more in interest under those inputs.',
      'The HELOC portion is treated as interest-only unless you add extra principal. The fixed portion uses a standard amortized payment over the amortization you enter. Rates are held constant for the analysis period. There are no fees, penalties, or insurance in the math. Extra payments go to principal.',
      'Variable HELOC rates change in the real world; this tool does not simulate future rate paths. It does not apply a lender’s conversion rules, qualification tests, or tax treatment. Results are estimates for the numbers you type. This is not financial advice. Read the full analysis and speak with your lender or advisor before you convert or prepay.'
    ],
    relatedPosts: [
      { path: '/posts/heloc-vs-mortgage-conversion-analysis', title: 'HELOC vs fixed mortgage analysis' },
      { path: '/posts/mortgage-strategies-save-money-investing-vs-extra-payments', title: 'Mortgage strategies: extra payments vs investing' },
      { path: '/posts/debt-vs-invest-2026', title: 'Pay down debt or invest extra cash' }
    ],
    faqs: [
      {
        question: 'What is the difference between the two strategies?',
        answer: 'Strategy 1 converts part or all of the HELOC to a fixed amortized mortgage. Strategy 2 keeps the balance on the HELOC and, if you choose, adds a fixed extra principal payment each month. The comparison table also shows HELOC-only with no extra.'
      },
      {
        question: 'How does the calculator treat the remaining HELOC?',
        answer: 'The remaining HELOC is treated as interest-only at the HELOC rate you enter, unless you model extra principal in strategy 2. The converted amount uses a standard principal-and-interest payment over the amortization you set.'
      },
      {
        question: 'What if my HELOC rate is already lower than the fixed rate?',
        answer: 'The tool shows a warning and treats “keep the balance on the HELOC” as the lower-interest path under those inputs. Conversion can still change monthly cash flow and principal paid; read both tables before you decide.'
      },
      {
        question: 'Can I model a partial conversion?',
        answer: 'Yes. Set “Conversion amount to compare” to any amount up to the balance, or use the buttons for the tool’s suggested conversion or the full balance. Tables also step through several conversion amounts.'
      },
      {
        question: 'Does the tool include fees or future rate changes?',
        answer: 'No. Rates stay constant for the analysis period. Fees, penalties, insurance, and tax treatment are not included. A real HELOC rate can move; this page does not path that risk.'
      },
      {
        question: 'Is this financial advice?',
        answer: 'No. It is an educational comparison from the numbers you enter. Confirm conversion rules and payments with your lender and a qualified advisor. The matching article walks through the same methodology in more detail.'
      }
    ]
  },
  'rrsp-vs-tfsa-calculator': {
    title: 'RRSP vs TFSA vs FHSA Calculator (Canada, 2026) | Prishan Fernando',
    description: 'Compare after-tax value of an RRSP, TFSA, FHSA, or non-registered account for any Canadian province or territory in 2026. Uses 2026 federal and provincial brackets. Not financial advice.',
    heading: 'How this RRSP vs TFSA vs FHSA calculator works',
    paragraphs: [
      'This page compares one contribution — the same dollars — in an RRSP, a TFSA, an FHSA, or a non-registered account. It is built for a Canadian resident in the 2026 tax year. Pick a province or territory (British Columbia is the default), then enter current employment income, the contribution, expected income or a combined tax rate at withdrawal, years invested, an expected annual return, and whether you are an eligible first-time home buyer. A toggle reinvests the RRSP or FHSA tax refund in a TFSA. The result is after-tax value at the end, plus which account wins in that scenario. It is a planning sketch, not financial, tax, or legal advice.',
      'Federal and provincial income tax come from the same 2026 engine as the Canadian tax calculator on this site: brackets, the federal basic personal amount, the Canada Employment Amount, and province-specific items already in that engine (Ontario surtax and Health Premium, the BC low-income tax reduction, Quebec QPP/QPIP, the 16.5% federal abatement, and the Quebec worker deduction). The other provinces and territories use 2026 CRA brackets and basic personal amounts. The refund on an RRSP or FHSA contribution is the drop in federal plus provincial tax when that amount is deducted. Payroll (CPP and EI) does not change. Rates shown “now” and the tax on an RRSP withdrawal both use the province you selected.',
      'A TFSA contribution grows tax-free and comes out tax-free, so after-tax value is compound growth. An RRSP deducts the contribution today, grows tax-deferred, then the whole balance is taxed as income at withdrawal. If the refund-reinvest toggle is on, that refund is grown in a TFSA at the same return. An FHSA, when you are an eligible first-time home buyer, combines the deduction with a tax-free qualifying home withdrawal. If you are not eligible, the FHSA is excluded. A non-registered account defaults to a capital gain realized at the end (50% inclusion); you can switch that to interest taxed each year at the current income-tax rate on extra investment income.',
      '2026 contribution-limit assumptions, which you should confirm in CRA My Account: RRSP dollar limit $33,810 and the 18% of earned-income rule (this tool uses the income you type as a proxy for prior-year earned income); TFSA annual dollar limit $7,000; FHSA $8,000 a year and $40,000 lifetime. The calculator still runs if you enter more than those figures, and it warns you. Reinvesting a refund in a TFSA assumes you have room for that extra amount.',
      'Pick your province, fill in income and contribution, set years and return, then choose expected income at withdrawal or a combined tax rate. Mark whether you can use an FHSA. Compare the four after-tax values and read the recommendation. Turn the refund toggle off if you would spend the refund. The standalone Canadian tax calculator still lists Ontario, British Columbia, Alberta, and Quebec only; this comparison tool is the one that covers all 13.',
      'The model holds the return constant and ignores fees, inflation, OAS/GIS clawback, RRSP withholding on a cash withdrawal, Home Buyers’ Plan repayments, and non-qualifying FHSA withdrawals. Confirm room, deadlines, and eligibility with the CRA and a qualified professional before you contribute. This is not financial advice.'
    ],
    relatedPosts: [
      { path: '/tools/rrsp-tax-refund-calculator', title: 'RRSP Tax Refund Calculator (BC, 2026)' },
      { path: '/tools/tfsa-contribution-room-calculator', title: 'TFSA Contribution Room Calculator (Canada, 2027)' },
      { path: '/tools/canadian-tax-calculator', title: 'Canadian Tax Calculator' },
      { path: '/tools/capital-gains-tax-calculator', title: 'Capital Gains Tax Calculator (Canada, 2026)' },
      { path: '/tools/smith-manoeuvre-calculator', title: 'Smith Manoeuvre Calculator (Canada, 2026)' },
      { path: '/posts/rrsp-vs-tfsa-vs-fhsa-calculator-canada-2026', title: 'RRSP vs TFSA vs FHSA Calculator (Canada 2026)' },
      { path: '/posts/canadian-income-rrsp-tax-strategies', title: 'Canadian income, RRSP, and tax strategies' },
      { path: '/posts/canadian-20k-investment-tax-guide-2026', title: 'The 2026 Canadian investment playbook' },
      { path: '/posts/debt-vs-invest-2026', title: 'Pay down debt or invest extra cash' }
    ],
    faqs: [
      {
        question: 'Which provinces and territories does this calculator cover?',
        answer: 'All 13: British Columbia, Alberta, Saskatchewan, Manitoba, Ontario, Quebec, New Brunswick, Nova Scotia, Prince Edward Island, Newfoundland and Labrador, Yukon, Northwest Territories, and Nunavut. British Columbia is the default. The province you pick is used for both the contribution-year refund and the withdrawal-year tax.'
      },
      {
        question: 'Which account usually wins?',
        answer: 'If you are an eligible first-time home buyer, the FHSA often wins because you get a deduction now and a tax-free qualifying withdrawal later. If you are not buying a first home, the RRSP tends to win when your tax rate now is higher than at withdrawal (especially if you reinvest the refund in a TFSA). The TFSA tends to win when those rates are similar or the withdrawal rate is higher. A non-registered account almost always trails because growth is taxed. Switching province changes the rates, so the ranking can move.'
      },
      {
        question: 'How does the calculator get the tax refund and the withdrawal tax?',
        answer: 'It reuses the 2026 federal and provincial logic from the Canadian tax calculator on this site, including Ontario surtax and Health Premium and the Quebec abatement where they apply. The refund is the drop in federal plus provincial tax when your contribution is deducted. Tax on an RRSP withdrawal is the extra income tax from adding that future value as fully taxable income at the income (or rate) you enter for withdrawal, in the same province. CPP and EI are not included in those deltas.'
      },
      {
        question: 'What 2026 contribution limits does this use?',
        answer: 'RRSP dollar limit $33,810 and the lesser of that and 18% of the income you enter (a proxy for prior-year earned income). TFSA annual limit $7,000. FHSA $8,000 per year and $40,000 lifetime. These are published CRA figures and do not include your unused room, pension adjustment, or over-contribution history. Check CRA My Account before you contribute.'
      },
      {
        question: 'What if I am not a first-time home buyer?',
        answer: 'Uncheck that box. The FHSA is dropped from the ranking because you generally need to be an eligible first-time home buyer to open one and make a qualifying tax-free withdrawal. The comparison then is RRSP vs TFSA vs non-registered.'
      },
      {
        question: 'Does reinvesting the refund assume extra TFSA room?',
        answer: 'Yes. If you contribute the 2026 TFSA annual limit already, the refund only fits if you have unused TFSA room from prior years (or you contribute less than the annual add). The tool warns you. You can turn the toggle off to count the refund as cash that is not invested.'
      },
      {
        question: 'How is a non-registered account taxed here?',
        answer: 'The default is a capital gain realized at withdrawal, with 50% inclusion in the same tax engine. You can switch to interest taxed each year at your current combined federal and provincial income-tax rate on extra investment income. Dividends, superficial-loss rules, and corporate class funds are not modelled.'
      },
      {
        question: 'Is this official CRA software or financial advice?',
        answer: 'No. It is an educational estimate for Canada in 2026 from the numbers you type. It does not file a return or look up your room. Confirm figures with the CRA and a qualified professional before you act.'
      }
    ]
  },
  'rrsp-tax-refund-calculator': {
    title: 'RRSP Tax Refund Calculator (BC, 2026) | Prishan Fernando',
    description: 'Estimate 2026 RRSP tax refund for BC or any province. Federal + provincial savings, net cost, and where extra contributions save less. Not tax advice.',
    heading: 'How this RRSP tax refund calculator works',
    paragraphs: [
      'This page estimates the 2026 Canadian income-tax refund from an RRSP contribution made by 1 March 2027. That is the CRA deadline for amounts you want to deduct on the 2026 return. Pick a province or territory (British Columbia is the default), enter 2026 employment or other income, the contribution, and the RRSP deduction limit from your notice of assessment. Optional boxes cover income tax already withheld (T4 box 22) and whether the refund is reinvested in a TFSA or as an extra same-year RRSP contribution. The result is the federal plus provincial tax saved by the deduction, the combined savings rate before and after, the after-tax cost of the contribution, and a table of refunds at several amounts so you can see where extra dollars cross a bracket. It is a planning sketch, not financial, tax, or legal advice.',
      'Federal and provincial income tax come from the same 2026 engine as the Canadian tax calculator on this site. This page does not duplicate bracket tables. The refund is tax(income) minus tax(income minus the deductible amount). Payroll (CPP and EI) does not change. All 13 provinces and territories are available. 2026 federal bands used here are 14% to $58,523, 20.5% to $117,045, 26% to $181,440, 29% to $258,482, and 33% above that, with a basic personal amount of $16,452 (phased down between $181,440 and $258,482). British Columbia’s 2026 bands start at 5.60% to $50,363, then 7.70%, 10.50%, 12.29%, 14.70%, 16.80%, and 20.50%, with a basic personal amount of $13,216.',
      'Only the lesser of the contribution and your deduction room is deducted for 2026. Room is not 18% of the income you type — that income is for this year’s tax. The 2026 dollar limit is $33,810; actual room is the lesser of 18% of prior-year earned income and that limit, plus unused room, minus pension adjustment. Paste the number from your notice of assessment or CRA My Account. Unused contributions can be deducted in a later year (Schedule 7). Unused amounts more than $2,000 above your deduction limit are generally taxed at 1% per month if you were 18 or older in 2026; the table flags that buffer.',
      'The table and slider exist because a napkin “marginal rate times contribution” misses the cliff. Extra contributions still save tax after you drop a band — just less. The page names the next federal or provincial threshold and the contribution that would reach it. If that amount is inside your room, that is where the next dollar starts saving at a lower combined rate. If it is above your room, you stay in the current band through this year’s deductible maximum. Reinvesting in a TFSA assumes TFSA room (the 2026 annual add is $7,000). Reinvesting in an RRSP for 2026 is a gross-up: the extra has to be contributed before 1 March 2027, because the refund itself arrives after you file.',
      'Income is modelled as employment income so the employee credits already in the tax engine stay in the baseline. Optional withholding is income tax only, not CPP or EI. The cheque estimate is withheld minus tax after the deduction. Spousal RRSP contributions use the contributor’s room, not the spouse’s. The Home Buyers’ Plan (up to $60,000) and Lifelong Learning Plan are out of scope here. Confirm room, deadlines, and any excess-contribution tax with the CRA and a qualified professional. This is not financial or tax advice.'
    ],
    relatedPosts: [
      { path: '/posts/rrsp-tax-refund-calculator-bc-2026', title: 'RRSP tax refund calculator (BC, 2026)' },
      { path: '/tools/rrsp-vs-tfsa-calculator', title: 'RRSP vs TFSA vs FHSA Calculator' },
      { path: '/tools/canadian-tax-calculator', title: 'Canadian Tax Calculator' },
      { path: '/tools/capital-gains-tax-calculator', title: 'Capital Gains Tax Calculator (Canada, 2026)' },
      { path: '/posts/rrsp-vs-tfsa-vs-fhsa-calculator-canada-2026', title: 'RRSP vs TFSA vs FHSA Calculator (Canada 2026)' },
      { path: '/posts/canadian-income-rrsp-tax-strategies', title: 'Canadian income, RRSP, and tax strategies' },
      { path: '/posts/canadian-20k-investment-tax-guide-2026', title: 'The 2026 Canadian investment playbook' }
    ],
    faqs: [
      {
        question: 'When is the RRSP deadline for the 2026 tax year?',
        answer: '1 March 2027. Contributions from 3 March 2026 through that date can be deducted on the 2026 return. Later contributions belong to 2027.'
      },
      {
        question: 'Which provinces and territories does this calculator cover?',
        answer: 'All 13. British Columbia is the default. The province you pick is used for the 2026 federal plus provincial refund. The standalone Canadian tax calculator still lists Ontario, British Columbia, Alberta, and Quebec only.'
      },
      {
        question: 'How is the refund calculated?',
        answer: 'It reuses the 2026 federal and provincial engine from the Canadian tax calculator on this site. The refund is income tax with no RRSP minus income tax after deducting the lesser of your contribution and your deduction room. CPP and EI do not change.'
      },
      {
        question: 'What is the 2026 RRSP dollar limit and the $2,000 buffer?',
        answer: 'The published 2026 dollar limit is $33,810. Your personal room is on your notice of assessment. Unused contributions more than $2,000 above that room are generally taxed at 1% per month. The $2,000 buffer is for people who were 18 or older in 2026.'
      },
      {
        question: 'Why would I wait to deduct a contribution in a later year?',
        answer: 'If this year’s tax rate is lower than next year’s, you can contribute now (within room plus the buffer) and deduct later, when the same dollars save more. Unused contributions carry forward on Schedule 7. Do not confuse that with unused deduction room, which is a different line on the notice of assessment.'
      },
      {
        question: 'Does reinvesting the refund in an RRSP happen automatically?',
        answer: 'No. The 2026 refund arrives after you file. A same-year RRSP gross-up means contributing the extra before 1 March 2027 from cash you replenish later, and only if you still have 2026 room. The TFSA option models the refund as invested after you receive it, and assumes TFSA room.'
      },
      {
        question: 'Is this official CRA software or tax advice?',
        answer: 'No. It is an educational estimate for Canada in 2026 from the numbers you type. It does not file a return or look up your room. Confirm figures with the CRA and a qualified professional before you contribute.'
      }
    ]
  },
  'mortgage-renewal-calculator': {
    title: 'Mortgage Renewal Calculator (Canada, 2026) | Prishan Fernando',
    description: 'Compare Canadian mortgage renewal offers, payment shock, extra payments, and the OSFI stress test for any province or territory. Not financial advice.',
    heading: 'How this mortgage renewal calculator works',
    paragraphs: [
      'This page is a planning workspace for a Canadian mortgage that is coming up for renewal. You enter the remaining balance, remaining amortization, current rate and payment frequency, then up to three renewal offers (for example a 5-year fixed, a 3-year fixed, and a variable). The rates that load with the page are examples for late 2026, not a quote from any lender. Optional boxes cover a lump-sum paydown, an extra amount on each payment, and the income and housing-cost figures used for a Gross Debt Service / Total Debt Service check. The math is the same in every province and territory: Canadian mortgages compound semi-annually, not in advance. British Columbia is the default only because that is where I live. It is a sketch from the numbers you type, not a lender quote and not financial, tax, or legal advice.',
      'Each offer shows the new principal-and-interest payment, payment shock versus your current payment (in dollars and percent), total interest over that offer’s term, and the balance left at the end of the term. If the new payment is higher, the tool also solves for a longer amortization that would keep today’s payment, and shows the extra interest that stretch would cost. Extra per-period amounts do not change the contractual payment; they cut interest and the balance left at renewal’s end. A lump sum is applied first, then the new payment is calculated on what remains.',
      'The stress-test block uses the prescribed minimum qualifying rate from OSFI: the greater of the contract rate plus 2% or 5.25%. Gross Debt Service is that qualifying payment plus property tax, heating, and 50% of condo fees, as a share of gross household income. Total Debt Service adds your other monthly debts. Typical limits in the tool are 39% GDS and 44% TDS, matching CMHC’s published ratios. Qualification is calculated at the remaining amortization you entered, not at an extended one.',
      'Since 21 November 2024, OSFI no longer prescribes that minimum qualifying rate for an uninsured “straight switch” at renewal between federally regulated lenders — same remaining amortization, no increase in the loan amount (up to $3,000 may be added only for penalties and transaction costs). Insured holders switching at renewal were separately exempted under the Canadian Mortgage Charter. The prescribed test is still the relevant check when you borrow more, extend amortization, or deal with a lender that applies its own qualifying rate. OSFI still expects Guideline B-20 underwriting, so a new lender can stress-test even when the prescribed rate is not required. Provincially regulated credit unions are not OSFI-regulated and set their own policy.',
      'Pick your province or territory, paste the remaining balance and amortization from your renewal statement, type the offers you actually have, and compare payment shock before you sign. Use the situation menu so the stress-test note matches what you are doing (stay, straight switch, or extra borrowing). Confirm anything that matters with your lender and a qualified advisor. This is not financial advice.'
    ],
    relatedPosts: [
      { path: '/tools/mortgage-calculator', title: 'Mortgage Calculator' },
      { path: '/tools/heloc-mortgage-calculator', title: 'HELOC vs Mortgage Calculator' },
      { path: '/tools/canadian-tax-calculator', title: 'Canadian Tax Calculator' },
      { path: '/posts/mortgage-renewal-calculator-canada-2026', title: 'Mortgage Renewal Calculator (Canada 2026)' },
      { path: '/posts/mortgage-strategies-save-money-investing-vs-extra-payments', title: 'Mortgage strategies: extra payments vs investing' },
      { path: '/posts/heloc-vs-mortgage-conversion-analysis', title: 'HELOC vs fixed mortgage analysis' },
      { path: '/posts/debt-vs-invest-2026', title: 'Pay down debt or invest extra cash' }
    ],
    faqs: [
      {
        question: 'Does this calculator work outside British Columbia?',
        answer: 'Yes. It is built for all 13 provinces and territories. Payment math follows the federal Interest Act (semi-annual compounding) and OSFI / CMHC qualification figures, which do not change by province. The province dropdown is for context; it does not change the payment or GDS/TDS arithmetic.'
      },
      {
        question: 'What is payment shock at renewal?',
        answer: 'Payment shock is the difference between your new principal-and-interest payment and your current one, shown in dollars and as a percent. A 2021 five-year fixed near 2% renewing in 2026 at a mid-4% example offer is the usual case: the rate has more than doubled, but the payment does not, because you are amortizing a smaller remaining balance over fewer years.'
      },
      {
        question: 'When does the OSFI stress test apply at renewal?',
        answer: 'The tool uses the prescribed minimum qualifying rate — the greater of contract rate + 2% or 5.25% — for GDS and TDS. OSFI no longer requires that prescribed rate for an uninsured straight switch at renewal between federally regulated lenders as of 21 November 2024. Insured switches at renewal were exempted under the Canadian Mortgage Charter. Borrowing more, extending amortization, or a lender that still applies its own test are the cases where the stress-test block is the relevant check. Lenders may still underwrite under Guideline B-20 even when the prescribed rate is not required.'
      },
      {
        question: 'What are GDS and TDS in this tool?',
        answer: 'Gross Debt Service is qualifying housing costs divided by gross household income. Housing costs here are the principal-and-interest payment at the qualifying rate, plus property tax, heating, and 50% of condo fees. Total Debt Service adds other monthly debts. Typical limits used are 39% and 44%, matching CMHC. Your lender can apply tighter limits or limited exceptions.'
      },
      {
        question: 'What does “keep the payment the same” actually cost?',
        answer: 'If the new payment is higher, the tool solves for a longer amortization that would hold today’s payment at the new rate. That usually means more years of interest and a higher balance at the end of the term. Extending amortization is not a straight switch; it typically requires re-qualification. Lenders may also cap how far they will extend. FCAC warns that stretching amortization to lower the payment can cost thousands more in interest.'
      },
      {
        question: 'How are lump sums and extra payments treated?',
        answer: 'A lump sum reduces the balance before the new payment is calculated. An extra amount on each payment leaves the contractual principal-and-interest payment unchanged and is applied to principal, which lowers interest over the term and the balance at the end of the term. Prepayment privileges and annual caps vary by lender and are not modelled.'
      },
      {
        question: 'Is this a quote, an approval, or financial advice?',
        answer: 'No. It is an educational estimate from the numbers you type. Default rates are examples for late 2026, not a quote. It does not fetch live offers, apply lender fees, or file anything. Confirm payments, privileges, and qualification with your lender and a qualified advisor before you renew or switch.'
      }
    ]
  },
  'smith-manoeuvre-calculator': {
    title: 'Smith Manoeuvre Calculator (Canada, 2026) | Prishan Fernando',
    description: 'Estimate deductible HELOC interest, the 2026 tax refund, and net worth vs a plain mortgage for any Canadian province or territory. Not tax advice.',
    heading: 'How this Smith Manoeuvre calculator works',
    paragraphs: [
      'This page estimates the Canadian Smith Manoeuvre — converting non-deductible mortgage principal into deductible investment debt — and a simpler lump-sum investment loan. Pick any of the 13 provinces and territories. Ontario is the default because that is the worked example on the companion post; the mortgage formula is the same everywhere. Tax refunds reuse the 2026 federal and provincial engine from the Canadian tax calculator on this site. It is a planning sketch, not financial, tax, or legal advice.',
      'You enter province, employment income, mortgage balance, rate and amortization, the readvanceable HELOC limit and rate, how you borrow (re-borrow principal as it is paid down, which is the default, or a lump sum), the expected portfolio return split into dividend yield and capital growth, years to project, and whether the tax refund is reinvested or used as an extra mortgage prepayment. Default rates are examples for late 2026, not a quote from any lender.',
      'Each year the tool records deductible HELOC interest and the tax refund that interest creates: tax(income) minus tax(income minus that interest), using the same 2026 brackets, credits, and provincial items already in the tax engine. It does not duplicate rate tables. The refund is federal plus provincial income tax only; CPP and EI do not change. Claim the real deduction on line 22100.',
      'The mortgage uses Canadian semi-annual compounding. The HELOC is treated as interest-only at the rate you type, held constant. In principal mode, monthly principal (and any extra prepayment) is re-borrowed up to remaining HELOC room. The portfolio is a non-registered account: eligible dividends are taxed each year, after-tax dividends stay invested, and leftover growth is taxed as a capital gain if the account is sold at the end. After-tax portfolio value is market value minus that terminal capital-gains tax.',
      'The summary compares that after-tax portfolio minus the HELOC (and any extra mortgage paydown) with a plain mortgage on the same starting balance. Break-even return is the after-tax cost of borrowing: HELOC rate times one minus the combined marginal rate on the interest deduction. A year-by-year table lists interest, refund, re-borrowed amounts, and balances; on a phone the table stacks into cards.',
      'Interest is only deductible when borrowed money is used to earn income from a business or property, tracing matters, growth-only investments can fail the income test, and TFSA or RRSP contributions with borrowed money are not deductible. Market drops while the debt stays. Confirm anything that matters with the CRA, your lender, and a qualified professional. This is not financial advice.'
    ],
    relatedPosts: [
      { path: '/tools/heloc-mortgage-calculator', title: 'HELOC vs Mortgage Calculator' },
      { path: '/tools/canadian-tax-calculator', title: 'Canadian Tax Calculator' },
      { path: '/tools/rrsp-vs-tfsa-calculator', title: 'RRSP vs TFSA vs FHSA Calculator' },
      { path: '/tools/rrsp-tax-refund-calculator', title: 'RRSP Tax Refund Calculator (BC, 2026)' },
      { path: '/tools/capital-gains-tax-calculator', title: 'Capital Gains Tax Calculator (Canada, 2026)' },
      { path: '/posts/smith-manoeuvre-calculator-canada-2026', title: 'Smith Manoeuvre calculator (Canada 2026)' },
      { path: '/posts/borrowed-money-investing-experiment-333-five-weeks', title: 'I borrowed $8,500 and invested it' },
      { path: '/posts/heloc-vs-mortgage-conversion-analysis', title: 'HELOC vs fixed mortgage analysis' },
      { path: '/posts/debt-vs-invest-2026', title: 'Pay down debt or invest extra cash' }
    ],
    faqs: [
      {
        question: 'Which provinces and territories does this calculator cover?',
        answer: 'All 13: British Columbia, Alberta, Saskatchewan, Manitoba, Ontario, Quebec, New Brunswick, Nova Scotia, Prince Edward Island, Newfoundland and Labrador, Yukon, Northwest Territories, and Nunavut. Ontario is the default for the worked example. The province you pick changes the tax refund, not the mortgage payment formula.'
      },
      {
        question: 'Is HELOC interest tax deductible in Canada?',
        answer: 'Only when the borrowed money is used to earn income from a business or property (Income Tax Act s. 20(1)(c) and CRA Folio S3-F6-C1). Tracing the current use of the funds matters, so the investment HELOC has to stay separate from personal spending. Claim eligible interest on line 22100. Mortgage interest on a principal residence is not deductible.'
      },
      {
        question: 'Can I use borrowed money for a TFSA or RRSP and deduct the interest?',
        answer: 'No. CRA’s line 22100 instructions say you cannot deduct interest on money borrowed to contribute to an RRSP, TFSA, FHSA, RESP, or similar registered plan. The Smith Manoeuvre only works in a non-registered account that can produce income such as dividends or interest.'
      },
      {
        question: 'What if the investment only grows and pays no dividends?',
        answer: 'Line 22100 says that if the only earnings an investment can produce are capital gains, you cannot claim the interest. This tool lets you split return into dividend yield and growth for that reason. A 0% yield triggers a warning. Talk to a tax professional about your actual holdings.'
      },
      {
        question: 'How is the tax refund calculated?',
        answer: 'It reuses the 2026 federal and provincial engine from the Canadian tax calculator on this site. The refund is tax on your employment income minus tax on that income after deducting the year’s HELOC interest. Payroll (CPP and EI) does not change. Switching province changes the refund because brackets and credits differ.'
      },
      {
        question: 'Does using the tax refund as a prepayment pay the mortgage off faster?',
        answer: 'Yes. That extra principal reduces the non-deductible mortgage. In principal-reborrow mode the extra also opens HELOC room, which the tool re-borrows and invests (the accelerated Smith Manoeuvre). If you reinvest the refund in the portfolio instead, the mortgage stays on the original amortization.'
      },
      {
        question: 'Is this official CRA software or financial advice?',
        answer: 'No. It is an educational estimate for Canada in 2026 from the numbers you type. Rates on the page are examples, not a quote. Lender rules for readvanceable mortgages, variable prime, and your real tax return are not in the JavaScript. Confirm with the CRA, your lender, and a qualified professional before you act.'
      }
    ]
  },
  'tfsa-contribution-room-calculator': {
    title: 'TFSA Contribution Room Calculator (Canada, 2027) | Prishan Fernando',
    description: 'Estimate 2027 TFSA contribution room from age, residency, contributions, and withdrawals. Official 2009–2027 CRA limits. Over-contribution warning. Not financial advice.',
    heading: 'How this TFSA contribution room calculator works',
    paragraphs: [
      'This page estimates 2027 Tax-Free Savings Account contribution room from the year you turned 18, the year you became a Canadian resident, optional full years as a non-resident, and the contributions and withdrawals you type. The 2027 annual dollar limit is $7,500. It is a planning sketch from your own records, not a lookup of CRA My Account, and not financial, tax, or legal advice.',
      'Room is the current year’s dollar limit, plus unused room from previous years, plus withdrawals made in the previous calendar year, minus contributions already made this year. Qualifying transfers, exempt contributions, and specified distributions do not change room. Room starts the calendar year you turn 18 and are a resident with a valid SIN, and not before 2009. A new resident who is already 18 starts the year they become resident. No new annual dollar limit is added for a year you are a non-resident the entire year. Unused room carries forward indefinitely. Investment gains and losses do not change room.',
      'Use simple totals if you know lifetime contributions, how much of that is 2027, withdrawals from years before 2027, and withdrawals this year. Use the year-by-year table if you have issuer statements. The result is lifetime room granted, room available today, how much of this year’s withdrawals is added back on 1 January 2028, and — if contributions exceed room — an estimate of the 1% per-month tax on the highest excess TFSA amount in a month.',
      'Someone 18 or older and resident since 2009 has $116,500 of cumulative room as of 1 January 2027, before counting what they actually contributed or withdrew. The 2026 dollar limit was $7,000. Both figures come from the CRA MP, RRSP, and TFSA limits table. Confirm the 2027 limit there if you are reading this later.',
      'Withdrawals do not restore room until 1 January of the next year. Re-contributing in the same year without unused room is an over-contribution. CRA My Account often lags until the spring after your issuer reports, so January is the season to use your own records. This is not financial advice. Confirm anything that matters with the CRA and a qualified professional before you contribute.'
    ],
    relatedPosts: [
      { path: '/tools/rrsp-vs-tfsa-calculator', title: 'RRSP vs TFSA vs FHSA Calculator (Canada, 2026)' },
      { path: '/tools/canadian-tax-calculator', title: 'Canadian Tax Calculator' },
      { path: '/tools/capital-gains-tax-calculator', title: 'Capital Gains Tax Calculator (Canada, 2026)' },
      { path: '/posts/tfsa-contribution-room-calculator-canada-2027', title: 'TFSA Contribution Room Calculator (Canada 2027)' },
      { path: '/posts/rrsp-vs-tfsa-vs-fhsa-calculator-canada-2026', title: 'RRSP vs TFSA vs FHSA Calculator (Canada 2026)' },
      { path: '/posts/canadian-20k-investment-tax-guide-2026', title: 'The 2026 Canadian investment playbook' },
      { path: '/posts/debt-vs-invest-2026', title: 'Pay down debt or invest extra cash' }
    ],
    faqs: [
      {
        question: 'What is the TFSA dollar limit for 2027?',
        answer: 'The CRA MP, RRSP, and TFSA limits table lists $7,500 for 2027. The 2026 limit was $7,000. That $7,500 is added on 1 January 2027, on top of unused room and last year’s withdrawals.'
      },
      {
        question: 'How much cumulative TFSA room is there if I have been 18 and resident since 2009?',
        answer: 'As of 1 January 2027, $116,500 of annual dollar limits have been granted since 2009. What you can still contribute is that total minus your lifetime contributions plus withdrawals from years before 2027.'
      },
      {
        question: 'When do TFSA withdrawals come back as room?',
        answer: 'On 1 January of the following calendar year, not the day you take the money out. Re-contributing in the same year without unused room is an over-contribution. A qualifying transfer between TFSAs is not a withdrawal.'
      },
      {
        question: 'What is the over-contribution penalty?',
        answer: 'CRA charges 1% per month on the highest excess TFSA amount in each month the excess remains, including the month you withdraw it. The calculator estimates that tax from the month count you type. Withdraw the excess as soon as you can and file a TFSA Return if you owe the tax.'
      },
      {
        question: 'Do I get TFSA room for years I was a non-resident?',
        answer: 'No new annual dollar limit is added for a calendar year you were a non-resident the entire year. If you were resident for part of the year, you still get that year’s dollar limit. Do not contribute while a non-resident.'
      },
      {
        question: 'Should I trust this number or CRA My Account?',
        answer: 'CRA My Account is the source of truth, but it often lags until the spring after your issuer reports the prior year. In January and February, calculate from your own records as this page does, then compare with My Account when it updates.'
      },
      {
        question: 'How is TFSA room different from RRSP or FHSA room?',
        answer: 'TFSA room is a calendar-year dollar limit plus unused room plus last year’s withdrawals. It does not depend on your salary. RRSP room uses 18% of prior-year earned income and a 60-day hangover into the next year. FHSA room is $8,000 a year and $40,000 lifetime for eligible first-time home buyers. Use the RRSP vs TFSA vs FHSA calculator if the question is which account to fund.'
      },
      {
        question: 'Is this official CRA software or financial advice?',
        answer: 'No. It is an educational estimate for Canada in 2027 from the numbers you type. It does not file a return or look up your room. Confirm figures with the CRA and a qualified professional before you contribute.'
      }
    ]
  },
  'capital-gains-tax-calculator': {
    title: 'Capital Gains Tax Calculator (Canada, 2026) | Prishan Fernando',
    description: 'Estimate 2026 Canadian capital-gains tax and year-end tax-loss harvesting for any province or territory. 50% inclusion; not tax advice.',
    heading: 'How this capital gains tax calculator works',
    paragraphs: [
      'This page estimates the 2026 Canadian income tax on a capital gain, then shows what selling unrealized losers before year-end would save. Pick a province or territory (British Columbia is the default), enter other taxable income, one or more sold positions (proceeds of disposition, adjusted cost base, and outlays such as commissions), optional harvest candidates (current value and ACB), and any net capital losses carried forward. The result is the capital gain or loss, the taxable capital gain at the 50% inclusion rate, the extra federal plus provincial tax on that amount, after-tax proceeds, and — if you include harvest sales — tax saved now. It is a planning sketch, not financial, tax, or legal advice.',
      'Federal and provincial income tax come from the same 2026 engine as the Canadian tax calculator on this site. The tool does not duplicate bracket tables. Tax on the gain is the difference between tax on other income plus the taxable (already included) capital gain, and tax on other income alone, so bracket, credit, and surtax effects are in the delta. Other taxable income is modelled as employment income. Payroll (CPP and EI) does not change when you add a capital gain. All 13 provinces and territories are available.',
      'A capital gain or loss on each disposition is proceeds minus ACB minus outlays, matching Schedule 3. Positions are netted, then half of a net gain is included in taxable income. That 50% inclusion is the enacted rate in Income Tax Act section 38. The proposed increase to two-thirds was cancelled on 21 March 2025 and never became law. Net capital losses of other years (the allowable amount on your notice of assessment) offset taxable capital gains only. A leftover net capital loss can be carried back up to three years on Form T1A or forward indefinitely.',
      'Tax-loss harvesting here means selling a position that is currently below its ACB so the realized loss offsets a gain you already have. The last regular TSX trade that still settles in 2026 is Wednesday 30 December 2026: Canadian equities have settled T+1 since 27 May 2024, and TMX’s 2026 holiday settlement schedule puts a 31 December trade on Monday 4 January 2027. The superficial-loss rule denies the loss if you, your spouse or common-law partner, or another affiliated person buys the same or identical property — including in a TFSA or RRSP — in the 30 calendar days before or after the sale and still owns it 30 days later.',
      'Enter the ACB you actually have. Identical properties (shares of the same class, units of the same ETF) must be averaged; this page does not rebuild that average. The principal residence exemption and the lifetime capital gains exemption on qualified small-business, farm, or fishing property are out of scope. Confirm ACB, settlement, and filing with the CRA and a qualified professional. This is not financial or tax advice.'
    ],
    relatedPosts: [
      { path: '/tools/tfsa-contribution-room-calculator', title: 'TFSA Contribution Room Calculator (Canada, 2027)' },
      { path: '/tools/canadian-tax-calculator', title: 'Canadian Tax Calculator' },
      { path: '/tools/rrsp-vs-tfsa-calculator', title: 'RRSP vs TFSA vs FHSA Calculator' },
      { path: '/tools/rrsp-tax-refund-calculator', title: 'RRSP Tax Refund Calculator (BC, 2026)' },
      { path: '/tools/smith-manoeuvre-calculator', title: 'Smith Manoeuvre Calculator (Canada, 2026)' },
      { path: '/posts/capital-gains-tax-calculator-canada-2026', title: 'Capital Gains Tax Calculator (Canada 2026)' },
      { path: '/posts/canadian-20k-investment-tax-guide-2026', title: 'The 2026 Canadian investment playbook' },
      { path: '/posts/debt-vs-invest-2026', title: 'Pay down debt or invest extra cash' }
    ],
    faqs: [
      {
        question: 'Is the capital gains inclusion rate still 50% in 2026?',
        answer: 'Yes. Half of a net capital gain is included in taxable income. The proposed increase to two-thirds was cancelled on 21 March 2025 and never became law. Income Tax Act section 38 still says one-half, and this calculator uses that enacted rate.'
      },
      {
        question: 'How is the tax on the gain calculated?',
        answer: 'The tool reuses the 2026 federal and provincial logic from the Canadian tax calculator on this site. Tax on the gain is tax(other income + taxable capital gain) minus tax(other income), so bracket and credit effects are included. CPP and EI do not change. Other taxable income is modelled as employment income.'
      },
      {
        question: 'What is the last day to sell for a 2026 tax loss?',
        answer: 'For regular TSX stocks and ETFs, Wednesday 30 December 2026. Trades settle T+1. Thursday 31 December 2026 is a trading day, but TMX’s holiday settlement schedule puts that trade on Monday 4 January 2027, so it counts for 2027. Mutual funds can settle later; confirm with your dealer.'
      },
      {
        question: 'What is the superficial-loss rule?',
        answer: 'If you dispose of property at a loss and you, your spouse or common-law partner, or another affiliated person buys the same or identical property during the 30 calendar days before or after the sale and still owns it 30 days later, the loss is denied. Buying the identical property in a TFSA or RRSP in that window is a common way to lose the deduction.'
      },
      {
        question: 'How do net capital losses carried forward work here?',
        answer: 'Enter the allowable amount from your notice of assessment (line 25300). It reduces this year’s taxable capital gain and cannot create a deduction against salary. If harvesting produces a net capital loss this year, you can carry it back up to three years on Form T1A or forward indefinitely against taxable capital gains.'
      },
      {
        question: 'Does this include the principal residence exemption or the lifetime capital gains exemption?',
        answer: 'No. Those are out of scope. The page links the CRA guides for the principal residence exemption and the lifetime capital gains exemption on qualified small-business, farm, or fishing property. Enter an ACB you have already averaged for identical properties; the tool does not rebuild ACB from purchase lots.'
      },
      {
        question: 'Is this official CRA software or tax advice?',
        answer: 'No. It is an educational estimate for Canada in 2026 from the numbers you type. It does not file a return or look up your ACB. Confirm figures with the CRA and a qualified professional before you sell.'
      }
    ]
  },
  'land-transfer-tax-calculator': {
    title: 'Land Transfer Tax Calculator (Canada, 2026) | Prishan Fernando',
    description: 'Land transfer tax calculator for Canada in 2026: BC property transfer tax, Ontario LTT, Toronto MLTT, and land-titles fees. Not tax or legal advice.',
    heading: 'How this land transfer tax calculator works',
    paragraphs: [
      'This page estimates the tax or registration fee you pay when you buy residential property in Canada in 2026. Pick any of the 13 provinces and territories. British Columbia is the default because that is where I live and because a Metro Vancouver condo is the worked example on the companion post. It is a planning sketch from the numbers you type, not a quote from a lawyer or land-titles office, and not financial, legal or tax advice.',
      'British Columbia charges Property Transfer Tax on fair market value: 1% on the first $200,000, 2% from there to $2 million, 3% above $2 million, plus a further 2% on the residential portion over $3 million. A qualifying first-time buyer (April 1, 2024+) is exempt on the first $500,000, then gets an $8,000 exemption up to $835,000, phasing out to $860,000. A qualifying newly built principal residence is fully exempt to $1,100,000, phasing out to $1,150,000. Those two exemptions cannot be stacked; the tool applies the larger. Foreign nationals, foreign corporations and taxable trustees also pay an additional 20% in specified regional districts, including Metro Vancouver.',
      'Ontario charges land transfer tax on the value of the consideration. For a typical home or condo the 2017 rates apply: 0.5%, 1%, 1.5%, 2%, and 2.5% over $2 million. A qualifying first-time buyer can refund up to $4,000 of that tax. In the City of Toronto you also pay Municipal Land Transfer Tax, with a first-time rebate of up to $4,475, and high-value residential MLTT rates from 1 April 2026. Ontario’s Non-Resident Speculation Tax is 25% of the consideration; Toronto adds a 10% municipal NRST from 1 January 2025. Manitoba, New Brunswick, Nova Scotia, Prince Edward Island and Quebec levy their own transfer taxes or municipal deed taxes. Alberta, Saskatchewan, Newfoundland and Labrador, Yukon, the Northwest Territories and Nunavut do not — they charge land-titles or registry fees instead, and the tool computes those formulas.',
      'Enter the purchase price. If fair market value or assessed value is different, put that in the second box: B.C. and Manitoba tax FMV, Quebec / New Brunswick / P.E.I. use the greater of price and value, Ontario uses the price. Tick first-time buyer where that province has a program (B.C., Ontario, P.E.I.). Tick newly built only in B.C. Tick Toronto or Montréal when those higher municipal rates apply. Nova Scotia’s deed transfer tax is municipal — the default is Halifax at 1.5% from Service Nova Scotia’s July 2026 list; pick 1.0% or 1.25% if that is your municipality.',
      'The result is tax before relief, exemptions or refunds applied, net tax, any foreign-buyer surtax, registration fees, the total payable, and the effective rate. A bracket table shows each slice. A cash-to-close note reminds you this is usually paid through the lawyer or notary at registration, and that legal fees, title insurance, property-tax adjustments and CMHC are not in the number.',
      'First-time buyers should also look at the RRSP Home Buyers’ Plan and the FHSA on the RRSP vs TFSA vs FHSA calculator on this site. Mortgage size still has to work after you write this cheque — that is the mortgage calculator and the mortgage renewal calculator. Confirm eligibility, occupancy, and the exact statement of adjustments with your lawyer or notary. This is not financial, legal or tax advice.'
    ],
    relatedPosts: [
      { path: '/posts/land-transfer-tax-calculator-canada-2026', title: 'Land Transfer Tax Calculator (Canada 2026)' },
      { path: '/tools/mortgage-calculator', title: 'Mortgage Calculator' },
      { path: '/tools/mortgage-renewal-calculator', title: 'Mortgage Renewal Calculator (Canada, 2026)' },
      { path: '/tools/heloc-mortgage-calculator', title: 'HELOC vs Mortgage Calculator' },
      { path: '/tools/rrsp-vs-tfsa-calculator', title: 'RRSP vs TFSA vs FHSA Calculator' },
      { path: '/posts/rrsp-vs-tfsa-vs-fhsa-calculator-canada-2026', title: 'RRSP vs TFSA vs FHSA Calculator (Canada 2026)' },
      { path: '/posts/mortgage-renewal-calculator-canada-2026', title: 'Mortgage Renewal Calculator (Canada 2026)' }
    ],
    faqs: [
      {
        question: 'Which provinces and territories does this land transfer tax calculator cover?',
        answer: 'All 13. B.C. Property Transfer Tax, Ontario LTT plus optional Toronto MLTT, Manitoba LTT, Quebec welcome tax (with a Montréal toggle), New Brunswick’s 1% tax, Nova Scotia municipal deed transfer tax, P.E.I. transfer tax, and land-titles or registry fees for Alberta, Saskatchewan, Newfoundland and Labrador, Yukon, NWT, and Nunavut.'
      },
      {
        question: 'How is B.C. property transfer tax calculated in 2026?',
        answer: 'On fair market value: 1% to $200,000, 2% to $2 million, 3% above $2 million, plus a further 2% on the residential portion over $3 million. First-time and newly built exemptions use the April 1, 2024 thresholds. Additional 20% PTT applies to foreign entities in specified regional districts.'
      },
      {
        question: 'What is Ontario land transfer tax, and how does Toronto MLTT stack?',
        answer: 'Ontario LTT on a typical home is 0.5% / 1% / 1.5% / 2%, then 2.5% over $2 million. A first-time buyer can refund up to $4,000. In Toronto you also pay MLTT (rebate up to $4,475). Foreign buyers pay Ontario NRST at 25% and, in Toronto, municipal NRST at 10%.'
      },
      {
        question: 'Do Alberta and Saskatchewan have a land transfer tax?',
        answer: 'No. Alberta charges a Land Titles transfer fee of $50 plus $5 per $5,000 of value. Saskatchewan’s ISC title-transfer fee is 0.4% of value for titles above $6,300 (fee table effective 15 April 2026). The calculator shows those fees, not a tax of zero with a shrug.'
      },
      {
        question: 'Can I use the RRSP Home Buyers’ Plan or an FHSA with this tax?',
        answer: 'This page only estimates the transfer tax or registration fee. First-time buyers may also use an FHSA or the RRSP Home Buyers’ Plan for the down payment. Those are separate CRA programs — run them on the RRSP vs TFSA vs FHSA calculator, then come back here for the tax at closing.'
      },
      {
        question: 'Is this official software, a legal quote, or tax advice?',
        answer: 'No. It is an educational estimate for Canada in 2026 from the numbers you type. Rates are taken from official government pages cited on the tool. Eligibility, occupancy, and mixed-use property can change the result. Confirm with your lawyer or notary before you close.'
      }
    ]
  }
}

export function getToolSeo(slug: string): ToolSeoEntry | undefined {
  return TOOL_SEO[slug]
}
