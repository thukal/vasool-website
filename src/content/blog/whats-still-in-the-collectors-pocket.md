---
title: "What's Still in the Collector's Pocket"
description: A collector hands over cash in lumps, not per payment. Working out which collections are still in their pouch turned out to need a FIFO walk — and a reversal.
date: 2026-12-01
author: Vasool Engineering
tags: [Engineering, Collections]
keywords: staff cash settlement software, collection agent cash tracking, field staff accountability app, daily collection settlement, cash in hand report
---

A collector leaves at eight with an empty pouch and comes back with cash from fourteen customers. At some point they hand money over — maybe at lunch, maybe not until the next morning, maybe ₹20,000 of the ₹31,000 because that's what the office needed.

The question the owner asks is simple and the software kept answering it badly: **what is still with them right now?**

The total is easy. Collections minus settlements minus any expense they paid out of the pouch is the Current Holding figure, and that has been on the screen for a long time. What was missing is the part a person actually wants when the number looks wrong: *which collections* make up that figure.

## Why "since the last settlement" doesn't work

The first attempt was the obvious one. Show every collection since the most recent settlement — that's what hasn't been handed over.

It works until it doesn't. One collector's most recent event *was* a settlement, so the slice came back empty. The screen showed no rows at all while the header said ₹11,750 was in the pouch, because that ₹11,750 was from collections **older** than the settlement — they had handed over a round number, not the specific payments.

That's not an edge case. It's what partial settlements do, and partial settlements are normal. Nobody counts out the exact notes from three particular customers; they hand over what the office asked for.

## A FIFO walk instead

So the breakdown stopped trying to find a boundary in time and started working backwards from the number itself.

Walk the ledger from the most recent entry, accumulating the signed amounts, until the running total reaches Current Holding. Everything you picked up is money still with the collector. Everything older has, by assumption, already been handed over. Two sections: **Still in pocket** and **Already settled** — the second hidden entirely when there's nothing older, rather than rendering an empty heading.

It's an assumption, not a fact — cash doesn't carry labels, and the collector didn't decide which customers' notes to hand over. But it's the assumption that matches how the money moves, and it beats a boundary that can land on the wrong side of a settlement.

## The part we got wrong, then fixed properly

The first version of this refused to split a row. The reasoning was written into the commit and it sounded good: physical cash is fungible, so showing "₹2,300 of ₹9,450" of someone's payment claims a precision that doesn't exist. Show whole rows, and accept that they may sum to slightly more than the header.

Then you look at the actual screen. Two rows, ₹9,150 and ₹10,000, totalling ₹19,150 — directly beneath a header reading **₹11,750**.

The principle was defensible. The result was a screen that appeared to contradict itself, and "the rows are whole rows and therefore approximate" is a thing you can write in a commit message but not something a collector is going to infer at seven in the morning. [When two numbers on the same screen disagree](/blog/when-the-pdf-and-the-app-disagree), nobody assumes the subtle explanation. They assume it's broken.

The fix kept both truths instead of choosing between them. The oldest picked row — the only one that can overshoot — now shows the remainder, with a **PARTIAL** chip next to the name and the original payment struck through underneath it.

So the visible column adds up to Current Holding exactly, and the collector can still see that the customer actually paid ₹9,150 even though only ₹1,750 of it is still theirs to hand over. Nothing is hidden and nothing is implied. The Already settled section was left alone, because there the whole row genuinely has gone.

## The expense that wasn't counted

One related bug, worth mentioning because of who it hit.

Money leaves the pouch two ways: settlements, and expenses the collector pays in cash on the road. The query summing those cash expenses filtered on `payment_method IN ('cash', 'Cash')` — which quietly excludes rows where the column is `NULL`.

For tenants running payment-method tracking, it never is. For a tenant without that feature, it always is. So on exactly those tenants, every expense a collector paid out of the pouch was invisible to the holding figure — the one number that is supposed to say what they owe the office.

A filter that is correct for a configuration you have and wrong for one you don't is a recurring shape in a multi-tenant product, and it's the kind that stays hidden because the people who could see it are the people whose setup doesn't produce it.

## Frequently asked questions

### How do I know what cash a collector still holds?

Vasool's Current Holding is collections minus settlements minus cash expenses. A breakdown shows which customers' money it is.

### How does Vasool split holding after a partial settlement?

It works back from the newest entry until it reaches the holding amount, so the rows always add up to Current Holding exactly.

### What does the PARTIAL chip mean?

Only part of that customer's payment is still with the collector. Vasool shows the remainder, with the original payment struck through below.

### Do cash expenses reduce a collector's holding?

Yes. Expenses a collector pays from the pouch reduce their holding in Vasool, including on setups without payment-method tracking.

---

Staff cash accountability is mostly not an arithmetic problem. It's a problem of showing somebody a number they can check against the cash actually in their hand, and making the two agree. [See the rest of the field tools](/staff-tools), or [talk to us about Vasool](/pricing).
