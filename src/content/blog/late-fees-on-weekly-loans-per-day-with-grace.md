---
title: "Weekly Loan Late Fee: Charge Per Day, With a Grace Period"
description: A flat late fee punishes a one-day delay like a one-month one. How a per-day weekly loan late fee with grace days works — and why it must stay out of the principal.
date: 2026-12-10
author: Vasool Team
tags: [Guides, Collections]
keywords: weekly loan late fee, late payment charges loan, per day late fee, weekly collection app, grace period loan
---

Every weekly lender charges for late payment somehow. Most do it by feel: ₹100 if the agent remembers, nothing if the borrower argues, and a different number for every agent.

That's unfair to borrowers who are one day late, too lenient on borrowers who are three weeks late, and impossible to check afterwards. A **weekly loan late fee** works best when it is **per day, with a grace period**, and kept completely separate from the instalment.

## 1. Why per day beats a flat fine

A flat fine treats every late payment the same. A borrower who pays on Thursday instead of Tuesday pays the same penalty as one who disappears for a month. The first feels cheated; the second barely notices.

A per-day fee grows with the delay. That matches what actually costs you money — your capital sitting with the borrower — and it's easy to explain at the door: *"₹50 a day after two days' grace."*

## 2. How the calculation works

You set two numbers when you create the loan:

- **Per-day amount** — e.g. ₹50
- **Grace days** — e.g. 2

For each unpaid week, the late fee is:

**per-day amount × (days overdue − grace days)**, and never less than zero.

An example. A borrower pays ₹1,000 every Monday. They miss the instalment due on 1 December, and today is 8 December — 7 days overdue.

| Unpaid instalment | Days overdue | Less grace | Late fee |
|---|---|---|---|
| Due 1 Dec | 7 | 5 | ₹250 |
| Due 8 Dec | 0 | 0 | ₹0 |
| **Total** | | | **₹250** |

If the 8 December instalment is also still unpaid on 15 December, it starts adding its own late fee on top. Each missed week accrues separately, so a borrower two weeks behind pays more than one who is a few days behind — as they should.

## 3. Keep the late fee out of the principal

This is the part most systems — and most registers — get wrong.

If a borrower hands over ₹1,250 and it's all recorded as an instalment, the loan looks ₹250 *ahead*. The late fee has quietly turned into a principal repayment, and the borrower's schedule no longer matches what they actually owe.

In Vasool's [weekly collection app](/weekly-collection-app), the late fee is collected separately:

- **Total Outstanding** includes the late fee, so you see what the customer owes right now in one figure — but the late fee is tracked as its own amount and never changes the instalment schedule.
- **Pay Late Fee** records a separate payment, with its own row in the history.
- You can't collect more late fee than is actually pending.
- A recorded late fee can't be edited into an instalment. If it was entered wrong, delete it and record it again.

The instalment schedule stays clean. The fee is visible and accounted for in its own right.

## 4. Make sure every report counts it

Separate is good. Invisible is not.

> When we first built this, our own audit found late-fee payments missing from several totals — the reports were only adding up instalments. A ₹250 late fee was collected, but the staff's end-of-day total was ₹250 short of the cash in their bag.

We went back through every place money is counted. Late fees on weekly loans now show up in:

- The dashboard's **Collected Today** figure
- The staff's **end-of-day settlement** and the cash they're holding
- The **Collection Summary**, **Cash Flow** and **bank reconciliation** reports
- The **Day Book**, as a separate "Weekly Late Fee" line counted as income
- The customer's **payment history**, marked "Late Fee", with a separate Late Fee Paid total
- **Payment receipts** and PDFs, and the customer's own view of their loan

If the agent collects it, it reconciles. And because it goes through the same sync as every other payment, a late fee collected [offline](/features) lands correctly when the phone comes back online.

## 5. Show it before the agent reaches the door

A late fee is easier to collect when everybody knows about it in advance.

- The weekly loan list shows a red **LF ₹X** chip on any loan with late fee pending.
- The **payment reminder** shows the instalment due and the late fee pending **side by side**, not added together — so the borrower sees exactly what each part is.

No surprises at the door, and no arguments about where a number came from.

## Setting it up

The per-day late fee is set per loan when you create it, in a Charges Configuration section: a per-day amount and the grace days. Loans without it behave exactly as before. You can also choose a flat amount or a percentage instead; we compare all three in [per day, flat or percentage late fees](/blog/loan-late-fee-per-day-flat-or-percentage). It can be switched on for your company on request, and it sits alongside the [other loan types](/loan-types) you already run.

## Frequently asked questions

### How is a weekly loan late fee calculated?

Per-day amount × (days overdue − grace days), for each unpaid week. At ₹50 a day with 2 grace days, 7 days late means ₹250.

### Why charge late fees per day, not flat?

A per-day fee grows with the delay, so a borrower one day late pays less than one a month late. A flat fine treats both the same.

### Does Vasool mix the late fee into the principal?

No. Vasool collects the late fee as a separate payment, so the instalment schedule stays clean.

### Do late fees show in daily cash reports?

Yes. In Vasool, weekly late fees count in Collected Today, staff settlement, the Day Book, Cash Flow and bank reconciliation.

---

A good late fee is predictable, fair to the borrower who's one day late, and impossible to confuse with the loan itself. Per day, with grace, recorded separately and counted everywhere — that's the whole rule.

Want to run your weekly book this way? [Talk to us about Vasool](/pricing).
