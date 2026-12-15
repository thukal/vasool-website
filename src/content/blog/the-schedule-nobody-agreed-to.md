---
title: "The Schedule Nobody Agreed To"
description: A distributor's daily loan is not a loan. We renamed it a debit — then found the overdue report still doing installment arithmetic underneath the new label.
date: 2026-11-30
author: Vasool Engineering
tags: [Engineering, Collections]
keywords: distributor collection software, daily debit collection app, product distributor credit, overdue report software, daily collection route app, supplier credit tracking
---

A distributor drops ₹15,000 of stock at a shop on Monday and comes back through the week to collect. The shopkeeper pays ₹3,000 on Tuesday, nothing on Wednesday, ₹7,000 on Friday because that was a good market day.

Nobody in that arrangement ever agreed to pay ₹3,000 a day. The amount is owed; the rhythm is whatever the week turns out to be.

For years our software called this a **daily loan**, because mechanically it looked like one: an amount, a short period, collections against it. The screens followed. A per-day figure on the create form. A schedule of expected installments. A progress bar counting how many stops were "covered". A report explaining how many days behind the customer had fallen.

Every one of those numbers was answering a question the distributor never asked.

## What a schedule assumes

An installment schedule is not a display format. It is a claim about an agreement: *you said you would pay this much, on these dates.* Everything downstream inherits that claim. "Expected ₹3,000" is only meaningful if ₹3,000 was promised. "0 of 5 paid" is only a warning if five payments were the deal. "8 days behind" is only true if there was something to be behind on.

Put that schedule in front of someone running a debit book and it doesn't merely look cluttered. It invents an obligation, then reports a failure to meet it.

So we added a flag, `daily_debit_mode`, off by default, for tenants whose daily loan is really a short-period debit: **one amount owed, paid back over the period in any number of collections.** With it on:

- Every *Daily Loan* and *Loan* label becomes *Daily Debit* and *Debit* — money receivable to the distributor, a debit on the shop's books.
- The Collection/Day field disappears from the create form and the detail screen. There is no per-day figure, so there is no field for one.
- The Schedule tab becomes a **Payment History**: only rows where money actually changed hands, and no Expected column. [A balance is not a history](/blog/a-balance-is-not-a-history) — and a history of real payments is not a schedule of imagined ones.
- Total Repayment equals the Loan Amount, because for a debit there is no interest making the two differ.

We wrote it up internally as a UI-only change. No new tables, no migration, no backend work. Just vocabulary.

That was wrong, and the overdue report is where it showed.

## Two numbers that look like the same number

The Customer Overdue report has a summary tile at the top and a card for each customer underneath. After the rename, an operator could see **"Worst Overdue: 8 days"** in the tile and **"3d"** on the only row beneath it.

Both numbers were correct. They were answers to different questions.

The tile was summing `DaysSinceLastPayment` — today minus the date of the last collection. For a five-day debit disbursed eight days ago with nothing collected yet, that is 8. The cards were showing `DaysOverdue` — days past the point where the money was actually due. The period was five days, eight have passed, so that is 3.

In an installment world the gap between those two is small enough to ignore, which is why nobody had ever noticed. Strip the schedule out and the gap becomes the whole period length. The report began contradicting itself on the same screen, in a product mode we had just declared didn't touch the backend.

## The arithmetic had an opinion

Underneath, the daily overdue calculation was doing this:

```
expected  = days_elapsed × emi_amount
shortfall = expected − total_paid
days_late = shortfall / emi_amount        (floor of 1 if anything is short)
```

Read it as prose and it says: *multiply the promise by the days, subtract what came in, convert the gap back into days.* Every term depends on an `emi_amount` that, for a debit, is a number we invented. Renaming the screen above it changed nothing about what it believed.

The replacement is almost embarrassingly plain:

```
if outstanding == 0            → not overdue
if days_elapsed ≤ period_days  → not overdue
else days_late = days_elapsed − period_days
```

A debit isn't late because today's imaginary installment didn't arrive. It's late when the period you gave the shop has run out and money is still owed. Overdue-since becomes the date the period ended, not a date reverse-engineered from a shortfall.

The classic path is still there, untouched, for every tenant without the flag — including product-backed daily loans, which keep installment arithmetic because for them the installments are real. The flag renames and re-reasons the plain daily surface only.

## The progress bar had the same problem

Route Navigation showed **"0 of 2 covered · 0%"** on a route where ₹3,000 had already been collected that morning. The bar counted stops marked fully paid, and nothing marks a stop paid until the whole debit is settled. For a lender collecting fixed installments that's a fair proxy. For a distributor it reads as a wasted morning.

In debit mode the numerator and denominator both change to money: the route's total debit, and what has come in against it. The same morning now reads **"₹3,000 of ₹15,000 collected · 20%"**, and the bar moves when the money moves. Tenants without the flag keep the stop count exactly as before.

## What we took from it

The appealing thing about "it's only labels" is that it sounds cheap. It let us scope the work as a rename and move on.

But a label is a claim about meaning, and the code underneath had its own claims — in an `emi_amount` multiplication, in a `paidStops` set, in a summary tile reaching for the nearest plausible date field. None of those were bugs when the label was accurate. All of them became bugs the moment it wasn't. Renaming a thing is only honest work if you then go and find everything that believed the old name.

That is also why this is a flag and not a rewrite. [No two customers run the same app](/blog/no-two-customers-run-the-same-app): a lender and a distributor want genuinely different arithmetic from the same screen, and the right answer is to let each one have theirs, with the other path left exactly as it was.

## Frequently asked questions

### What is daily debit mode?

A Vasool setting for distributors who supply stock on credit. One amount is owed and paid in any number of collections, with no fixed daily instalment.

### How is a daily debit marked overdue?

Only when the agreed period has ended and money is still owed. Vasool doesn't count it late because an imaginary daily instalment was missed.

### What changes on screen in daily debit mode?

Vasool renames Loan to Debit, removes the per-day amount, and shows a Payment History of real payments instead of an expected schedule.

### How is route progress shown for debits?

In money, not stops. Vasool shows, for example, "₹3,000 of ₹15,000 collected · 20%".

---

If you supply stock on credit and collect through the week, the schedule in your current software is describing an agreement you never made. [Talk to us about Vasool](/pricing), or see how the [daily collection app](/daily-collection-app) handles a route.
