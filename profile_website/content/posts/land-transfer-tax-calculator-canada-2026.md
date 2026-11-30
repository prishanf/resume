---
title: "Land Transfer Tax Calculator (Canada 2026)"
seoTitle: "Land Transfer Tax Calculator Canada 2026 | Prishan Fernando"
description: "I built a Canada-wide land transfer tax calculator for 2026. Here is how to use it, a $750k first-time condo in Metro Vancouver vs Toronto vs Calgary, and the official pages I keep open."
image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=2070&auto=format&fit=crop"
date: "2026-11-30"
excerpt: "Closing costs are a second down payment. I built the land transfer tax calculator I wanted — BC PTT, Ontario LTT and Toronto MLTT, Quebec welcome tax, and prairie land-titles fees — for every province and territory."
tags: ["Finance", "Canada", "Land Transfer Tax", "Property Transfer Tax", "Ontario", "British Columbia", "First-Time Home Buyer", "Personal Finance", "2026"]
published: true
---

# Land Transfer Tax Calculator (Canada 2026)

I live in Vancouver and I build software for a living. I also build little calculators when a money question will not leave me alone.

This one showed up while I was staring at a purchase-plus-closing spreadsheet and realizing the “land transfer tax” line is not one tax. It is thirteen different rules, some of which are not a tax at all.

B.C. calls it **property transfer tax**. Ontario calls it **land transfer tax** and then Toronto adds another one. Quebec calls it the **welcome tax**. Calgary shrugs and charges a land-titles fee. Most widgets I opened were Ontario-only, or quietly wrong on the 2024 B.C. first-time thresholds, or treated Alberta as $0 and left it there.

So I built one page that covers **every province and territory**, cites the official source in the code, and does not guess when I could not read a fee schedule line by line.

**→ [Open the Land Transfer Tax Calculator (Canada, 2026)](/tools/land-transfer-tax-calculator/) and paste in a purchase price.**

## How I use it

The page is deliberately boring. You type:

1. Province or territory. British Columbia is the default because that is where I live.
2. Purchase price. Fair market or assessed value if it is different — B.C. taxes FMV, Ontario taxes the price, Quebec/New Brunswick/P.E.I. take the greater of the two.
3. First-time home buyer, if that province actually has a program (B.C., Ontario, P.E.I.).
4. Newly built home, only in B.C. You cannot stack it with the first-time exemption; the tool keeps the larger one.
5. Toronto or Montréal, when those extra municipal brackets apply.
6. Foreign-buyer flag only if it is you — B.C.’s additional 20% PTT in specified areas, Ontario NRST at 25%, Toronto’s 10% municipal NRST.

It then shows tax before relief, the exemption or refund, net tax, any extra foreign-buyer tax, registration fees, the **total payable**, and the effective rate. A bracket table shows each slice. A cash-to-close note reminds you this is usually paid through the lawyer or notary, and that legal fees are not in the number.

I do not treat the total as a command. I treat it as the cheque I have to explain to myself before I get excited about the mortgage.

## A worked example: $750,000, first-time buyer, three cities

Here is the scenario the tool opens on, which is also the one I actually ran.

A qualifying **first-time buyer** of a **$750,000** residential condo. Not foreign. Not a new-build. Fair market value equals the price.

| City | What you pay the government | Why |
| --- | ---: | --- |
| **Metro Vancouver (B.C.)** | **$5,000** | PTT is $13,000. First-time exemption is $8,000. |
| **Toronto** | **$14,475** | Ontario LTT $11,475 − $4,000 refund, plus MLTT $11,475 − $4,475 rebate. |
| **Calgary** | **$800** | No transfer tax. Land Titles fee: $50 + $5 per $5,000 of value. |

Same price. Same buyer. **Twenty-nine times** more in Toronto than in Calgary. Vancouver sits in the middle only because the first-time program still knocks $8,000 off — without that box, B.C. is $13,000.

If that Vancouver condo is **newly built** and you qualify for that exemption instead, the B.C. line goes to **$0**. The two B.C. exemptions do not combine. I wired the tool to keep the larger one and say so.

If you want the down-payment side of first-time buying — FHSA or the RRSP Home Buyers’ Plan — that is the [RRSP vs TFSA vs FHSA calculator](/tools/rrsp-vs-tfsa-calculator/). This page is only the tax (or fee) at registration.

## The Canadian rules I keep open in another tab

I am not a real-estate lawyer. I am a person in Canada who reads the official pages before moving money. These are the ones this calculator is built around.

