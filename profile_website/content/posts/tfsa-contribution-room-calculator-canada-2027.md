---
title: "TFSA Contribution Room Calculator (Canada 2027)"
seoTitle: "TFSA Contribution Room Calculator Canada 2027 | Prishan Fernando"
description: "I built a 2027 TFSA contribution room calculator for Canada. Here is how to use it, a Vancouver nurse example with a $10,000 car withdrawal, and the CRA rules that actually move the number."
image: "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?q=80&w=2070&auto=format&fit=crop"
date: "2026-12-07"
excerpt: "New TFSA room lands on January 1. I built a 2027 contribution-room calculator so I would stop guessing — $7,500 this year, withdrawals come back next year, and a $10,000 car down payment is the worked example."
tags: ["Finance", "Canada", "TFSA", "Tax", "Personal Finance", "2027"]
published: true
---

# TFSA Contribution Room Calculator (Canada 2027)

I live in Vancouver and I build software for a living. I also build little calculators when a money question will not leave me alone.

This one has a calendar. New TFSA room arrives on January 1. RRSP season and TFSA season sit on top of each other through January and February. Every winter I watch people treat “the limit” as a round number they remember from a headline, then re-contribute a withdrawal they made last fall and wander into the 1% penalty.

I wanted one page that used the published 2027 dollar limit, started room in the year you actually turned 18, and did not pretend a 2026 withdrawal is room you can put back today.

So I built it.

**→ [Open the TFSA Contribution Room Calculator (Canada, 2027)](/tools/tfsa-contribution-room-calculator/) and type the year you turned 18.**

## How I use it

The page is deliberately boring. You type:

1. Birth year — or the year you turned 18, if that is easier.
2. Whether you have always been a Canadian resident. If not, the year you became one. Optional full years as a non-resident.
3. Either **simple totals**: how much you have ever contributed, how much of that is 2027, how much you withdrew before this year, and how much you withdrew in 2027.
4. Or **year by year**: a table from your first eligible year through 2027.

It gives back lifetime room granted, what you can still contribute *today*, how much of this year’s withdrawals comes back on 1 January 2028, and — if you are over — an estimate of the 1% per-month tax on the highest excess in a month.

I do not treat the number as a command to contribute. I treat it as a check against [CRA My Account](https://www.canada.ca/en/revenue-agency/services/e-services/digital-services-individuals/account-individuals.html), which still lags until the spring after your issuer reports. My own records are the ones I trust in January.

## A worked example: a Vancouver nurse born 1992, a $10,000 car withdrawal in 2026

Here is the scenario the tool opens on.

- Born **1992**, so she turned 18 in **2010**. TFSA room did not exist in 2009 for her — she missed that first $5,000.
- Always a Canadian resident, valid SIN.
- She maxed every year from 2010 through 2025. That is **$97,000** of contributions.
- In 2026 she needed a car down payment. She contributed nothing that year and withdrew **$10,000**.
- It is now 2027. She has not contributed yet this year.

Lifetime room granted 2010–2027 is **$111,500**. Someone 18+ and resident since 2009 would have **$116,500**; she is $5,000 short of that because of 2009.

Available today:

$111,500 lifetime room − $97,000 contributed + $10,000 withdrawn in 2026 = **$24,500**

That $24,500 is unused 2026 room ($7,000, because she contributed nothing last year) plus the $10,000 that only comes back on 1 January 2027 plus the new **$7,500** 2027 dollar limit.

If she puts $10,000 back in this week because “I withdrew it, so I can replace it,” she still has $14,500 of unused room and she is fine. If she had *also* maxed 2026, that $10,000 would not be room until 2028, and putting it back in 2027 would be an over-contribution.

None of this is a forecast of her investments. Gains and losses never change TFSA room. It is a room calculation.

## The CRA rules I actually keep open in another tab

I am not a tax advisor. I am a person in Canada who reads the CRA pages before moving money. These are the ones this calculator is built around.

### The 2027 dollar limit is $7,500

The [MP, RRSP, TFSA limits table](https://www.canada.ca/en/revenue-agency/services/tax/registered-plans-administrators/pspa/mp-rrsp-dpsp-tfsa-limits-ympe.html) lists the 2026 TFSA dollar limit as **$7,000** and the 2027 limit as **$7,500**. That $7,500 is added on 1 January 2027, on top of unused room and last year’s withdrawals. The consumer walkthrough is [Calculate your TFSA contribution room](https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/tax-free-savings-account/contributing/calculate-room.html).

Someone who has been 18 and resident since the program began in 2009 has **$116,500** of cumulative room as of 1 January 2027, before counting what they actually contributed or withdrew.

### Withdrawals come back next year, not this year

This is the trap. You take $10,000 out in November for a car. You do not get $10,000 of new room in November. You get it on **1 January of the next calendar year**, sitting next to that year’s dollar limit. CRA is explicit on [Withdrawing from a TFSA](https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/tax-free-savings-account/withdraw.html). Re-contributing in the same year without unused room is an over-contribution.

A qualifying transfer from one TFSA issuer to another is not a withdrawal. Do not type it into the calculator.

### Over-contribution is 1% a month on the highest excess

If you contribute more than your available room, the tax is **1% of the highest excess TFSA amount in each month** that excess stays in the account — including the month you take it back out. CRA: [If you owe tax on excess TFSA amounts](https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/tax-free-savings-account/owing-tax/excess.html) and [If you over-contribute](https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/tax-free-savings-account/contributing/overcontribute.html). Withdraw the excess as soon as you notice. You still file a TFSA Return.

The calculator’s dollar figure is an estimate from the month count you type. It is not an assessment.

### Non-resident years do not add a dollar limit

Room starts the year you turn 18 *and* you are a resident with a valid SIN, and not before 2009. A new resident who is already 18 starts the year they become resident — even if that is November. You do **not** get room for years you were a non-resident the entire year. Do not contribute while a non-resident; that contribution is taxable. CRA: [Before you contribute](https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/tax-free-savings-account/contributing/before.html) and [How non-residency affects your TFSA](https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/tax-free-savings-account/non-resident.html).

### FHSA and RRSP room are different machines

TFSA room is a calendar-year dollar limit plus unused room plus last year’s withdrawals. It does not care about your salary.

RRSP room is the lesser of 18% of prior-year earned income and the annual dollar limit, plus unused room, minus pension adjustment. You also get the first 60 days of the next year. FHSA room is $8,000 a year and $40,000 lifetime, calendar year only, and you generally need to be an eligible first-time home buyer.

If the question is “which account should this $7,500 go into,” that is the [RRSP vs TFSA vs FHSA calculator](/tools/rrsp-vs-tfsa-calculator/), not this page. If the question is “what will the tax bill look like in a taxable account,” that is the [Canadian tax calculator](/tools/canadian-tax-calculator/) and the [capital gains calculator](/tools/capital-gains-tax-calculator/).

## What this is not

It is not My Account, a filing product, or advice. Your issuer, a successor-holder amount, an exempt contribution, or a specified distribution can move the real number. I built the page because I was tired of doing the add-back arithmetic in a scratch file every January.

If you are staring at a contribution and a withdrawal from last year, pick the year you turned 18 and borrow the tool.

**→ [Run the TFSA Contribution Room Calculator](/tools/tfsa-contribution-room-calculator/).**
