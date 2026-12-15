---
title: "Cash Book Mismatch? How Duplicate Entries Creep In"
description: The cash in hand doesn't match the cash book, and nobody knows why. How a duplicate payment entry creeps in — and how to find the exact row where it began.
date: 2026-12-12
author: Vasool Team
tags: [Guides, Accounting]
keywords: cash book mismatch, duplicate payment entry, cash balance not matching, find duplicate entries, loan collection cash reconciliation
---

The cash book says one figure. The cash in the box says another. The difference isn't large enough to be theft and isn't small enough to ignore, and it grows a little every week.

A **cash book mismatch** like this almost always comes from the same place: a payment that was recorded **twice**. Not on purpose. It's just that nothing stopped it, and nothing showed it afterwards.

Here's how duplicate entries creep in, how to stop new ones, and how to find the old ones.

## 1. How a duplicate payment entry happens

We traced one lender's drifting cash balance back to a simple habit. An agent taps **Record Payment**. The signal is weak and nothing seems to happen for a second. So they tap again.

Both taps went through. The member's payment was counted twice. That inflated what the agent was holding, which inflated the company's cash, which made the cash book disagree with reality — on every report that used it.

Nobody did anything wrong. The software just accepted the second tap as a second payment.

## 2. Stop new duplicates at the door

The first fix is to make the second tap harmless.

On chit payments, Vasool now refuses a second payment on the same member's row within **30 seconds** of the first. Instead the agent sees: *a payment was just recorded a few seconds ago — wait, or tap Edit to adjust it.*

Real repeat payments that close together are rare. When they happen, the agent waits half a minute or edits the existing entry. Both are deliberate actions, so neither creates a silent duplicate.

## 3. Find the old duplicates — with a spreadsheet, not a database

Stopping new duplicates doesn't fix the ones already in your books. For that, you need to see every entry at once, and a phone screen isn't the place to do it.

Two exports were built for exactly this.

**The Cash passbook export** gives you every cash entry in the period as an Excel-ready file:

- Date, type, money in, money out, customer, loan reference and note
- A **running balance** on every row, in date order, so you can scroll down and see the exact row where the balance first goes wrong
- A **Duplicate?** column that flags entries sharing the same date, amount and type
- Customer names in Tamil and other scripts open correctly in Excel

**Find Duplicates** on the Chit Report gives you every chit payment in the period, with two checks:

- **Overpaid?** — rows where more was recorded than was due, the classic sign of a double tap
- **Duplicate?** — rows with the same date, customer and amount

> A balance is only as good as the row where it first went wrong. Find that row, and the rest of the mismatch usually explains itself.

## 4. Fix the row, and the balance follows

Once you've found the duplicates, the process is short:

1. Open the export on a laptop and sort by the **Duplicate?** or **Overpaid?** column.
2. Check each flagged row against your receipts or the agent's memory.
3. On the phone, **edit** the wrong entry to the correct amount.
4. The cash balance and the agent's holding recalculate from the corrected entries.

You don't need anyone with database access, and you don't need to re-enter the month. Our earlier post on why [a balance is not a history](/blog/a-balance-is-not-a-history) explains why this works: the balance is always rebuilt from the entries, so fixing an entry fixes the balance.

## 5. Close the other gaps while you're at it

Double taps aren't the only way books drift. A few related safeguards are worth having:

- **Show who recorded each entry.** Expenses now show who entered each one in All Records, so "I didn't enter that" has an answer.
- **Don't let a running chit group be deleted.** Deleting a group removes every member, cycle and payment with it. Chit groups can now be deleted only before any cycle has started.
- **Know what each agent is holding.** A mismatch is much easier to find when you can see [what's still in the collector's pocket](/blog/whats-still-in-the-collectors-pocket) at the end of each day.

## A monthly habit that catches drift early

You don't need to wait for the balance to look wrong. Once a month:

- Export the Cash passbook and glance at the **Duplicate?** column.
- Run **Find Duplicates** on the Chit Report if you run chits.
- Compare the closing balance with the cash actually counted.

Ten minutes a month is far less than the day it takes to untangle three months of drift.

## Frequently asked questions

### Why doesn't my cash book match my cash?

Usually a payment was recorded twice, often from a double tap on a weak signal. That one duplicate inflates the agent's holding and every report after it.

### How do I find duplicate payment entries?

Export Vasool's Cash passbook and check the Duplicate? column. For chits, Find Duplicates on the Chit Report also flags overpaid rows.

### How do I find where the balance went wrong?

Use the running balance in Vasool's Cash passbook export. The first row where it stops matching reality is usually the culprit.

### Can Vasool stop double-tapped chit payments?

Yes. Vasool blocks a second payment on the same chit row within 30 seconds and asks the agent to edit the existing one instead.

---

Cash mismatches feel mysterious, but they rarely are. Usually one payment was entered twice, and everything after it inherited the error. Block the double tap, export the rows, find where the running balance turns, and fix that one entry.

The Cash passbook export and Find Duplicates can be switched on for your company on request, alongside the rest of our [staff and cash tools](/staff-tools) and [chit fund features](/chit-fund-and-lending-app). [Talk to us about Vasool](/pricing).
