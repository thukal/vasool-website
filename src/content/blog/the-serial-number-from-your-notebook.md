---
title: "The Serial Number From Your Notebook"
description: Your register calls them A-123. The app calls them #SC-W-00005. During a handover you need both on the same card, so we put them there.
date: 2026-11-28
author: Vasool Team
tags: [Product, Onboarding]
keywords: loan software migration from register, paper notebook to loan app, custom loan number, chit fund serial number, finance company data migration
---

You have run the book out of a register for twelve years. The customer on page forty is **A-123**. Your collector knows them as A-123. Your son, who keeps the accounts, writes A-123. When you call the customer about a pending amount, the number you read out is A-123.

Then you move onto software, and they become **#SC-W-00005**.

Both identifiers are correct. Only one of them is the one anybody in your business actually says out loud.

## The handover is not a day

Software companies like to talk about migration as a cutover: old system Friday, new system Monday. That is not how a lending book moves. You run both for weeks. Collections come in against the app while the register is still the thing you trust, and every evening somebody reconciles the two.

That reconciliation is only possible if you can look at a row in one system and find it in the other. If the app shows `#SC-W-00005` and the register shows `A-123`, the join key lives in your head — and in your collector's head, differently.

So there is a field for it: **Notebook Serial No.** Type your own number against the record and the card shows both.

```
A-123 · #SC-W-00005
```

The system ID doesn't go away — it is what receipts, statements and support conversations hang off. Your number sits beside it, as a pill next to the generated ID on the list card. You can search for either.

It started on Savings Chit subscriptions, which is where a customer first asked for it, for exactly this reason: cross-referencing during handoff.

## Then it needed to be everywhere

A business doesn't keep its register in one product. If you ran chits and daily loans out of the same book, your numbering covers both, and a serial field that works on chits but not loans has solved a fraction of the problem while looking like it solved all of it.

So it now covers every product a tenant can switch on: all eight loan types, Agent Chit and Kulukkal and Fixed Amount, FD and RD, rental, box collection, and gold sale. One migration, one nullable `TEXT` column per table, so the schema moved atomically and no existing row needed backfilling.

Chits took a judgement call. A chit is a group of people in one scheme, so the label belongs on the **group** — one register entry covered the whole chit. Fixed Amount Chit works per-customer, so there the label belongs on the **subscription**. Putting it in the same place for both would have been more consistent and less useful: the label should sit wherever the owner's old pen put it.

Editing is a pencil icon on the list card. You are typing in numbers from a book, dozens at a sitting, and making that a trip into an edit form would have been enough friction to stop people halfway.

## The flag has the wrong name, deliberately

One honest note, because it's the kind of thing that reads as sloppiness when it is actually a choice.

The feature flag is called `savings_chit_custom_label`. It no longer has anything to do with Savings Chit — it now gates this field across every product on the platform.

We left it. Renaming a config key means every tenant running the feature has their config edited in the same change, and a typo there doesn't produce a compile error; it produces a feature that silently turns off in production. A tidy name is not worth that. The comment above the field says plainly what it really does, which is where the next engineer will look.

## What it is not

It isn't a custom numbering scheme. The app still generates its own IDs and still guarantees they're unique — [your lending business shouldn't live in one person's memory](/blog/your-lending-business-shouldnt-live-in-memory), and that includes not depending on a hand-typed number being unique. If you want the generated numbers themselves to follow your own prefix and counter, that's a different feature.

This is narrower and, during a migration, more useful: a place to record what you already call this record, so that for as long as you need both systems, you can hold them side by side.

Like everything else, it's off by default. [No two customers run the same app](/blog/no-two-customers-run-the-same-app) — a business that started on Vasool has no register to reconcile with, and shouldn't be shown a field for one.

## Frequently asked questions

### Can I keep my notebook customer numbers in the app?

Yes. Vasool's Notebook Serial No. field stores your own number, like A-123, beside the system ID, and you can search by either.

### Why keep register numbers after moving to software?

You run the register and the app side by side for weeks. Matching numbers make it possible to check one against the other.

### Which products support the notebook serial number?

In Vasool, every product: all loan types, Agent Chit, Kulukkal, Fixed Amount, FD and RD, rental, box collection and gold sale.

### Does it replace Vasool's own IDs?

No. Vasool still generates unique IDs for receipts and statements; your number sits beside them.

---

If you're sitting on years of records in a register and the migration is what's stopping you, this is the part that makes the overlap survivable. [Talk to us about moving your book across](/pricing).
