---
title: "Fixed Prize Chit (Veettu Kuri): How to Run One Cleanly"
description: No auction, a fixed prize every month, and two instalment rates. How a fixed prize chit works — and the five places a paper register gets it wrong.
date: 2026-12-07
author: Vasool Team
tags: [Guides, Chit Funds]
keywords: fixed prize chit, veettu kuri, dividend chit, chit fund management app, chit fund software india, kuri app
---

A **fixed prize chit** looks like the simplest chit there is. There's no auction night, no bidding, no discount to argue over. Every month one member wins the same prize, picked by draw, and everyone pays in.

The catch is the instalment. In this scheme, members who haven't won yet pay one amount, and members who have already won pay a **higher** amount. So the collection sheet changes every single month — and that's exactly where paper registers start to drift.

## How a fixed prize chit works

In many parts of South India this is known as **Veettu Kuri** or a dividend chit. The shape is the same everywhere:

- A group of members and a fixed number of months (cycles).
- A **fixed prize** paid to one member each cycle. No auction, so the prize never changes.
- The winner is chosen by **draw**.
- Two instalment rates: a lower one for **non-winners** and a higher one for members who have **already won**.

The logic is fair. Members who took the prize early had the use of the money, so they pay more for the rest of the scheme. Members who wait are rewarded with a lower instalment.

Here's what one month looks like in an illustrative 20-member group, in cycle 6:

| Member status | Members | Pays this cycle |
|---|---|---|
| Non-winner | 14 | ₹4,500 each |
| Already won (cycles 1–5) | 5 | ₹6,000 each |
| This month's winner | 1 | ₹6,000 (now a winner) |

Next month, one more member moves from the left column to the right. Multiply that by 20 cycles and a few groups, and you can see why the register gets messy.

## Where a paper register goes wrong

We built fixed prize chits into Vasool after watching foremen run them in notebooks. The same five mistakes kept coming up.

### 1. The winner is charged the old rate

The member drawn this month should start paying the winner's rate **from this cycle**. On paper, the amount was usually written down before the draw — so the winner's row still says ₹4,500 and the shortfall is only noticed at the end.

In Vasool, declaring the winner rewrites that member's row for the current cycle to the winner's rate automatically. Every later cycle picks the right amount from the member's status. Nobody has to remember who has won.

### 2. The winner's own instalment gets lost in the payout

When a member wins ₹1,00,000, they still owe their instalment for the month. Most foremen don't collect it in cash — they just **deduct it from the prize**. That's sensible, but on paper it shows up as an unpaid row and a short payout, with nothing linking the two.

The **Deduct winner's share** toggle on the cycle screen does this properly: turn it on and the winner's instalment is marked settled, and the payable prize drops by the same amount — ₹1,00,000 becomes ₹94,000 paid out. Both sides of the book agree.

Here it is on the cycle screen, together with paying the prize in parts:

<figure>
  <video src="/blog/fixed-prize-deduct-demo.mp4" poster="/blog/fixed-prize-deduct-demo-poster.png" controls muted playsinline preload="none" aria-label="Demo: a fixed prize chit cycle where Deduct winner's share reduces the prize from ₹1,00,000 to ₹94,000, then the prize is paid in two parts" style="max-width: 360px; margin-inline: auto; display: block; border-radius: 16px;"></video>
  <figcaption>Deduct the winner's share, then pay the ₹94,000 prize in two parts.</figcaption>
</figure>

### 3. The prize is paid in parts

Few foremen hand over the whole prize in one go. Part today, the rest after the next collection. Paper registers record "prize paid" as one line and lose track of what's still owed.

The prize can now be recorded as **one or more instalments**, and the app refuses to let the total exceed the prize. The cycle screen always shows what's been paid and what's still **remaining**.

> A cycle isn't finished when the winner is picked. It's finished when every member has paid — and the winner has received every rupee of the prize.

### 4. The month is "closed" too early

This one we learned the hard way, in our own software. An early version marked a cycle **closed** as soon as the winner was drawn, even if nobody had paid yet. On screen it looked settled; in reality 20 members still owed.

Now a cycle stays in **collecting** after the draw and closes itself only when every member's row is paid. Undo a payment, and the cycle reopens. Any cycle that had been wrongly closed earlier is corrected automatically the next time it's opened.

### 5. A wrong entry can't be fixed cleanly

₹500 typed instead of ₹5,000. Cash recorded as UPI. On paper you scratch it out; in most software you can't touch it at all.

A long-press on a member's row **undoes the payment**, and you record it again correctly. The row and the cycle stay intact, so nothing else in the group is disturbed.

## Collecting from the whole group

The day-to-day collection work follows the same patterns as our [agent chit](/blog/agent-chit-fund-management-app) screens:

- **Mark several members paid at once**, with a payment method and note for each.
- **Call or WhatsApp** any member from their row, with a reminder message for what they owe.
- Add a **late fee** to an individual member's instalment when they pay late.
- Collect a fixed prize chit instalment straight from **Today's Collections**, alongside your loans.
- Staff see only the members they're responsible for; owners see everything.

Every cycle card shows the **non-winner and winner amounts separately** — expected, collected and how many have paid in each group — so you can see at a glance whether the shortfall is coming from new members or past winners. The group report exports to **PDF or Excel** for your own records.

## Running chits alongside loans

Most foremen don't only run chits. The same people borrow on daily and weekly loans, and the same agent walks the same street for both. Fixed prize chits sit inside the same app as your [chit funds and lending](/chit-fund-and-lending-app), your cash flow and day book, and your [other loan types](/loan-types) — so one route, one collection list and one set of reports cover the lot.

Fixed prize chits are a separate chit type, so you can run them next to auction-based chits without mixing the two. Ask us and we'll switch it on for your company.

## Frequently asked questions

### What is a fixed prize chit?

A chit with no auction: the same prize is paid every month to a member picked by draw. It's also known as Veettu Kuri or a dividend chit.

### Why do past winners pay more?

They had the use of the prize money early, so they pay a higher instalment for the rest of the scheme. Members still waiting pay less.

### Can the winner's share be deducted from the prize?

Yes. Vasool's Deduct winner's share toggle settles the winner's instalment and reduces the payable prize by the same amount.

### Can the prize be paid in parts?

Yes. Vasool records the prize as one or more payments and won't let the total exceed the prize.

### Does Vasool support Veettu Kuri?

Yes. Fixed prize chit is a separate chit type in Vasool, switched on for your company on request.

---

A fixed prize chit is simple to explain and fiddly to run. The scheme never changes, but **who pays what** changes every month, and the prize rarely leaves in one piece. Get those two things right and the rest is just collection.

Running Veettu Kuri groups from a notebook today? [See how Vasool would fit your groups](/pricing).