**British Columbia.** [Property transfer tax](https://www2.gov.bc.ca/gov/content/taxes/property-taxes/property-transfer-tax): 1% / 2% / 3%, plus a further 2% on residential value over $3 million. [First-time amounts](https://www2.gov.bc.ca/gov/content/taxes/property-taxes/property-transfer-tax/exemptions/first-time-home-buyers/current-amount) and the [newly built exemption](https://www2.gov.bc.ca/gov/content/taxes/property-taxes/property-transfer-tax/exemptions/newly-built-home-exemption) use the April 1, 2024 thresholds. [Additional 20% PTT](https://www2.gov.bc.ca/gov/content/taxes/property-taxes/property-transfer-tax/additional-property-transfer-tax) for foreign entities in specified regional districts.

**Ontario and Toronto.** [Calculating LTT](https://www.ontario.ca/document/land-transfer-tax/calculating-land-transfer-tax). [First-time refund, max $4,000](https://www.ontario.ca/document/land-transfer-tax/land-transfer-tax-refunds-first-time-homebuyers). [Toronto MLTT rates](https://www.toronto.ca/services-payments/property-taxes-utilities/municipal-land-transfer-tax-mltt/municipal-land-transfer-tax-mltt-rates-and-fees/) (high-value residential rates from 1 April 2026) and the [$4,475 first-time rebate](https://www.toronto.ca/services-payments/property-taxes-utilities/municipal-land-transfer-tax-mltt/municipal-land-transfer-tax-mltt-rebate-opportunities/). [NRST at 25%](https://www.ontario.ca/document/non-resident-speculation-tax).

**Everywhere else, short.** [Manitoba LTT](https://www.manitoba.ca/finance/other/landtransfertax.html) plus a [$137 electronic registration fee](https://teranetmanitoba.ca/land-titles/land-titles-fees/) from January 4, 2026. Quebec [statutory 2026 brackets](https://www.legisquebec.gouv.qc.ca/fr/document/lc/D-15.1) and [Montréal’s higher welcome-tax table](https://montreal.ca/en/articles/how-property-transfer-duties-are-calculated-9279). New Brunswick [1% since April 1, 2016](https://laws.gnb.ca/en/document/cs/r-2.1). Nova Scotia is **municipal** — I default to Halifax’s **1.5%** from the [July 2026 rate PDF](https://novascotia.ca/sns/pdf/ans-property-dtt-rates.pdf) and let you pick 1.0% or 1.25%. P.E.I. is [1% of the greater of price and assessed value](https://www.princeedwardisland.ca/en/information/finance-and-affordability/real-property-transfer-tax-introduction), with a [first-time waiver and no price cap](https://www.princeedwardisland.ca/en/information/finance/real-property-transfer-tax-first-time-home-buyers-exemption). Newfoundland is a [Registry of Deeds fee](https://www.gov.nl.ca/gs/files/forms-files-fees-deed.pdf), not a tax. Alberta is [$50 + $5 per $5,000](https://www.alberta.ca/register-land-title-document-plan). Saskatchewan is [0.4% of title value](https://www.saskregistries.ca/hubfs/Land-Title-Fees-Table-04-2026.pdf) from April 15, 2026. Yukon publishes [transfer plus assurance-fund fees](https://yukon.ca/en/housing-and-property/land-and-property/find-out-about-land-titles-fees). NWT and Nunavut: I used the originating [R-062-93](https://gazette.opennwt.ca/regulations/R-062-93/) formula and said so on the page, because a later office PDF would not give me a clean official extract.

## What this is not

It is not a lawyer, a notary, or a land-titles office. It does not know if your co-buyer used up the first-time program in another country. It does not model a 2-hectare hobby farm or a mixed commercial unit.

If the question is the mortgage, that is the [mortgage calculator](/tools/mortgage-calculator/) and the [mortgage renewal calculator](/tools/mortgage-renewal-calculator/). If it is HELOC versus a fixed payment, that is the [HELOC calculator](/tools/heloc-mortgage-calculator/). If it is which registered account the down payment should live in, including the **Home Buyers’ Plan** and the **FHSA**, that is the [RRSP vs TFSA vs FHSA calculator](/tools/rrsp-vs-tfsa-calculator/).

I built this because closing costs are the part of a purchase that still surprises people who did the mortgage math. Pick your province. Paste the price.

**→ [Run the Land Transfer Tax Calculator](/tools/land-transfer-tax-calculator/).**
